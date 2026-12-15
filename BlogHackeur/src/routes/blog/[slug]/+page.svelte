<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import ArticleCard from '#lib/components/ArticleCard.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { formatDate, relatedArticles, themeLabel } from '#lib/content/articles.ts';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const article = $derived(data.article);
	const related = $derived(relatedArticles(article.slug));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: article.title,
			description: article.description,
			datePublished: article.date,
			dateModified: article.updated ?? article.date,
			inLanguage: 'fr-FR',
			mainEntityOfPage: `${site.url}/blog/${article.slug}/`,
			author: { '@type': 'Organization', name: site.author },
			publisher: { '@type': 'Organization', name: site.name, url: site.url },
			articleSection: themeLabel(article.theme)
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Accueil', item: site.url + '/' },
				{ '@type': 'ListItem', position: 2, name: 'Le journal', item: site.url + '/blog/' },
				{ '@type': 'ListItem', position: 3, name: article.title }
			]
		}
	]);
</script>

<Seo
	title={article.title}
	description={article.description}
	type="article"
	jsonLd={jsonLd}
/>

<article>
	<header class="article-head">
		<div class="container">
			<Breadcrumbs
				items={[
					{ label: 'Accueil', href: '/' },
					{ label: 'Le journal', href: '/blog/' },
					{ label: themeLabel(article.theme) }
				]}
			/>
			<h1>{article.title}</h1>
			<p class="lede">{article.description}</p>
			<div class="article-meta" style="margin-top:1.4rem;">
				<span class="tag tag--accent">{themeLabel(article.theme)}</span>
				<time datetime={article.date}>{formatDate(article.date)}</time>
				<span class="dot"></span>
				<span>{article.readingTime} min de lecture</span>
				<span class="dot"></span>
				<span>Par {site.author}</span>
			</div>
		</div>
	</header>

	<div class="container article-layout">
		<div>
			<div class="prose">
				{@html data.html}
			</div>

			<div class="author-box">
				<div class="author-avatar" aria-hidden="true">BH</div>
				<div>
					<strong>{site.author}</strong>
					<p>
						Guides rédigés à partir des procédures officielles des plateformes et des recommandations
						des autorités françaises. Les limites de chaque méthode sont explicitées, et aucune
						prestation de récupération n’est proposée.
					</p>
				</div>
			</div>
		</div>

		<aside class="article-aside" aria-label="Sommaire et ressources">
			{#if data.toc.length > 0}
				<nav class="toc" aria-labelledby="toc-title">
					<h2 id="toc-title">Sommaire</h2>
					<ol>
						{#each data.toc as entry (entry.id)}
							<li><a href="#{entry.id}">{entry.text}</a></li>
						{/each}
					</ol>
				</nav>
			{/if}

			<div class="aside-card">
				<strong>Un doute persistant ?</strong>
				<p>
					Nous vous aidons à distinguer ce qui relève d’une procédure officielle, d’une vérification
					personnelle ou d’un audit encadré.
				</p>
				<a class="btn btn-ghost" href="/contact/">Nous écrire</a>
			</div>
		</aside>
	</div>
</article>

<section class="section" aria-labelledby="related-title" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">À lire ensuite</span>
				<h2 id="related-title">Guides liés.</h2>
			</div>
			<a class="link-arrow" href="/blog/">Tous les guides <span aria-hidden="true">↗</span></a>
		</div>
		<div class="grid-3">
			{#each related as item, i (item.slug)}
				<ArticleCard article={item} index={i + 1} />
			{/each}
		</div>
	</div>
</section>

<CtaBand />
