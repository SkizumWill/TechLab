<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
</script>

<Seo title="Page introuvable" description="Cette page n’existe pas ou a été déplacée." noindex canonical={null} />

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Page introuvable' }]} />
		<h1>Cette page <span class="serif" style="color:var(--accent);">n’existe pas.</span></h1>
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

<section class="section">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Accès rapide</span>
				<h2>Les pages les plus consultées.</h2>
			</div>
		</div>
		<div class="grid-3">
			<a class="panel" href="/blog/compte-pirate-les-30-premieres-minutes/">
				<h2 style="font-size:1.05rem;">Compte piraté : les 30 premières minutes</h2>
				<p style="margin-top:0.5rem;">L’ordre exact des actions à mener.</p>
			</a>
			<a class="panel" href="/blog/reconnaitre-un-faux-hacker/">
				<h2 style="font-size:1.05rem;">Reconnaître un faux hacker</h2>
				<p style="margin-top:0.5rem;">Sept signaux avant tout paiement.</p>
			</a>
			<a class="panel" href="/services/">
				<h2 style="font-size:1.05rem;">Audits &amp; tests d’intrusion</h2>
				<p style="margin-top:0.5rem;">Périmètre, livrables et cadre légal.</p>
			</a>
		</div>
	</div>
</section>
