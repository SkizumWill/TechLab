import { error } from '@sveltejs/kit';
import { articles, getArticle } from '#lib/content/articles.ts';
import { renderArticle } from '#lib/markdown.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => articles.map((article) => ({ slug: article.slug }));

export const load: PageLoad = ({ params }) => {
	const article = getArticle(params.slug);

	if (!article) {
		error(404, 'Guide introuvable');
	}

	const { html, toc } = renderArticle(article.body);

	return { article, html, toc };
};
