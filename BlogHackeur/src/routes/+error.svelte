<script lang="ts">
	import { page } from '$app/state';
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo title="Page introuvable" description="Cette page n’existe pas ou a été déplacée." noindex canonical={null} />

<section class="page-head">
	<div class="container">
		<span class="eyebrow">Erreur {page.status}</span>
		<h1>Cette page n’existe pas.</h1>
		<p class="lede">
			Le lien est peut-être obsolète, ou l’adresse contient une faute de frappe. Les guides restent
			accessibles depuis le journal.
		</p>
		<div class="hero-actions">
			<a class="btn btn-primary" href="/blog/">Voir les guides ↗</a>
			<a class="btn btn-ghost" href="/">Retour à l’accueil</a>
		</div>
	</div>
</section>
