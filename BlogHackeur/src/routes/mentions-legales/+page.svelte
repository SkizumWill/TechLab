<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import { site } from '#lib/site.ts';
</script>

<Seo
	title="Mentions légales"
	description="Éditeur, hébergement, propriété intellectuelle et responsabilité. Informations légales du site."
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Mentions légales' }]} />
		<h1>Mentions légales</h1>
		<p class="lede">Dernière mise à jour : décembre 2026.</p>
	</div>
</section>

<section class="section">
	<div class="container prose">
		<h2>Éditeur du site</h2>
		<p>
			Le site {site.name} est un site de publication de contenus informatifs sur la cybersécurité.
			Les coordonnées de l’éditeur sont disponibles sur demande à l’adresse
			<a href="mailto:{site.email}">{site.email}</a>.
		</p>

		<h2>Hébergement</h2>
		<p>
			Le site est hébergé par Cloudflare Pages (Cloudflare, Inc.), dans le cadre d’un hébergement
			statique. Les pages sont générées à l’avance et servies depuis un réseau de diffusion de
			contenu.
		</p>

		<h2>Propriété intellectuelle</h2>
		<p>
			Les textes, la structure et les éléments graphiques originaux de ce site sont protégés par le
			droit d’auteur. Toute reproduction intégrale ou substantielle sans autorisation écrite est
			interdite. Les courtes citations accompagnées d’un lien vers la page d’origine sont autorisées.
		</p>

		<h2>Nature des contenus</h2>
		<p>
			Les guides publiés sont informatifs. Ils ne constituent ni un conseil juridique, ni une
			prestation de récupération de compte ou de fonds, ni une garantie de résultat. Les procédures
			des plateformes évoluent : vérifiez toujours les informations sur le site officiel du service
			concerné.
		</p>

		<h2>Responsabilité</h2>
		<p>
			L’éditeur s’efforce de maintenir des informations exactes et à jour, sans pouvoir garantir
			l’absence d’erreur. L’utilisation des informations publiées se fait sous la responsabilité du
			lecteur. Aucune intervention technique n’est réalisée sans autorisation écrite du responsable
			habilité du système concerné.
		</p>

		<h2>Liens externes</h2>
		<p>
			Les liens vers des sites tiers sont fournis à titre de référence. L’éditeur n’exerce aucun
			contrôle sur leur contenu et décline toute responsabilité à leur égard.
		</p>

		<h2>Signalements</h2>
		<p>
			Pour signaler une erreur, une atteinte au droit d’auteur ou un contenu problématique, écrivez à
			<a href="mailto:{site.email}">{site.email}</a> en précisant la page concernée.
		</p>
	</div>
</section>
