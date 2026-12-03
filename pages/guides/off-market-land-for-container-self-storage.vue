<template>
  <div class="land-guide refined-page">
    <Header />
    <main>
      <section class="lg-hero" aria-labelledby="lg-title">
        <div class="container-custom lg-hero-inner">
          <nav class="lg-breadcrumb" aria-label="Breadcrumb">
            <NuxtLink to="/">Home</NuxtLink><span aria-hidden="true">/</span>
            <NuxtLink to="/self-storage">Self storage</NuxtLink><span aria-hidden="true">/</span>
            <span aria-current="page">Off-market land guide</span>
          </nav>
          <p class="lg-eyebrow">Free guide · Getting started in self-storage</p>
          <h1 id="lg-title">Finding off-market land for container self-storage</h1>
          <p class="lg-intro">Thinking of starting a self-storage business? The best container storage yards rarely appear on Rightmove or LoopNet. They tend to be the untidy corner of an industrial estate, the unused half of a haulage yard, or a farm hardstanding nobody has used for years. This free guide is for people starting out, and you don’t need any experience. It explains how to find those sites, check them, approach the owner and agree a deal, in steps you can start on this week.</p>
          <p class="lg-byline">By Roseberry Containers · Updated <time :datetime="updated">{{ updatedLabel }}</time> · 20 min read</p>
          <ul class="lg-tags" aria-label="About this guide">
            <li>For people starting out</li><li>UK focus · England planning rules</li><li>Lease or buy</li><li>7 ways to find land</li><li>Letter &amp; phone scripts included</li>
          </ul>
        </div>
        <figure class="container-custom lg-hero-figure">
          <img src="/images/hero-bg.jpg" alt="Rows of green shipping containers on a hardstanding yard" width="1024" height="991" fetchpriority="high">
          <figcaption>What you’re aiming for: a clean, secure, drive-up container site. This guide is about finding land that could become one before anyone else lists it.</figcaption>
        </figure>
      </section>

      <nav class="lg-toc" aria-label="Guide contents">
        <ol ref="tocList" class="container-custom">
          <li v-for="item in toc" :key="item.id"><a :href="`#${item.id}`" :data-id="item.id" :aria-current="activeId === item.id ? 'true' : undefined"><span>{{ item.n }}</span>{{ item.label }}</a></li>
        </ol>
      </nav>

      <div class="container-custom lg-body">
        <aside class="lg-summary" aria-labelledby="lg-summary-title">
          <h2 id="lg-summary-title">In brief</h2>
          <ul>
            <li>Look for <strong>0.5–2 acres</strong> of flat hardstanding on or next to an industrial estate, within a 10–15 minute drive of a town of 20,000+ people.</li>
            <li>Most sites are found by <strong>driving estates and writing to owners</strong>, or by asking businesses with spare yard space. Very few come from property websites.</li>
            <li>Find the owner through <strong>HM Land Registry</strong>, check the planning history and flood risk, then send a short, personal letter.</li>
            <li>An acre of well-shaped land holds around <strong>85–115 single-storey 20ft containers</strong>. Check the rent still works at 85% occupancy.</li>
            <li>Container self-storage normally needs <strong>B8 planning permission</strong>. Get pre-application advice and make any lease subject to planning.</li>
            <li><strong>Lease first</strong> on a term of 10 years or more with an option to buy, and walk away from sites with access, flood or ownership problems.</li>
          </ul>
        </aside>
        <!-- 01 -->
        <section id="right-site" class="lg-section" aria-labelledby="s1">
          <header class="lg-head"><span class="lg-num">01</span><div><h2 id="s1">Decide exactly what you’re looking for</h2><p class="lg-lede">Owners are far more likely to agree to a clear plan for a specific piece of land than to someone who is “looking for land somewhere”. Write your requirements down first, then search within them.</p></div></header>
          <p><strong>For a first or second site, aim for 0.5 to 2 acres</strong> of flat land that is already hard-surfaced or easy to surface, on or next to an industrial area, and within about a 10–15 minute drive of a town of 20,000+ people. Under half an acre, the gate, fencing and drainage costs take most of the profit. More than two acres can work if the rent is phased, but avoid paying for land you won’t fill in the first year.</p>
          <div class="lg-table-wrap">
            <table class="lg-table">
              <caption class="sr-only">What to look for in a container self-storage site</caption>
              <thead><tr><th scope="col">Feature</th><th scope="col">What you want</th><th scope="col">Why it matters</th></tr></thead>
              <tbody>
                <tr v-for="row in siteSpec" :key="row.feature"><th scope="row">{{ row.feature }}</th><td>{{ row.want }}</td><td>{{ row.why }}</td></tr>
              </tbody>
            </table>
          </div>
          <p class="lg-note"><strong>What an off-market site usually looks like.</strong> Often it’s a tired concrete yard behind old units that isn’t being used. The owner sees it as something to maintain. For you, the concrete is already down, the use is already industrial and nobody else is trying to rent it. Don’t be put off by weeds and clutter.</p>
        </section>

        <!-- 02 -->
        <section id="sources" class="lg-section" aria-labelledby="s2">
          <header class="lg-head"><span class="lg-num">02</span><div><h2 id="s2">7 ways to find off-market land, ranked</h2><p class="lg-lede">Off-market land isn’t secret. The owner simply hasn’t advertised it, often because they’ve never thought of renting it out. The aim is to ask them first, before an agent is involved. These routes are ranked by how often they lead to a site.</p></div></header>
          <div class="lg-sources">
            <article v-for="(source, i) in sources" :key="source.title" class="lg-source" :class="{ 'lg-source-wide': i === sources.length - 1 }">
              <p class="lg-source-meta"><span>Source {{ i + 1 }}</span><span class="lg-badge" :class="source.tone">{{ source.badge }}</span></p>
              <h3>{{ source.title }}</h3>
              <p>{{ source.body }}</p>
              <ul v-if="source.points.length">
                <li v-for="point in source.points" :key="point.label"><strong>{{ point.label }}</strong> {{ point.text }}</li>
              </ul>
              <blockquote v-if="source.quote"><p class="lg-quote-label">What to say in person</p>{{ source.quote }}</blockquote>
            </article>
          </div>
          <p class="lg-note"><strong>Simple land works.</strong> A gravel surface and single-storey rows of containers, with no buildings, is what most successful container sites look like. Location and occupancy matter far more than an expensive setup.</p>
        </section>

        <!-- 03 -->
        <section id="desk-research" class="lg-section" aria-labelledby="s3">
          <header class="lg-head"><span class="lg-num">03</span><div><h2 id="s3">Desk research: who owns it, and could it work?</h2><p class="lg-lede">Spend half an hour at a desk before you contact anyone. You need to know who owns the land, what its planning history is, and whether anything obviously rules it out.</p></div></header>
          <p class="lg-note"><strong>Start with aerial photos.</strong> Look at estates from above for pale rectangles: empty concrete or gravel areas next to busy, successful businesses. Google Earth’s historic imagery is the quickest way to spot land that has been empty for years.</p>
          <ol class="lg-steps">
            <li>
              <h3>Make a shortlist from the map</h3>
              <p>Go through each estate on Google Maps or Google Earth and drop a pin on every empty yard. The <strong>historic imagery slider</strong> in Google Earth Pro (free) is especially useful. Land that has been empty in photos for 5+ years is a strong sign the owner isn’t using it and has no plans to develop it. Measure each plot with the ruler tool so you only follow up sites that meet your requirements.</p>
            </li>
            <li>
              <h3>Find the owner through HM Land Registry</h3>
              <p>For a few pounds, the <strong>title register</strong> gives you the legal owner’s name and address, or the registered office if it’s a company. You can search by map on the Land Registry’s “Search property information” service. If the land is unregistered, which is common with old family and farm land, ask the neighbours and the occupier next door, look up any company named on signs at Companies House, and ask local agents.</p>
            </li>
            <li>
              <h3>Check the planning history</h3>
              <p>Search the address on the <strong>local council’s planning portal</strong>. Look for the current lawful use (ideally B8 storage or industrial), any past applications and any enforcement notices. Refused applications are useful because they show what the council is concerned about. Ten minutes here can stop you chasing a site the council has already turned down.</p>
            </li>
            <li>
              <h3>Rule out the deal-breakers</h3>
              <p><strong>Flood:</strong> use the Environment Agency’s long-term flood risk checker. <strong>Access:</strong> check whether the entrance is directly off a public road or crosses someone else’s land. The title plan will show this. <strong>Designations:</strong> Green Belt, conservation areas, listed buildings next door and Tree Preservation Orders all make things harder. They’re shown on the council’s local plan map. <strong>Competition:</strong> map every storage site within a 15-minute drive and note their prices if they publish them.</p>
            </li>
            <li>
              <h3>Keep a simple record of every site</h3>
              <p>Use a spreadsheet with one row per site and these columns: <code>address · size · owner · owner address · current use · surface · flood ok? · planning history · approach date · reply · next step</code>. Finding off-market land depends on volume and follow-up, and the spreadsheet makes sure nothing gets forgotten.</p>
            </li>
          </ol>
          <aside class="lg-callout lg-callout-gold">
            <h3>Expect a low reply rate</h3>
            <p>Most letters won’t get a reply, and that’s normal. Owners are busy, wary of post, or the letter goes to a registered office nobody checks. Realistically, every 20–30 well-targeted letters will lead to a handful of conversations and perhaps one site. Most results come from the <strong>second and third contact</strong>: a follow-up letter after 6 weeks, then a phone call or a visit. Keep your spreadsheet up to date and keep following up.</p>
          </aside>
        </section>

        <!-- 04 -->
        <section id="approach" class="lg-section" aria-labelledby="s4">
          <header class="lg-head"><span class="lg-num">04</span><div><h2 id="s4">Contacting the owner: letter, call or visit</h2><p class="lg-lede">Owners of unused land get a lot of junk mail, so your letter needs to come across as a real person writing about a specific plot with a simple offer. You don’t need an existing business to send one. Plenty of people secure their first site before they’ve started trading. Copy the templates below, fill in the details in brackets, and use headed paper if you have it.</p></div></header>
          <div class="lg-template">
            <div class="lg-template-bar"><h3>Letter to the landowner</h3><button type="button" class="lg-copy" @click="copy('letter', landownerLetter)">{{ copied === 'letter' ? 'Copied' : 'Copy letter' }}</button></div>
            <pre>{{ landownerLetter }}</pre>
          </div>
          <div class="lg-template-pair">
            <div class="lg-template">
              <div class="lg-template-bar"><h3>If the owner rings you</h3><button type="button" class="lg-copy" @click="copy('call', callScript)">{{ copied === 'call' ? 'Copied' : 'Copy script' }}</button></div>
              <pre>{{ callScript }}</pre>
            </div>
            <div class="lg-template">
              <div class="lg-template-bar"><h3>Calling in at the door or yard</h3><button type="button" class="lg-copy" @click="copy('knock', knockScript)">{{ copied === 'knock' ? 'Copied' : 'Copy script' }}</button></div>
              <pre>{{ knockScript }}</pre>
            </div>
          </div>
          <p class="sr-only" aria-live="polite">{{ copied ? 'Copied to clipboard' : '' }}</p>
          <h3 class="lg-subhead">Three ways to get more replies</h3>
          <ul class="lg-list">
            <li><strong>Sign it by hand, use a stamp and include a photo.</strong> Enclose a photo of a tidy container storage site, either your own or a clearly labelled example of the standard you’re aiming for. Most owners will worry the site will look like a scrapyard, and the photo deals with that straight away.</li>
            <li><strong>Write to a person, not a company.</strong> If a company owns the land, find a director’s name on Companies House and address the letter to them.</li>
            <li><strong>Don’t mention rent in the first letter.</strong> The first letter is only to start a conversation. Talk about money once you’ve seen the site and worked out what it’s worth to you (Section 06).</li>
          </ul>
        </section>

        <!-- 05 -->
        <section id="site-visit" class="lg-section" aria-labelledby="s5">
          <header class="lg-head"><span class="lg-num">05</span><div><h2 id="s5">The site visit: score it properly</h2><p class="lg-lede">Walk every serious site with the owner if you can. Twenty minutes on site tells you more than weeks of emails. Tick each point the site actually meets, and be strict: a nice yard in the wrong location is still the wrong site.</p></div></header>
          <div class="lg-panel">
            <h3>Site scorecard: 12 points to check</h3>
            <p class="lg-panel-sub">Score the site as you walk round, and photograph the entrance, surface, boundaries, neighbours and any manholes or power poles.</p>
            <ul class="lg-score-grid">
              <li v-for="(item, i) in scorecard" :key="item.label">
                <button type="button" class="lg-score-item" :aria-pressed="scored[i]" @click="scored[i] = !scored[i]">
                  <span class="lg-check" aria-hidden="true">{{ scored[i] ? '✓' : '' }}</span>
                  <span><strong>{{ item.label }}:</strong> {{ item.text }}</span>
                </button>
              </li>
            </ul>
            <p class="lg-score-total" aria-live="polite"><span>{{ score }}/12</span> {{ scoreLabel }}</p>
            <p class="lg-panel-sub">While you’re there, ask about services under the ground, flooding in bad winters, whether anyone else has used or rented part of it, and any disputes with the council or neighbours. Owners will usually tell you in person, even if they wouldn’t put it in an email.</p>
          </div>
        </section>

        <!-- 06 -->
        <section id="numbers" class="lg-section" aria-labelledby="s6">
          <header class="lg-head"><span class="lg-num">06</span><div><h2 id="s6">Work out the numbers before you offer a rent</h2><p class="lg-lede">A site only works if there’s a good margin left after the rent and setup costs. Start from what the land can earn rather than what the owner is asking. As a rough guide, an acre of well-shaped land holds around 85–115 single-storey <NuxtLink to="/container-sales/20ft-containers">20ft units</NuxtLink> once you allow for aisles and turning space. Use the calculator to test a site.</p></div></header>
          <div class="lg-panel">
            <h3>Quick capacity and income check</h3>
            <p class="lg-panel-sub">For illustration only. Your real figures will come from a measured layout of the site and local storage rents, so set the rent to what storage actually charges in your area.</p>
            <div class="lg-calc-inputs">
              <label>
                <span>Usable land: {{ acres }} acre(s)</span>
                <input v-model.number="acres" type="range" min="0.5" max="5" step="0.25">
              </label>
              <label>
                <span>Rent per 20ft unit, per month (£, ex VAT)</span>
                <input v-model.number="rent" type="number" min="0" step="5" inputmode="numeric">
              </label>
            </div>
            <div class="lg-calc-results" aria-live="polite">
              <div><strong>{{ units.toLocaleString('en-GB') }}</strong><span>approx. 20ft units (mid estimate)</span></div>
              <div><strong>{{ gbp(gross) }}</strong><span>gross rent per month at 100% full</span></div>
              <div><strong>{{ gbp(steady) }}</strong><span>per month at a more realistic 85% occupancy</span></div>
            </div>
            <p><strong>How to use it:</strong> the land rent needs to fit comfortably within the 85% figure <em>after</em> business rates, insurance, the gate and CCTV, and the cost of your containers. To check whether the yard will be rated, ask the Valuation Office or a local rating surveyor. Fill the site in stages: open with the number of units you expect to let in the first few months and add more as occupancy grows. If you’re leasing, try to agree a rent that increases as you expand across the site. If the figures only work at 100% occupancy from the first day, the site isn’t viable.</p>
          </div>
          <aside class="lg-cta">
            <div>
              <p class="lg-cta-label">Pricing your containers</p>
              <h3>Stocking a storage site? We supply containers in bulk.</h3>
              <p>20ft used containers from {{ price20Used }} and new 1-trip from {{ price20New }}, delivered from {{ DEPOT_COUNT }} UK depots. Tell us how many units you need and when you plan to open, and we’ll quote for a phased order that matches how quickly you expect to fill the site.</p>
            </div>
            <div class="lg-cta-actions">
              <NuxtLink to="/contact#enquire" class="lg-button">Ask for a bulk quote</NuxtLink>
              <NuxtLink to="/container-sales/20ft-containers" class="lg-text-link">See 20ft containers <span aria-hidden="true">→</span></NuxtLink>
            </div>
          </aside>
        </section>

        <!-- 07 -->
        <section id="planning" class="lg-section" aria-labelledby="s7">
          <header class="lg-head"><span class="lg-num">07</span><div><h2 id="s7">Planning permission for container self-storage</h2><p class="lg-lede">Planning is the step most likely to stop a site going ahead. This is general guidance for England, not legal advice. Budget for a planning consultant on your first site; it’s money well spent.</p></div></header>
          <p><strong>Container self-storage is normally classed as B8</strong> (storage and distribution) in planning terms. That leaves three realistic routes, from easiest to hardest:</p>
          <ul class="lg-list">
            <li><strong>The land already has B8 or lawful storage use.</strong> This is the best case. The evidence might be in its planning history, or you may be able to get a Lawful Development Certificate if the use has gone on long enough. That is generally 10 years for a change of use, but your consultant should confirm the current rules and what evidence is needed. It’s the main reason existing yards are a better bet than fields.</li>
            <li><strong>A change of use application.</strong> For a yard without established B8 use, this means a full planning application to the council for change of use to B8 storage with containers, fencing, a gate and lighting. Expect to cover access and highways, drainage, flood risk if relevant, the effect on neighbours, and how the site will look (container colour and height, landscaping and screening). Single-storey, tidy, well-screened schemes on or next to industrial land have the best chance.</li>
            <li><strong>Temporary permission.</strong> Where the council is cautious, it can be worth proposing a temporary consent of 3–5 years. It lets you start trading and show the site causes no problems. Bear in mind that lenders and buyers value temporary permission less, and you may have to clear the site when it ends.</li>
          </ul>
          <p><strong>Two common misconceptions.</strong> Some people assume containers are temporary structures and don’t need permission. In practice, councils and planning inspectors generally treat a container storage business as a use of the land that needs consent, however easily the containers can be moved. Others assume permitted development rights will cover it, but those rights are very limited for this kind of commercial change of use. Assume you need permission unless a consultant confirms in writing that you don’t.</p>
          <aside class="lg-callout">
            <h3>Before you sign anything binding</h3>
            <ol>
              <li><strong>Get pre-application advice.</strong> Most councils offer a paid pre-application service. Send a simple layout and description and get their written view before you commit to a lease, while you can still walk away.</li>
              <li><strong>Make the lease conditional.</strong> If you’re leasing, agree the lease “subject to planning” with a long-stop date, or take an option or licence for the application period. Don’t start paying full rent on land you can’t yet legally use.</li>
              <li><strong>Get the neighbours on side early.</strong> A single colour for all the containers, proper fencing, planting where it helps, sensible gate opening hours and a named contact for any problems all help. They reduce objections, and planners take note.</li>
            </ol>
          </aside>
          <p class="lg-note"><strong>Brownfield is easier than greenfield.</strong> Planning policy generally supports reusing previously developed land such as old yards, depots and industrial plots. A green field with no commercial history is the hardest place to start, however cheap it looks.</p>
        </section>

        <!-- 08 -->
        <section id="deal" class="lg-section" aria-labelledby="s8">
          <header class="lg-head"><span class="lg-num">08</span><div><h2 id="s8">Agreeing the deal: lease first, buy later</h2><p class="lg-lede">For most operators the best option is a lease long enough to justify the setup costs, with the right to extend and, if possible, first refusal or an option to buy. Have a commercial property solicitor draw it up. Informal agreements over yards tend to fall apart once the site starts making money.</p></div></header>
          <div class="lg-two-col">
            <div>
              <h3 class="lg-subhead">Heads of terms to agree in writing</h3>
              <ul class="lg-ticks">
                <li v-for="term in headsOfTerms" :key="term.label"><strong>{{ term.label }}</strong> {{ term.text }}</li>
              </ul>
            </div>
            <div>
              <h3 class="lg-subhead">Should you lease or buy?</h3>
              <ul class="lg-list">
                <li><strong>Leasing</strong> keeps your money in <NuxtLink to="/container-sales">containers</NuxtLink>, which earn, rather than land, which doesn’t. It lets you test a location before committing, and you can run several sites at once. The main risk is the end of the term, so the length of the lease and your renewal rights matter more than a slightly lower rent.</li>
                <li><strong>Buy</strong> once a site is proven and full, or when land comes up at a price that works on your Section 06 numbers with room to spare. Lenders prefer owned land, and it adds value to the whole business.</li>
                <li><strong>A middle option</strong> is a lease with an option to buy at an agreed price, for example in years 2–5. You take on the planning risk without a large outlay, and the owner gets a committed tenant and a likely buyer. Owners of unused yards often prefer this to an outright sale.</li>
              </ul>
              <aside class="lg-callout lg-callout-gold">
                <h3>Negotiating with private owners</h3>
                <p>Most owners of off-market land aren’t property professionals. Be straightforward, put everything in writing in plain English, pay for the solicitors and never pressure anyone. Deals last when the owner feels they’ve been treated fairly, and you’ll need their goodwill when the lease is renewed. They may also know the owner of the yard next door.</p>
              </aside>
            </div>
          </div>
          <aside class="lg-callout lg-callout-gold">
            <h3>Show owners what a good site looks like</h3>
            <p>When you contact an owner, include a photo of a tidy container storage site, like the one at the top of this guide, so they can picture their land the same way: neat rows, one colour, properly fenced and signed. If you don’t have a site of your own yet, say so and label the photo as an example of the standard you’re aiming for. A clear photo reassures owners far more than promises.</p>
          </aside>
        </section>

        <!-- 09 -->
        <section id="walk-away" class="lg-section" aria-labelledby="s9">
          <header class="lg-head"><span class="lg-num">09</span><div><h2 id="s9">When to walk away</h2><p class="lg-lede">An off-market site still has to be the right deal. Any of these should stop you, however keen the owner is:</p></div></header>
          <ul class="lg-crosses">
            <li v-for="sign in walkAway" :key="sign.label"><strong>{{ sign.label }}</strong> {{ sign.text }}</li>
          </ul>
        </section>

        <!-- 10 -->
        <section id="first-30-days" class="lg-section" aria-labelledby="s10">
          <header class="lg-head"><span class="lg-num">10</span><div><h2 id="s10">Your first 30 days</h2><p class="lg-lede">This plan assumes a month of part-time work alongside your job and family. Whether this is a side project or a career change, by day 30 you should have a list of sites, letters sent and at least a couple of conversations with owners under way.</p></div></header>
          <ol class="lg-weeks">
            <li v-for="(week, i) in weeks" :key="week.title">
              <p class="lg-week-label">Week {{ i + 1 }}</p>
              <h3>{{ week.title }}</h3>
              <ul><li v-for="task in week.tasks" :key="task">{{ task }}</li></ul>
            </li>
          </ol>
          <aside class="lg-callout">
            <h3>After the first month</h3>
            <p>Finding land is an ongoing job. Aim to pin ten new sites a month, send follow-ups every six weeks and call an agent every week. Sites often come from the third follow-up to a letter sent months earlier, when the owner’s circumstances have changed. The operators with the best yards are usually the ones who kept asking.</p>
          </aside>
        </section>
      </div>

      <ContainerSalesFaq
        class="lg-faq"
        :faqs="faqs"
        title="Container self-storage land: common questions"
        subtitle="Short answers, taken from the guide above."
      />

      <section class="lg-final" aria-labelledby="lg-final-title">
        <div class="container-custom lg-final-grid">
          <div>
            <h2 id="lg-final-title">Found a site? We can supply the containers.</h2>
            <p>Roseberry Containers supplies new and used containers for self-storage yards across the UK, with delivery and placement from our {{ DEPOT_COUNT }} depots. Call us to talk through how many units you need, a phased order and delivery to your site.</p>
          </div>
          <div class="lg-final-actions">
            <NuxtLink to="/contact#enquire" class="lg-button">Get a container quote</NuxtLink>
            <a href="tel:07793251550" class="lg-text-link lg-text-link-light">Call 07793 251550</a>
          </div>
        </div>
      </section>

      <section class="lg-sources-official" aria-labelledby="lg-official-title">
        <div class="container-custom">
          <h2 id="lg-official-title">Official sources</h2>
          <p>Check everything in this guide against the current rules for your site. These official sources are a good place to start:</p>
          <ul>
            <li v-for="link in officialLinks" :key="link.href"><a :href="link.href" target="_blank" rel="noopener">{{ link.label }}<span class="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
          <p class="lg-disclaimer">A free guide for anyone interested in starting a container self-storage business. It is general information about finding and assessing land in England, not planning, legal or financial advice. Planning rules, use classes and time limits for lawful use can change, so confirm the position for your site with your local planning authority, a planning consultant and a commercial property solicitor before committing money. Calculator figures are illustrative layout estimates, not a valuation or a forecast.</p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { containerPriceRows } from '~/utils/container-product-data'
import { DEPOT_COUNT, SITE_URL } from '~/utils/depots'

const path = '/guides/off-market-land-for-container-self-storage'
const canonical = `${SITE_URL}${path}`
const title = 'Off-Market Land for Container Self-Storage: Free UK Guide'
const description = 'Free UK guide to finding off-market land for a container self-storage yard: 7 ranked sources, owner letter and call scripts, site scorecard and planning tips.'
const image = `${SITE_URL}/images/hero-bg.jpg`
const published = '2026-12-03'
const updated = published
const updatedLabel = new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const toc = [
  { id: 'right-site', n: '01', label: 'The right site' },
  { id: 'sources', n: '02', label: '7 ways to find land' },
  { id: 'desk-research', n: '03', label: 'Desk research' },
  { id: 'approach', n: '04', label: 'Contacting owners' },
  { id: 'site-visit', n: '05', label: 'Site visit scorecard' },
  { id: 'numbers', n: '06', label: 'The numbers' },
  { id: 'planning', n: '07', label: 'Planning permission' },
  { id: 'deal', n: '08', label: 'Agreeing the deal' },
  { id: 'walk-away', n: '09', label: 'When to walk away' },
  { id: 'first-30-days', n: '10', label: 'Your first 30 days' },
]

const siteSpec = [
  { feature: 'Size', want: '0.5–2 acres usable (roughly 2,000–8,000 m²)', why: 'Room for 50–200 × 20ft units, plus turning space for customers and your HIAB or delivery lorry.' },
  { feature: 'Surface', want: 'Existing concrete or tarmac is ideal. Compacted hardcore is workable. Grass or mud will cost you.', why: 'After the containers, surfacing is usually the biggest setup cost. Existing hardstanding can save tens of thousands of pounds.' },
  { feature: 'Access', want: 'Directly off a proper road, with a wide entrance, no weight-restricted bridges and no narrow residential streets', why: 'Articulated and HIAB lorries need to get in to deliver containers, and customers need easy car access 7 days a week.' },
  { feature: 'Shape', want: 'Rectangular or square. Avoid long, thin strips and odd triangles.', why: 'Containers sit in rows with aisles of 6m or more. An awkward shape can waste a third of the land.' },
  { feature: 'Neighbours', want: 'Industrial, trade, haulage or warehousing. Ideally no houses directly overlooking.', why: 'Planning is much easier, and you’ll get fewer complaints about customers visiting early or late.' },
  { feature: 'Catchment', want: 'Houses, new-build estates and small businesses within a 10–15 minute drive, ideally with no large competitor nearby', why: 'Most storage customers live close by. People in new housing often have full garages and nowhere else to put things.' },
  { feature: 'Power & water', want: 'Power nearby for the gate, lights and CCTV. Water is useful but not essential.', why: 'An automated gate and cameras mean the site can run with very little staff time.' },
  { feature: 'Flood & ground', want: 'Not in Flood Zone 3, no known contamination and no steep slope', why: 'Flooding damages customers’ belongings and your reputation. Contaminated industrial land can leave you liable for the clean-up.' },
]

const sources = [
  {
    title: 'Drive the estates and write to the owners', badge: 'Most successful', tone: 'is-best',
    body: 'Choose 3–5 industrial estates in your area and drive slowly along every road. Photograph every empty yard, unused corner and plot holding little more than a few pallets. Note the address and any old signs, then find the owner (Section 03) and send them the letter in Section 04.',
    points: [
      { label: 'Best targets:', text: 'yards behind units, land next to builders’ merchants, old coal, timber or aggregate yards, and unused corners of large plots.' },
      { label: 'Why it works:', text: 'you can see the surface, access and neighbours before spending anything, and the owner receives a letter about their own land rather than a general mailshot.' },
    ],
  },
  {
    title: 'Businesses with spare yard space', badge: 'Most successful', tone: 'is-best',
    body: 'Hauliers, plant hire firms, scaffolders, builders’ merchants, car dealers, skip firms and manufacturers often have more yard than they need. You don’t need their whole site. Offer to rent the unused half or third, fenced off and ideally with its own gate.',
    points: [
      { label: 'What you’re offering:', text: 'a regular monthly income from land they aren’t using.' },
      { label: 'Where to start:', text: 'businesses you already know or use locally, such as garages, trades and suppliers, then work outwards. People are more open to someone they recognise.' },
    ],
    quote: '“Your yard looks bigger than you need at the back. Would you consider renting me that section? I’d fence it, put a gate on it and keep it tidy, and you’d get rent every month for land that isn’t being used.”',
  },
  {
    title: 'Farms with a yard or hardstanding', badge: 'Good potential', tone: 'is-best',
    body: 'Many farmers near towns already rent out barns or yard space to bring in extra income. A concrete farmyard or an old silage or machinery area near a main road can work well, especially on the edge of town where land is cheaper but customers don’t have far to drive.',
    points: [
      { label: 'How to find them:', text: 'drive the A-roads out of town, look on Google Earth for farmyards with large concrete areas, and ask at agricultural suppliers and feed merchants.' },
      { label: 'Be careful with:', text: 'open farmland with no hardstanding or commercial use. Planning is much harder (see Section 07).' },
    ],
  },
  {
    title: 'Local commercial agents', badge: 'Steady', tone: 'is-steady',
    body: 'Local agents handle plenty of land that never appears online, such as landlords testing the market, awkward yards, and probate or receivership sales. Register with every commercial agent in your area, in person, and leave a one-page summary of your requirements from Section 01, your budget and the fact that you can move quickly.',
    points: [
      { label: 'Call them every month.', text: 'Agents tend to ring the buyers they remember and find easy to deal with.' },
      { label: 'Ask directly:', text: '“Have you got anything that isn’t on your website? Yards, hardstanding, anything a bit rough?”' },
    ],
  },
  {
    title: 'Auctions, receivers and problem land', badge: 'Steady', tone: 'is-steady',
    body: 'Regional property auctions regularly include small industrial plots and yards with problems that put off other buyers, such as short leases, unclear access or Japanese knotweed next door. These can be good value, but only if you’ve done the checks in Sections 03 and 05 first.',
    points: [
      { label: 'Always read the legal pack', text: 'and check the title, access rights and any tenancies before you bid. Auction bids are legally binding.' },
      { label: 'Set your maximum bid', text: 'using the numbers in Section 06, and stick to it on the day.' },
    ],
  },
  {
    title: 'Ask everyone you know', badge: 'Steady', tone: 'is-steady',
    body: 'Tell people exactly what you’re looking for, and keep telling them: friends and family, work contacts, tradespeople, businesses on the estates, your accountant or solicitor, and anyone who follows you on social media. For example: “I’m looking for half an acre to two acres of yard within 15 minutes of [town]. I’ll pay a thank-you fee for any introduction that leads to a site.”',
    points: [
      { label: 'Post about it.', text: 'A short post or video from an industrial estate explaining what you’re looking for often works better than an advert. Landowners and their families do watch local business content.' },
      { label: 'Keep an eye out.', text: 'Look for empty yards whenever you’re driving for work or errands. If friends, family or colleagues regularly pass industrial estates, give them your requirements and ask them to let you know what they see.' },
    ],
  },
  {
    title: 'Councils, development agencies and estate landlords', badge: 'Long term', tone: 'is-steady',
    body: 'Councils, development corporations and large industrial estate landlords often own small leftover plots that are too small for a warehouse but suit storage. Councils also publish lists of surplus land and assets. This route is slow because of committees, valuations and formal processes, but it can lead to long, secure leases on well-located estates. Get on their lists, respond to every disposal notice in your area and expect it to take months. Keep it going in the background while you focus on Sources 1–3.',
    points: [],
  },
]

const landownerLetter = `Dear [Owner name],

My name is [Your full name]. I’m setting up a small container self-storage business locally, and I’m writing about your land at [site address / description].

I’m looking for a site for a small, tidy container storage yard, and I think your land could be suitable. I’d like to rent it on a proper lease, or talk about buying it if you would prefer to sell.

If we went ahead, I would:
• Fence and gate the site, with CCTV and lighting
• Place single-storey storage containers in neat rows
• Keep it clean, insured and well run. Customers book online and use a secure entry code, so there’s no disturbance.

You would receive a reliable monthly rent for land that isn’t currently earning anything, and I would cover the cost of setting up the agreement properly through solicitors.

Even if the timing isn’t right, I’d welcome a short conversation. You can reach me on [Your phone number] or at [Your email address].

Yours sincerely,
[Your full name]
[Your business name, if you have one]
[Your town / area]`

const callScript = `1. Thank them for calling and confirm which site they’re ringing about.
2. Explain the arrangement: “I’d rent it properly, with a lease through solicitors. The rent would be paid monthly, and I’d insure the site and keep it tidy.”
3. Ask about them and their land: How long have they owned it? Do they have any plans for it? Is there anything you should know about it? Listen more than you talk.
4. Suggest one next step: “Could I come and walk round it with you this week? It would only take twenty minutes and there’s no obligation. I’ll then put some figures in writing.”
5. Agree a day and time and check their best number. Send a text the same day to thank them.`

const knockScript = `“Morning, sorry to call in unannounced. My name’s [Your name]. I’m setting up a small container self-storage business locally and I’m looking for yard space. I drive past your land at [place] quite often.

I’m not an agent and I’m not here to give you a sales pitch. I just wanted to ask the owner directly whether you’d ever consider renting it out. Here’s my card with my details on the back.

If it’s a no, that’s absolutely fine. If you might be interested, I’ll put something in writing so you can think it over.”`

const copied = ref<string | null>(null)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
async function copy(key: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => { copied.value = null }, 2000)
  } catch {
    copied.value = null
  }
}

const scorecard = [
  { label: 'Access', text: 'a lorry can get in and turn easily' },
  { label: 'Surface', text: 'concrete or tarmac already down, or cheap to put right' },
  { label: 'Shape & size', text: 'fits rows of containers and 6m aisles without waste' },
  { label: 'Level & drained', text: 'no standing water and no steep slope' },
  { label: 'Neighbours', text: 'industrial around it, no houses overlooking' },
  { label: 'Catchment', text: 'within 15 minutes of housing or new estates' },
  { label: 'Visibility', text: 'can be seen from a busy road' },
  { label: 'Power', text: 'supply on site or nearby for the gate and CCTV' },
  { label: 'Boundaries', text: 'easy to fence in straight lines, with no obvious disputes' },
  { label: 'Owner', text: 'realistic, easy to deal with and actually owns the land' },
  { label: 'Planning', text: 'existing B8 or industrial use, or a history of it' },
  { label: 'Expansion', text: 'room to grow, or an owner with more land' },
]
const scored = ref<boolean[]>(scorecard.map(() => false))
const score = computed(() => scored.value.filter(Boolean).length)
const scoreLabel = computed(() => score.value === 0 ? 'Tap the points this site earns.' : `point${score.value === 1 ? '' : 's'} earned.`)

const acres = ref(1)
const rent = ref(130)
const units = computed(() => Math.round(acres.value * 100))
const gross = computed(() => units.value * (Number(rent.value) || 0))
const steady = computed(() => Math.round(gross.value * 0.85))
const gbp = (value: number) => `£${value.toLocaleString('en-GB')}`

const price = (size: string, condition: string) =>
  containerPriceRows.find(row => row.size === size && row.condition === condition)!.displayPrice.replace(/^From /, '')
const price20Used = price('20ft', 'Low-grade used')
const price20New = price('20ft', 'New 1-trip')

const faqs = [
  {
    question: 'How much land do I need for a container self-storage site?',
    answer: 'For a first or second site, aim for 0.5 to 2 acres of usable, flat land (roughly 2,000–8,000 m²). On less than half an acre, the cost of the gate, fencing and drainage takes most of the profit. Larger sites can work if the rent is phased, so you aren’t paying for land you can’t fill in the first year.',
  },
  {
    question: 'How many shipping containers fit on an acre?',
    answer: 'As a rough guide, an acre of well-shaped land holds around 85–115 single-storey 20ft containers once you allow for aisles of 6m or more and turning space for delivery lorries and customers. A measured layout of the site will give you the real figure.',
  },
  {
    question: 'Do I need planning permission for container self-storage?',
    answer: 'Usually, yes. Container self-storage is normally classed as a B8 (storage and distribution) use, and councils generally treat a container storage business as a use of the land that needs consent, however easily the containers can be moved. Land that already has B8 or lawful storage use is the easiest option. Otherwise, expect to make a change of use application. Get pre-application advice and speak to a planning consultant before you sign anything binding.',
  },
  {
    question: 'How do I find out who owns a piece of land?',
    answer: 'In England and Wales, HM Land Registry sells the title register for a few pounds. It shows the legal owner’s name and address, or the registered office if a company owns it. If the land is unregistered, ask the neighbours and the occupier next door, look up any company named on signs at Companies House, and ask local commercial agents.',
  },
  {
    question: 'Should I lease or buy land for container storage?',
    answer: 'Most new operators lease first, because it keeps their money in containers, which earn, rather than in land. Aim for a lease of 10 years or more (or 5 + 5) that is conditional on planning permission, ideally with an option or first refusal to buy once the site is established.',
  },
  {
    question: 'What containers do I need for a self-storage yard?',
    answer: `Most container storage yards use rows of single-storey 20ft containers, with more added as occupancy grows. Roseberry Containers supplies used 20ft containers from ${price20Used} and new 1-trip 20ft containers from ${price20New}, with delivery from ${DEPOT_COUNT} UK depots.`,
  },
]

const tocList = ref<HTMLElement | null>(null)
const activeId = ref<string | null>(null)
let observer: IntersectionObserver | undefined
onMounted(() => {
  const sections = toc.map(item => document.getElementById(item.id)).filter((el): el is HTMLElement => !!el)
  observer = new IntersectionObserver((entries) => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
    if (!visible) return
    activeId.value = visible.target.id
    const chip = tocList.value?.querySelector<HTMLElement>(`[data-id="${visible.target.id}"]`)
    if (chip && tocList.value) tocList.value.scrollTo({ left: chip.offsetLeft - 24, behavior: 'smooth' })
  }, { rootMargin: '-140px 0px -60% 0px' })
  sections.forEach(section => observer!.observe(section))
})
onBeforeUnmount(() => observer?.disconnect())

const headsOfTerms = [
  { label: 'Term:', text: 'aim for 10 years or more (or 5 + 5) so the fencing, gate and groundworks pay for themselves. If there’s a break clause, try to keep it until after year 5.' },
  { label: 'Rent and reviews:', text: 'fixed for the first few years, then linked to inflation or reviewed at market rate, with a rent-free or reduced period while you get planning and set up.' },
  { label: 'Planning condition:', text: 'the lease only starts, or you can end it, if planning is refused, with a long-stop date.' },
  { label: 'Use clause:', text: 'specifically allows container self-storage, customer access, CCTV, an automated gate and signs. Avoid a vague “storage” clause if you can.' },
  { label: 'Who pays for what:', text: 'surfacing, fencing, drainage, the power connection, business rates, insurance and repairs, each one named.' },
  { label: 'End of the lease:', text: 'what condition the land must be returned in, and who removes the containers and fencing. It’s normally you, so allow for the cost.' },
  { label: 'Option or first refusal to buy', text: 'if the owner decides to sell, with the price based on a formula or valuation method agreed now.' },
]

const walkAway = [
  { label: 'No legal access:', text: 'the entrance crosses someone else’s land without a written right of way, or the highways authority is likely to object.' },
  { label: 'Flood Zone 3, or a yard that floods:', text: 'one bad winter could mean compensating customers and bad local press.' },
  { label: 'Green Belt or open countryside with no commercial history,', text: 'where the council has already refused similar schemes nearby. The land may be cheap, but you’re unlikely to get permission.' },
  { label: 'Unclear ownership:', text: 'a disputed title, an owner who can’t be traced, family members who can’t agree, or an owner who won’t use solicitors.' },
  { label: 'Signs of contamination:', text: 'past fuel or chemical use, stained ground or buried tanks, unless the owner accepts responsibility in writing.' },
  { label: 'Terms that don’t work:', text: 'rent that only works at 100% occupancy, a term of under 5 years with no right to renew, or an owner who wants you to set everything up on a monthly rolling licence. You’d be taking all the risk.' },
  { label: 'Houses on every side', text: 'and a history of complaints about the site. Your customers’ comings and goings will add to them.' },
]

const weeks = [
  { title: 'Set your requirements and build a list', tasks: ['Write your requirements (Section 01) on one page', 'Choose your areas, starting with the towns and estates closest to home', 'Search Google Earth and pin 20+ empty yards', 'Set up your tracking spreadsheet'] },
  { title: 'Visit and research', tasks: ['Drive past every pinned site, take photos and give each a rough score', 'Get Land Registry titles for the best 10', 'Check the planning history and flood risk for each', 'Cross off the ones that fail and keep the spreadsheet up to date'] },
  { title: 'Contact owners', tasks: ['Send letters to the owners of your top 8–10 sites (Section 04)', 'Visit 3 local agents in person with your requirements', 'Tell friends, family, work contacts and local trades, and post your “land wanted” message', 'Book an initial chat with a planning consultant'] },
  { title: 'Conversations and visits', tasks: ['Send a short follow-up letter to anyone who hasn’t replied', 'Walk round every site where the owner is interested, using the scorecard (Section 05)', 'Run the numbers on the best two (Section 06)', 'Agree heads of terms on your first choice, subject to planning'] },
]

const officialLinks = [
  { label: 'HM Land Registry: ownership and title information (GOV.UK)', href: 'https://www.gov.uk/search-property-information-land-registry' },
  { label: 'Planning Portal: planning guidance and use classes in England', href: 'https://www.planningportal.co.uk/permission/common-projects/change-of-use/use-classes' },
  { label: 'Environment Agency: check the long-term flood risk for an area', href: 'https://www.gov.uk/check-long-term-flood-risk' },
  { label: 'Companies House: find the directors of a company that owns land', href: 'https://find-and-update.company-information.service.gov.uk/' },
]

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: 'Finding Off-Market Land for Container Self-Storage | Roseberry Containers' },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: image },
    { property: 'og:type', content: 'article' },
    { property: 'og:locale', content: 'en_GB' },
    { property: 'article:published_time', content: published },
    { property: 'article:modified_time', content: updated },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Finding Off-Market Land for Container Self-Storage' },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ],
  link: [{ rel: 'canonical', href: canonical }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: 'Finding off-market land for container self-storage',
            description,
            image,
            url: canonical,
            mainEntityOfPage: canonical,
            datePublished: published,
            dateModified: updated,
            about: ['Container self-storage', 'Finding land for self-storage', 'Planning permission for storage sites'],
            inLanguage: 'en-GB',
            author: { '@type': 'Organization', name: 'Roseberry Containers', url: SITE_URL },
            publisher: { '@type': 'Organization', name: 'Roseberry Containers', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.jpg` } },
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Self storage', item: `${SITE_URL}/self-storage` },
              { '@type': 'ListItem', position: 3, name: 'Off-market land guide', item: canonical },
            ],
          },
        ],
      }),
    },
  ],
})
</script>

<style scoped>
.land-guide { color: #183b2b; }
.land-guide section[id] { scroll-margin-top: 136px; }

/* Hero */
.lg-hero { background: #153e2c; color: #fff; padding-bottom: 48px; }
.lg-hero-inner { padding-top: 48px; padding-bottom: 36px; max-width: 880px; }
.lg-breadcrumb { display: flex; flex-wrap: wrap; gap: 8px; font-size: 13px; color: #b9c9bf; margin-bottom: 28px; }
.lg-breadcrumb a:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
.lg-breadcrumb [aria-current] { color: #dfc27b; }
.lg-eyebrow { color: #d8bc74; font-size: 11px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 18px; }
.lg-hero h1 { font-size: clamp(36px, 5vw, 60px); font-weight: 600; letter-spacing: -.04em; line-height: 1.06; max-width: 760px; }
.lg-intro { font-size: 17px; line-height: 1.8; color: #d7e2da; margin-top: 24px; max-width: 720px; }
.lg-byline { font-size: 13px; color: #b9c9bf; margin-top: 22px; }
.lg-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; }
.lg-tags li { font-size: 12px; padding: 6px 12px; border: 1px solid rgba(223, 194, 123, .35); border-radius: 999px; color: #e7dcbc; }
.lg-hero-figure { margin-top: 0; }
.lg-hero-figure img { width: 100%; height: clamp(220px, 34vw, 420px); object-fit: cover; border-radius: 4px; }
.lg-hero-figure figcaption { font-size: 13px; color: #b9c9bf; margin-top: 12px; line-height: 1.6; }

/* Table of contents */
.lg-toc { position: sticky; top: 64px; z-index: 40; background: #fff; border-bottom: 1px solid #dce3da; }
.lg-toc ol { display: flex; gap: 8px; overflow-x: auto; padding-top: 12px; padding-bottom: 12px; scrollbar-width: thin; }
.lg-toc a { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; font-size: 13px; font-weight: 500; padding: 7px 12px; border: 1px solid #dce3da; border-radius: 999px; min-height: 36px; }
.lg-toc a:hover { border-color: #183b2b; }
.lg-toc a span { color: #8a6a1f; font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
.lg-toc a[aria-current="true"] { background: #153e2c; border-color: #153e2c; color: #fff; }
.lg-toc a[aria-current="true"] span { color: #dfc27b; }

/* Typography */
.land-guide h1, .land-guide h2, .land-guide h3 { text-wrap: balance; }
.land-guide p, .land-guide li, .land-guide figcaption { text-wrap: pretty; }
.lg-calc-results strong, .lg-score-total span, .lg-num { font-variant-numeric: tabular-nums; }

/* Summary */
.lg-summary { margin-top: 40px; background: #faf5e6; border: 1px solid #ead9a8; border-radius: 6px; padding: 24px 28px; }
.lg-summary h2 { font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #8a6a1f; }
.lg-summary ul { list-style: disc; padding-left: 20px; margin-top: 12px; display: grid; gap: 8px; }
.lg-summary li { font-size: 16px; line-height: 1.65; color: #2b3a31; }

/* Body */
.lg-body { max-width: 980px; padding-top: 24px; padding-bottom: 24px; }
.lg-section { padding: 48px 0; border-bottom: 1px solid #e4e9e2; }
.lg-section:last-child { border-bottom: 0; }
.lg-section > p, .lg-section .lg-list, .lg-section .lg-steps, .lg-crosses { max-width: 68ch; }
.lg-section p { font-size: 17px; line-height: 1.75; color: #3c4b42; }
.lg-section p a, .lg-list a { color: #1d5a3a; font-weight: 600; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.lg-section p a:hover, .lg-list a:hover { color: #0e3021; text-decoration-thickness: 2px; }
.lg-section > p + p, .lg-section > p + .lg-table-wrap, .lg-section > * + * { margin-top: 20px; }
.lg-head { display: flex; gap: 18px; align-items: flex-start; margin-bottom: 24px; }
.lg-num { flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 6px; background: #153e2c; color: #dfc27b; font-size: 14px; font-weight: 700; margin-top: 4px; }
.lg-head h2 { font-size: clamp(26px, 3.2vw, 36px); font-weight: 600; letter-spacing: -.03em; line-height: 1.2; }
.lg-section .lg-lede { color: #55635a; margin-top: 10px; font-size: 18px; line-height: 1.7; max-width: 62ch; }
.lg-subhead { font-size: 18px; font-weight: 600; margin-bottom: 12px; }
.lg-note { font-size: 14px !important; color: #5b685f !important; border-left: 3px solid #dfc27b; padding-left: 16px; }
.lg-note strong { color: #183b2b; }

.lg-table-wrap { overflow-x: auto; border: 1px solid #dce3da; border-radius: 6px; }
.lg-table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.65; min-width: 640px; }
.lg-table thead th { background: #153e2c; color: #fff; text-align: left; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; padding: 12px 16px; }
.lg-table tbody th { text-align: left; font-weight: 600; padding: 14px 16px; vertical-align: top; white-space: nowrap; }
.lg-table td { padding: 14px 16px; vertical-align: top; color: #3c4b42; }
.lg-table td:last-child { color: #5b685f; }
.lg-table tbody tr + tr { border-top: 1px solid #e4e9e2; }

.lg-sources { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.lg-source { border: 1px solid #dce3da; border-radius: 6px; padding: 24px; display: flex; flex-direction: column; gap: 12px; }
.lg-source-wide { grid-column: 1 / -1; }
.lg-source-meta { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 11px !important; letter-spacing: .14em; text-transform: uppercase; color: #8a6a1f !important; font-weight: 700; }
.lg-badge { letter-spacing: 0; text-transform: none; font-size: 12px; padding: 4px 10px; border-radius: 999px; }
.lg-badge.is-best { background: #e2efe6; color: #1d5a3a; }
.lg-badge.is-steady { background: #f6efdc; color: #7a5c14; }
.lg-source h3 { font-size: 19px; font-weight: 600; letter-spacing: -.01em; }
.lg-source p, .lg-source li { font-size: 15px !important; line-height: 1.75; }
.lg-source ul { list-style: disc; padding-left: 20px; display: grid; gap: 8px; color: #3c4b42; }
.lg-source blockquote { background: #f1f3ee; border-radius: 6px; padding: 14px 16px; font-size: 15px; line-height: 1.7; }
.lg-quote-label { font-size: 11px !important; letter-spacing: .14em; text-transform: uppercase; color: #8a6a1f !important; font-weight: 700; margin-bottom: 6px; }

.lg-steps { list-style: none; counter-reset: step; display: grid; gap: 0; }
.lg-steps li { counter-increment: step; position: relative; padding: 20px 0 20px 56px; border-bottom: 1px solid #e4e9e2; }
.lg-steps li::before { content: counter(step); position: absolute; left: 0; top: 20px; width: 34px; height: 34px; border-radius: 50%; border: 2px solid #153e2c; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; }
.lg-steps h3 { font-size: 18px; font-weight: 600; margin-bottom: 6px; }
.lg-steps code { font-size: 13px; background: #f1f3ee; padding: 2px 6px; border-radius: 4px; }

.lg-callout { background: #eef4ef; border: 1px solid #cfe0d4; border-radius: 6px; padding: 22px 24px; }
.lg-callout-gold { background: #faf5e6; border-color: #ead9a8; }
.lg-callout h3 { font-size: 16px; font-weight: 700; margin-bottom: 8px; }
.lg-callout p, .lg-callout li { font-size: 15px !important; line-height: 1.75; color: #3c4b42; }
.lg-callout ol { display: grid; gap: 10px; list-style: decimal; padding-left: 20px; }

.lg-list { list-style: disc; padding-left: 22px; display: grid; gap: 12px; }
.lg-list li { font-size: 17px; line-height: 1.75; color: #3c4b42; }

.lg-template { border: 1px solid #cfe0d4; border-radius: 6px; overflow: hidden; }
.lg-template + .lg-template-pair, .lg-template-pair { margin-top: 18px; }
.lg-template-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.lg-template-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #153e2c; color: #fff; padding: 12px 16px; }
.lg-template-bar h3 { font-size: 15px; font-weight: 600; }
.lg-copy { flex-shrink: 0; background: #dfc27b; color: #183b2b; font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 999px; min-height: 36px; }
.lg-copy:hover { background: #edcf88; }
.lg-template pre { white-space: pre-wrap; font-family: inherit; font-size: 15px; line-height: 1.75; padding: 18px 20px; color: #2b3a31; margin: 0; }

.lg-panel { border: 1px solid #dce3da; border-radius: 6px; padding: 24px; background: #fafbf8; }
.lg-panel h3 { font-size: 20px; font-weight: 600; }
.lg-panel .lg-panel-sub { font-size: 14px; color: #5b685f; margin-top: 6px; }
.lg-panel > p { margin-top: 16px; }
.lg-score-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 18px; }
.lg-score-item { width: 100%; display: flex; gap: 12px; align-items: center; text-align: left; border: 1px solid #dce3da; background: #fff; border-radius: 6px; padding: 12px 14px; font-size: 14px; line-height: 1.5; min-height: 48px; transition: border-color .15s, background .15s; }
.lg-score-item:hover { border-color: #183b2b; }
.lg-score-item[aria-pressed="true"] { background: #e2efe6; border-color: #1d5a3a; }
.lg-check { flex-shrink: 0; width: 22px; height: 22px; border: 2px solid #687364; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; }
.lg-score-item[aria-pressed="true"] .lg-check { background: #1d5a3a; border-color: #1d5a3a; }
.lg-score-total { display: flex; align-items: baseline; gap: 10px; font-weight: 600; }
.lg-score-total span { font-size: 30px; font-weight: 700; color: #153e2c; }

.lg-calc-inputs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-top: 20px; }
.lg-calc-inputs label { display: flex; flex-direction: column; gap: 10px; font-size: 14px; font-weight: 600; }
.lg-calc-inputs input[type="range"] { accent-color: #1d5a3a; height: 40px; }
.lg-calc-inputs input[type="number"] { border: 1px solid #c8d2c6; border-radius: 6px; padding: 10px 12px; font-size: 16px; min-height: 44px; }
.lg-calc-results { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 18px; }
.lg-calc-results div { background: #153e2c; color: #fff; border-radius: 6px; padding: 16px; }
.lg-calc-results strong { display: block; font-size: 26px; font-weight: 700; color: #dfc27b; }
.lg-calc-results span { font-size: 12px; color: #d7e2da; }

.lg-cta { display: flex; justify-content: space-between; align-items: center; gap: 28px; background: #f6efdc; border: 1px solid #e6d9b4; border-radius: 6px; padding: 24px; }
.lg-cta-label { font-size: 11px !important; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #8a6a1f !important; }
.lg-cta h3 { font-size: 20px; font-weight: 600; margin: 6px 0 8px; }
.lg-cta p { font-size: 15px; }
.lg-cta-actions { display: flex; flex-direction: column; gap: 6px; align-items: center; flex-shrink: 0; }
.lg-button { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 14px 22px; border-radius: 3px; background: #153e2c; color: #fff; font-size: 14px; font-weight: 700; }
.lg-button:hover { background: #0e3021; }
.lg-text-link { font-size: 14px; font-weight: 600; padding: 10px 0; }
.lg-text-link:hover { text-decoration: underline; text-underline-offset: 4px; }

.lg-two-col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; }
.lg-two-col .lg-callout { margin-top: 18px; }
.lg-ticks, .lg-crosses { list-style: none; display: grid; }
.lg-ticks li, .lg-crosses li { position: relative; padding: 12px 0 12px 36px; border-bottom: 1px solid #e4e9e2; font-size: 15px; line-height: 1.7; color: #3c4b42; }
.lg-ticks li::before, .lg-crosses li::before { position: absolute; left: 0; top: 13px; width: 22px; height: 22px; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; }
.lg-ticks li::before { content: '✓'; background: #e2efe6; color: #1d5a3a; }
.lg-crosses li::before { content: '✕'; background: #f7e2df; color: #9b2c22; }

.lg-weeks { list-style: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.lg-weeks > li { border: 1px solid #dce3da; border-radius: 6px; padding: 18px; }
.lg-week-label { font-size: 11px !important; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #8a6a1f !important; }
.lg-weeks h3 { font-size: 16px; font-weight: 600; margin: 4px 0 10px; }
.lg-weeks ul { list-style: disc; padding-left: 18px; display: grid; gap: 6px; font-size: 14px; line-height: 1.6; color: #3c4b42; }

.lg-final { background: #153e2c; color: #fff; }
.lg-final-grid { display: flex; justify-content: space-between; align-items: center; gap: 40px; padding-top: 56px; padding-bottom: 56px; }
.lg-final h2 { font-size: clamp(26px, 3vw, 34px); font-weight: 600; letter-spacing: -.03em; }
.lg-final p { color: #d7e2da; line-height: 1.8; margin-top: 14px; max-width: 620px; }
.lg-final-actions { display: flex; flex-direction: column; align-items: center; gap: 6px; flex-shrink: 0; }
.lg-final .lg-button { background: #dfc27b; color: #183b2b; }
.lg-final .lg-button:hover { background: #edcf88; }
.lg-text-link-light { color: #e1e9e3; }

.land-guide :deep(.lg-faq) { background: #f1f3ee; }
.land-guide :deep(.lg-faq details) { background: #fff; }
.lg-sources-official { background: #fff; padding: 48px 0; border-top: 1px solid #e4e9e2; }
.lg-sources-official h2 { font-size: 22px; font-weight: 600; }
.lg-sources-official p { color: #5b685f; line-height: 1.8; margin-top: 10px; max-width: 720px; }
.lg-sources-official ul { display: grid; gap: 8px; margin-top: 18px; }
.lg-sources-official a { color: #1d5a3a; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; display: inline-block; padding: 4px 0; }
.lg-disclaimer { font-size: 13px; margin-top: 24px !important; }

.land-guide :deep(a:focus-visible), .land-guide button:focus-visible, .land-guide input:focus-visible { outline: 3px solid #b79541; outline-offset: 3px; }

@media (max-width: 1023px) {
  .lg-weeks { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lg-two-col { grid-template-columns: 1fr; }
  .lg-final-grid, .lg-cta { flex-direction: column; align-items: flex-start; }
  .lg-cta-actions, .lg-final-actions { align-items: flex-start; }
}
@media (max-width: 767px) {
  .lg-toc { position: static; }
  .land-guide section[id] { scroll-margin-top: 76px; }
  .lg-section p, .lg-list li { font-size: 16px; }
  .lg-section .lg-lede { font-size: 17px; }
  .lg-summary { padding: 20px; }
  .lg-sources, .lg-template-pair, .lg-score-grid, .lg-calc-inputs, .lg-calc-results, .lg-weeks { grid-template-columns: 1fr; }
  .lg-head { gap: 12px; }
  .lg-num { width: 36px; height: 36px; font-size: 13px; }
  .lg-section { padding: 36px 0; }
  .lg-intro { font-size: 16px; }
}
</style>
