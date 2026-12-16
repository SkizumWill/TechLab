# syntax=docker/dockerfile:1

ARG NODE_VERSION=22

# ---------------------------------------------------------------------------
# deps — install dependencies in a cached layer
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci

# ---------------------------------------------------------------------------
# build — prerender the static site into /app/build
# PUBLIC_* values are baked in at build time (canonical URLs, sitemap, robots).
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
ARG PUBLIC_SITE_URL=https://bloghackeur.pages.dev
ARG PUBLIC_CONTACT_EMAIL=contact@bloghackeur.fr
ENV PUBLIC_SITE_URL=${PUBLIC_SITE_URL} \
    PUBLIC_CONTACT_EMAIL=${PUBLIC_CONTACT_EMAIL}
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------------------------------------------------------------------------
# preview — serve build/ locally to check the exact artifact before deploying
# ---------------------------------------------------------------------------
FROM nginx:1.27-alpine AS preview
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 8080

# ---------------------------------------------------------------------------
# deploy — push build/ to Cloudflare Workers (static assets) with wrangler
# Requires CLOUDFLARE_API_TOKEN (Workers Scripts: Edit) and CLOUDFLARE_ACCOUNT_ID.
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS deploy
WORKDIR /app
ARG WRANGLER_VERSION=4
RUN npm install -g wrangler@${WRANGLER_VERSION} && npm cache clean --force
COPY --from=build /app/build ./build
COPY wrangler.toml ./
COPY docker/deploy.sh /usr/local/bin/deploy.sh
ENV HOME=/home/node \
    WRANGLER_SEND_METRICS=false
USER node
ENTRYPOINT ["/usr/local/bin/deploy.sh"]
