#!/bin/sh
set -eu

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN is required (Workers Scripts: Edit permission)}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"

exec wrangler deploy --config wrangler.toml "$@"
