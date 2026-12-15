import { Marked } from 'marked';

export interface TocEntry {
	id: string;
	text: string;
	level: 2 | 3;
}

export interface RenderedArticle {
	html: string;
	toc: TocEntry[];
}

function slugify(text: string): string {
	return text
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 60);
}

function decodeEntities(text: string): string {
	return text
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

/**
 * Renders the article and builds its table of contents.
 *
 * Article bodies mix Markdown and raw HTML, so headings are collected from the
 * final HTML rather than from Markdown tokens: that keeps anchors and the
 * sidebar in sync whatever the source syntax.
 */
export function renderArticle(markdown: string): RenderedArticle {
	const marked = new Marked({ gfm: true });
	const html = marked.parse(markdown, { async: false }) as string;

	const toc: TocEntry[] = [];
	const used = new Map<string, number>();

	const withIds = html.replace(
		/<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/g,
		(match, depth: string, attrs = '', inner: string) => {
			const level = Number(depth) as 2 | 3;
			const plain = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim();
			if (!plain) return match;

			const base = slugify(plain) || 'section';
			const seen = used.get(base) ?? 0;
			used.set(base, seen + 1);
			const id = seen === 0 ? base : `${base}-${seen + 1}`;

			toc.push({ id, text: plain, level });

			const cleaned = attrs.replace(/\sid="[^"]*"/, '');
			return `<h${depth}${cleaned} id="${id}">${inner}</h${depth}>`;
		}
	);

	return { html: withIds, toc };
}
