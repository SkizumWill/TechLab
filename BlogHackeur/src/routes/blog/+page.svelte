<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import ArticleCard from '#lib/components/ArticleCard.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { sortedArticles, themes, type ThemeId } from '#lib/content/articles.ts';
	import { site } from '#lib/site.ts';

	const all = sortedArticles();

	let query = $state('');
	let activeTheme = $state<ThemeId | 'all'>('all');

	$effect(() => {
		// Deep links such as /blog/?theme=mobile keep working on a static host.
		const requested = new URLSearchParams(window.location.search).get('theme');
		if (requested && themes.some((theme) => theme.id === requested)) {
			activeTheme = requested as ThemeId;
		}
	});

	const filtered = $derived.by(() => {
		const needle = query.trim().toLowerCase();
		return all.filter((article) => {
			const matchesTheme = activeTheme === 'all' || article.theme === activeTheme;
			if (!matchesTheme) return false;
			if (!needle) return true;
			return (
				article.title.toLowerCase().includes(needle) ||
				article.description.toLowerCase().includes(needle) ||
				article.coverLabel.toLowerCase().includes(needle)
			);
		});
	});

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: `Le journal · ${site.name}`,
		url: `${site.url}/blog/`,
		description: 'Guides pratiques sur les comptes piratés, la surveillance mobile et les arnaques.',
		inLanguage: 'fr-FR',
		blogPost: all.map((article) => ({
			'@type': 'BlogPosting',
			headline: article.title,
			datePublished: article.date,
			url: `${site.url}/blog/${article.slug}/`
		}))
	};
</script>

<Seo
	title="Le journal — guides cybersécurité"
	description="Tous les guides : comptes piratés, téléphones espionnés, faux hackers, audits et tests d’intrusion. Des réponses concrètes, sans promesse impossible."
	jsonLd={jsonLd}
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Le journal' }]} />
		<h1>Votre sécurité numérique, <span class="serif" style="color:var(--accent);">en clair.</span></h1>
		<p class="lede">
			Des guides pour comprendre votre situation, préparer vos questions et identifier les démarches
			utiles. Aucune promesse de récupération, aucune méthode douteuse.
		</p>
	</div>
</section>

<section class="section" style="padding-top:2rem;">
	<div class="container">
		<div class="toolbar">
			<div class="search">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<circle cx="11" cy="11" r="7" />
					<path d="m20 20-3.5-3.5" />
				</svg>
				<label class="sr-only" for="search-input" style="position:absolute;left:-9999px;">Rechercher dans les guides</label>
				<input
					id="search-input"
					type="search"
					placeholder="Rechercher dans les guides…"
					bind:value={query}
					autocomplete="off"
				/>
			</div>

			<div class="chips" role="group" aria-label="Filtrer par thème">
				<button
					class="chip"
					type="button"
					aria-pressed={activeTheme === 'all'}
					onclick={() => (activeTheme = 'all')}
				>
					Tout
				</button>
				{#each themes as theme (theme.id)}
					<button
						class="chip"
						type="button"
						aria-pressed={activeTheme === theme.id}
						onclick={() => (activeTheme = theme.id)}
					>
						{theme.short}
					</button>
				{/each}
			</div>
		</div>

		<p class="result-count" aria-live="polite">
			{filtered.length}
			{filtered.length > 1 ? 'guides' : 'guide'}
			{activeTheme === 'all' ? '' : `· ${themes.find((t) => t.id === activeTheme)?.label}`}
		</p>

		{#if filtered.length === 0}
			<div class="empty">
				Aucun guide ne correspond à cette recherche. Essayez un autre mot-clé ou revenez à « Tout ».
			</div>
		{:else}
			<div class="grid-3">
				{#each filtered as article, i (article.slug)}
					<ArticleCard {article} index={i + 1} />
				{/each}
			</div>
		{/if}
	</div>
</section>

<CtaBand
	title="Vous ne trouvez pas votre situation ?"
	description="Décrivez-la en quelques lignes : nous vous orientons vers le guide ou la procédure officielle adaptée."
	ctaLabel="Poser la question"
/>
