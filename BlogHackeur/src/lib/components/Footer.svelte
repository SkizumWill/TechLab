<script lang="ts">
	import { footerNav, site } from '#lib/site.ts';
	import Shield from './Shield.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="container">
		<div class="footer-top">
			<div class="footer-brand">
				<a class="brand" href="/" aria-label="{site.name} — accueil">
					<span class="brand-mark"><Shield size={20} /></span>
					<span class="brand-text">
						{site.name}
						<small>cybersécurité</small>
					</span>
				</a>
				<p>
					Des guides indépendants pour comprendre une compromission, vérifier une suspicion et
					reprendre le contrôle. Aucune récupération de compte ou de fonds n’est proposée.
				</p>
			</div>
		</div>

		<div class="footer-grid">
			{#each footerNav as column (column.title)}
				<div class="footer-col">
					<h2>{column.title}</h2>
					{#each column.links as link (link.href)}
						<a href={link.href}>{link.label}</a>
					{/each}
				</div>
			{/each}
		</div>

		<div class="footer-bottom">
			<span>© {year} {site.name}. Tous droits réservés.</span>
			<span>Contenus informatifs — aucune prestation de récupération.</span>
		</div>
	</div>
</footer>
