#!/usr/bin/env python3
"""Compare prerendered search contracts with an explicitly captured baseline.

Capture once with --capture --baseline <new-file.json>. Existing baselines are
never overwritten. Review and approve intentional SEO changes before replacing
the baseline; a successful build is not evidence that the live site is safe.
"""

import argparse
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import urlopen
import ssl
from xml.etree import ElementTree


def digest(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True).encode()).hexdigest()


def normalized(value):
    return " ".join(value.split())


class SearchContract(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.language = None
        self.title = []
        self.metadata = []
        self.canonicals = []
        self.headings = []
        self.links = []
        self.images = []
        self.text = []
        self.schemas = []
        self.in_title = False
        self.in_body = False
        self.excluded = None
        self.in_schema = False
        self.schema_text = []
        self.heading = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.language = attrs.get("lang")
        elif tag == "body":
            self.in_body = True
        elif tag == "title":
            self.in_title = True
        elif tag == "meta" and ("name" in attrs or "property" in attrs):
            self.metadata.append({key: attrs[key] for key in ("name", "property", "content") if key in attrs})
        elif tag == "link" and "canonical" in attrs.get("rel", "").split():
            self.canonicals.append(attrs.get("href"))
        elif tag == "a":
            self.links.append({key: attrs[key] for key in ("href", "rel") if key in attrs})
        elif tag == "img":
            self.images.append({key: attrs[key] for key in ("src", "alt") if key in attrs})
        elif tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.heading = {"tag": tag, "text": []}
        if tag in ("script", "style"):
            self.excluded = tag
            self.in_schema = tag == "script" and attrs.get("type") == "application/ld+json"
            self.schema_text = []

    def handle_data(self, data):
        if self.in_schema:
            self.schema_text.append(data)
        if self.excluded:
            return
        if self.in_title:
            self.title.append(data)
        if self.in_body:
            self.text.append(data)
        if self.heading is not None:
            self.heading["text"].append(data)

    def handle_endtag(self, tag):
        if tag == self.excluded:
            if self.in_schema:
                self.schemas.append(json.loads("".join(self.schema_text)))
            self.excluded = None
            self.in_schema = False
        if tag == "title":
            self.in_title = False
        if tag == "body":
            self.in_body = False
        if self.heading is not None and tag == self.heading["tag"]:
            self.headings.append({"tag": tag, "text": normalized("".join(self.heading["text"]))})
            self.heading = None

    def contract(self):
        return {
            "language": self.language,
            "title": normalized("".join(self.title)),
            "metadata": sorted(self.metadata, key=lambda item: json.dumps(item, sort_keys=True)),
            "canonicals": self.canonicals,
            "headings": self.headings,
            "bodyTextSha256": digest(normalized(" ".join(self.text))),
            "linksSha256": digest(sorted(self.links, key=lambda item: json.dumps(item, sort_keys=True))),
            "imagesSha256": digest(self.images),
            "structuredDataSha256": digest(sorted(self.schemas, key=lambda item: json.dumps(item, sort_keys=True))),
        }


def snapshot(output, base_url=None):
    def read(route, html=False):
        if not base_url:
            path = output / route.lstrip('/')
            return (path / 'index.html' if html else path).read_text()
        url = base_url.rstrip('/') + route
        with urlopen(url, timeout=20, context=ssl.create_default_context()) as response:
            if response.status != 200 or response.url != url:
                raise ValueError(f"Expected a direct HTTP 200: {route}")
            directives = response.headers.get('x-robots-tag', '').lower().replace(',', ' ').split()
            if html and any(value in directives for value in ('noindex', 'none')):
                raise ValueError(f"Indexing blocked by HTTP header: {route}")
            return response.read().decode('utf-8')

    xml = read('/sitemap.xml')
    urls = [node.text for node in ElementTree.fromstring(xml).findall("{*}url/{*}loc")]
    if not urls or len(set(urls)) != len(urls):
        raise ValueError("Sitemap must contain unique URLs")
    pages = {}
    for url in urls:
        parsed = urlsplit(url)
        if parsed.scheme != "https" or parsed.netloc != "www.roseberrycontainers.com" or parsed.query or parsed.fragment:
            raise ValueError(f"Unexpected sitemap URL: {url}")
        route = parsed.path or "/"
        if route in pages:
            raise ValueError(f"Duplicate sitemap route: {route}")
        parser = SearchContract()
        parser.feed(read(route, html=True))
        parser.close()
        pages[route] = parser.contract()
    return {"version": 1, "robots": read('/robots.txt'), "sitemapUrls": sorted(urls), "pages": pages}


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--output", type=Path, default=Path(".output/public"))
    args.add_argument("--baseline", type=Path, default=Path("docs/seo/2026-10-18-live-search-contracts.json"))
    args.add_argument("--capture", action="store_true")
    args.add_argument("--base-url", help="Audit actual HTTP responses, including server-rendered pages")
    args.add_argument("--corrections", type=Path, default=Path("docs/seo/2026-10-18-approved-corrections.json"))
    options = args.parse_args()
    current = snapshot(options.output, options.base_url)
    if options.capture:
        with options.baseline.open("x") as handle:
            json.dump(current, handle, indent=2, ensure_ascii=False)
            handle.write("\n")
        print(f"Captured {len(current['pages'])} page search contracts in {options.baseline}")
        return
    baseline = json.loads(options.baseline.read_text())
    if baseline["version"] != current["version"]:
        raise ValueError("Unsupported baseline version")
    corrections = json.loads(options.corrections.read_text())
    for correction in corrections:
        page = baseline['pages'][correction['route']]
        field = correction['field']
        if page[field] != correction['before']:
            raise ValueError(f"Correction no longer matches its recorded before state: {correction['route']} {field}")
        page[field] = correction['after']
    problems = []
    if baseline["robots"] != current["robots"]:
        problems.append("robots.txt changed")
    for url in set(baseline["sitemapUrls"]) - set(current["sitemapUrls"]):
        problems.append(f"Protected sitemap URL disappeared: {url}")
    for route, before in baseline["pages"].items():
        if route not in current["pages"]:
            problems.append(f"Protected page disappeared: {route}")
            continue
        for field, value in before.items():
            if current["pages"][route][field] != value:
                problems.append(f"{route}: {field} changed")
    if problems:
        raise SystemExit("SEO preservation check failed; review changes before updating the baseline:\n" + "\n".join(sorted(problems)))
    print(f"SEO preservation passed: all {len(baseline['pages'])} protected pages retain their protected search contracts, allowing only the recorded exact-value corrections.")


if __name__ == "__main__":
    main()
