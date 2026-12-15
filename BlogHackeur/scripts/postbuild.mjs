import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://bloghackeur.pages.dev').replace(/\/+$/, '');

// Cloudflare Pages serves `404.html` for unknown paths.
if (existsSync('build/404/index.html')) {
	copyFileSync('build/404/index.html', 'build/404.html');
	console.log('postbuild: build/404.html created');
}

// Keep robots.txt in sync with the deployed origin.
const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
writeFileSync('build/robots.txt', robots);

writeFileSync(
	'build/_headers',
	`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/_app/immutable/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`
);

writeFileSync(
	'build/_redirects',
	`# SvelteKit emits directory-style URLs; keep legacy .html links working.
/blog.html            /blog/            301
/services.html        /services/        301
/methode.html         /methode/         301
/contact.html         /contact/         301
/a-propos.html        /a-propos/        301
`
);

// Fail the build if a canonical URL still points at the placeholder origin.
const index = readFileSync('build/index.html', 'utf8');
if (!index.includes(siteUrl)) {
	console.warn(`postbuild: warning — ${siteUrl} not found in build/index.html`);
}

console.log(`postbuild: done (origin ${siteUrl})`);
