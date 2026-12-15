<script lang="ts">
	import type { Article } from '#lib/content/articles.ts';
	import { formatDate, themeLabel } from '#lib/content/articles.ts';

	interface Props {
		article: Article;
		index?: number;
		featured?: boolean;
	}

	let { article, index, featured = false }: Props = $props();

	const number = $derived(index !== undefined ? String(index).padStart(2, '0') : null);
</script>

<article class="card" class:card--featured={featured}>
	<a href="/blog/{article.slug}/" aria-label={article.title}>
		<div class="card-cover">
			<div class="card-cover-top">
				<span>{number ? `Journal / ${number}` : 'Journal'}</span>
				<span>{themeLabel(article.theme)}</span>
			</div>
			<strong>{article.coverLabel}</strong>
		</div>
		<div class="card-body">
			<div class="card-meta">
				<time datetime={article.date}>{formatDate(article.date)}</time>
				<span class="dot"></span>
				<span>{article.readingTime} min</span>
			</div>
			<h3>{article.title}</h3>
			<p>{article.description}</p>
			<span class="link-arrow">Lire le guide <span aria-hidden="true">↗</span></span>
		</div>
	</a>
</article>
