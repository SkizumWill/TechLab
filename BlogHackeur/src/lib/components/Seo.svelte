<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';

	interface Props {
		title: string;
		description?: string;
		type?: 'website' | 'article';
		image?: string;
		noindex?: boolean;
		/** Override the canonical URL. Pass `null` to omit it (error pages). */
		canonical?: string | null;
		jsonLd?: Record<string, unknown> | Record<string, unknown>[];
	}

	let {
		title,
		description = site.description,
		type = 'website',
		image = '/og-image.png',
		noindex = false,
		canonical,
		jsonLd
	}: Props = $props();

	const fullTitle = $derived(title === site.name ? title : `${title} · ${site.name}`);
	const canonicalUrl = $derived(
		canonical === null ? null : (canonical ?? site.url + page.url.pathname)
	);
	const ogImage = $derived(image.startsWith('http') ? image : site.url + image);
	const graph = $derived(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if canonicalUrl}
		<link rel="canonical" href={canonicalUrl} />
	{/if}
	{#if noindex}
		<meta name="robots" content="noindex, follow" />
	{:else}
		<meta name="robots" content="index, follow, max-image-preview:large" />
	{/if}

	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	{#if canonicalUrl}
		<meta property="og:url" content={canonicalUrl} />
	{/if}
	<meta property="og:image" content={ogImage} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	{#each graph as data}
		{@html `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`}
	{/each}
</svelte:head>
