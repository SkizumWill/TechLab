<script lang="ts">
	import { page } from '$app/state';
	import { nav, site } from '#lib/site.ts';
	import Shield from './Shield.svelte';

	let open = $state(false);

	$effect(() => {
		// Close the mobile menu whenever the route changes.
		page.url.pathname;
		open = false;
	});

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		return path === href || path.startsWith(href);
	}
</script>

<header class="site-header">
	<div class="container header-inner">
		<a class="brand" href="/" aria-label="{site.name} — accueil">
			<span class="brand-mark"><Shield size={20} /></span>
			<span class="brand-text">
				{site.name}
				<small>cybersécurité</small>
			</span>
		</a>

		<nav class="nav" aria-label="Navigation principale">
			{#each nav as item (item.href)}
				<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
					{item.label}
				</a>
			{/each}
			<a class="btn btn-primary" href="/contact/">Demander un devis</a>
		</nav>

		<button
			class="nav-toggle"
			type="button"
			aria-expanded={open}
			aria-controls="mobile-nav"
			aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
			onclick={() => (open = !open)}
		>
			{#if open}
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
					<path d="M6 6l12 12M18 6L6 18" />
				</svg>
			{:else}
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
					<path d="M3 7h18M3 12h18M3 17h18" />
				</svg>
			{/if}
		</button>
	</div>

	<div class="mobile-nav" id="mobile-nav" hidden={!open}>
		<ul>
			{#each nav as item (item.href)}
				<li>
					<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
						{item.label}
					</a>
				</li>
			{/each}
			<li><a class="btn btn-primary" href="/contact/">Demander un devis</a></li>
		</ul>
	</div>
</header>
