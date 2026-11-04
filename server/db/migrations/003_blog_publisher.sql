-- Additive only: existing articles, URLs, accounts and content are untouched.
CREATE TABLE IF NOT EXISTS blog_publisher_nonces (
  nonce UUID PRIMARY KEY,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS blog_publisher_nonces_expiry ON blog_publisher_nonces(expires_at);

CREATE TABLE IF NOT EXISTS blog_publisher_requests (
  client_id UUID NOT NULL REFERENCES clients(id),
  source_id UUID NOT NULL,
  actor_id UUID NOT NULL,
  request_id UUID NOT NULL,
  membership_id UUID NOT NULL,
  membership_version INTEGER NOT NULL,
  operation TEXT NOT NULL CHECK (operation IN ('blogSave', 'blogPublish')),
  request_input JSONB NOT NULL,
  result JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (client_id, source_id, actor_id, request_id)
);
