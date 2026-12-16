# BlogHackeur

Blog statique francophone sur la cybersécurité : comptes piratés, téléphones suspects,
arnaques aux faux hackers, audits et tests d’intrusion autorisés.

Construit avec **SvelteKit 3** (Svelte 5, runes) et prérendu intégralement en HTML statique
via `@sveltejs/adapter-static`, pour un déploiement sur **Cloudflare Pages**.

## Développement

```sh
npm install
npm run dev
```

## Vérifications

```sh
npm run check   # svelte-check (TypeScript + Svelte)
npm run build   # build statique dans build/
npm run preview # prévisualisation du build
```

## Structure

```
src/
  app.css                     design system (thème sombre, accent menthe)
  app.html                    shell HTML
  env.ts                      variables publiques validées (defineEnvVars)
  lib/
    site.ts                   métadonnées du site et navigation
    markdown.ts               rendu Markdown + sommaire ancré
    content/articles.ts       contenu des guides (source unique)
    components/               Header, Footer, Seo, ArticleCard, CtaBand…
  routes/
    +layout.ts                prerender = true, trailingSlash = 'always'
    +page.svelte              accueil
    blog/                     index avec recherche et filtres
    blog/[slug]/              guide (entrées générées depuis articles.ts)
    services/ methode/ a-propos/ contact/ mentions-legales/ confidentialite/
    404/                      page introuvable (copiée en 404.html au build)
    sitemap.xml/+server.ts    sitemap généré au build
scripts/postbuild.mjs        404.html, _headers, _redirects, robots.txt
```

## Ajouter un guide

1. Ajouter une entrée dans `src/lib/content/articles.ts` (`slug`, `title`, `description`,
   `date`, `theme`, `readingTime`, `coverLabel`, `body` en HTML).
2. `npm run build` : la page, le sitemap et les liens liés sont générés automatiquement.

Le `body` accepte du HTML simple. Les classes disponibles dans le contenu :
`callout`, `callout--warn`, `serif`.

## Déploiement sur Cloudflare Pages

### Option A — via Git (recommandé)

1. Pousser le dépôt sur GitHub/GitLab.
2. Dans le tableau de bord Cloudflare → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, sélectionner le dépôt.
3. Réglages de build :
   - **Framework preset** : `SvelteKit` (ou `None`)
   - **Build command** : `npm run build`
   - **Build output directory** : `build`
   - **Node version** : `22` (fichier `.node-version` fourni)
4. Variables d’environnement (Production **et** Preview) :
   - `PUBLIC_SITE_URL` = `https://votre-domaine.fr` (sans slash final)
   - `PUBLIC_CONTACT_EMAIL` = `contact@votre-domaine.fr`
5. Déployer. `build/_headers` et `build/_redirects` sont pris en compte automatiquement.

### Option B — en ligne de commande

```sh
npx wrangler login
npm run deploy          # build + wrangler pages deploy build
```

`wrangler.toml` déclare `pages_build_output_dir = "build"`.

### Option C — avec Docker

Le `Dockerfile` est multi-étapes : `deps` → `build` → `preview` (nginx) et `deploy` (wrangler).

```sh
# 1. Vérifier le rendu exact du build statique
docker compose up --build preview        # http://localhost:8080

# 2. Déployer sur Cloudflare Pages
export CLOUDFLARE_API_TOKEN=...          # jeton « Cloudflare Pages : Edit »
export CLOUDFLARE_ACCOUNT_ID=...
export PUBLIC_SITE_URL=https://votre-domaine.fr
docker compose run --rm deploy
```

Sans Compose :

```sh
docker build --target preview -t bloghackeur:preview \
  --build-arg PUBLIC_SITE_URL=https://votre-domaine.fr .
docker run --rm -p 8080:8080 bloghackeur:preview

docker build --target deploy -t bloghackeur:deploy \
  --build-arg PUBLIC_SITE_URL=https://votre-domaine.fr .
docker run --rm -e CLOUDFLARE_API_TOKEN -e CLOUDFLARE_ACCOUNT_ID \
  -e CF_PAGES_BRANCH=main bloghackeur:deploy
```

`PUBLIC_SITE_URL` et `PUBLIC_CONTACT_EMAIL` sont figés **au build** (URL canoniques, sitemap,
`robots.txt`) : ce sont des `--build-arg`, pas des variables d’exécution. Le conteneur `deploy`
n’embarque que `build/` et `wrangler.toml`, et échoue immédiatement si les identifiants
Cloudflare manquent.

### Domaine personnalisé

Cloudflare Pages → **Custom domains** → ajouter le domaine, puis **redéployer** avec
`PUBLIC_SITE_URL` mis à jour : les URL canoniques, le sitemap et `robots.txt` en dépendent.

## Notes

- Le site ne dépose aucun cookie et n’embarque aucun outil de mesure d’audience.
- Le formulaire de contact ne transmet rien : il prépare un message dans la messagerie du
  visiteur (`mailto:`) ou dans WhatsApp.
- Une CSP par hachage est générée au build (`csp.mode = 'hash'`).
- Les polices sont auto-hébergées dans `static/fonts/` (aucune requête vers Google).
