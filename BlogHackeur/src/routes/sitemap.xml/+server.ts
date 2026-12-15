import { articles } from '#lib/content/articles.ts';
import { site } from '#lib/site.ts';

const staticPages = [
	{ path: '/', priority: '1.0', changefreq: 'weekly' },
	{ path: '/blog/', priority: '0.9', changefreq: 'weekly' },
	{ path: '/services/', priority: '0.8', changefreq: 'monthly' },
	{ path: '/methode/', priority: '0.7', changefreq: 'monthly' },
	{ path: '/a-propos/', priority: '0.6', changefreq: 'monthly' },
	{ path: '/contact/', priority: '0.6', changefreq: 'yearly' },
	{ path: '/mentions-legales/', priority: '0.2', changefreq: 'yearly' },
	{ path: '/confidentialite/', priority: '0.2', changefreq: 'yearly' }
];

export const prerender = true;

export function GET() {
	const urls = [
		...staticPages.map(
			(page) => `	<url>
		<loc>${site.url}${page.path}</loc>
		<changefreq>${page.changefreq}</changefreq>
		<priority>${page.priority}</priority>
	</url>`
		),
		...articles.map(
			(article) => `	<url>
		<loc>${site.url}/blog/${article.slug}/</loc>
		<lastmod>${article.updated ?? article.date}</lastmod>
		<changefreq>monthly</changefreq>
		<priority>0.7</priority>
	</url>`
		)
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=3600'
		}
	});
}
