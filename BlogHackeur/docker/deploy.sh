#!/bin/sh
set -eu

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN is required (Pages: Edit permission)}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"

exec wrangler pages deploy build \
	--branch "${CF_PAGES_BRANCH:-main}" \
	--commit-dirty=true \
	"$@"
