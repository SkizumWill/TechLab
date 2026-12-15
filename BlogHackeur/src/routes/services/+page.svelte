<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { site } from '#lib/site.ts';

	const services = [
		{
			index: '01',
			title: 'Audit de cybersécurité',
			summary: 'Identifier vos points d’exposition et savoir quoi corriger en priorité.',
			detail:
				'Revue des pratiques, des droits d’accès, des sauvegardes, des journaux et des configurations. Le livrable hiérarchise les constats et propose des corrections réalistes.',
			items: ['Entretiens et revue documentaire', 'Analyse des configurations', 'Priorisation des corrections']
		},
		{
			index: '02',
			title: 'Test d’intrusion web & API',
			summary: 'Évaluer les faiblesses d’un site, d’une application ou d’une API dans un cadre autorisé.',
			detail:
				'Vérifications actives sur les contrôles d’accès, la gestion de session, les entrées utilisateur et la logique métier, dans un périmètre et un créneau définis.',
			items: ['Périmètre et comptes de test', 'Scénarios métier', 'Rapport technique et synthèse']
		},
		{
			index: '03',
			title: 'Test d’intrusion réseau',
			summary: 'Examiner l’exposition et le cloisonnement d’un réseau interne ou externe autorisé.',
			detail:
				'Analyse de la surface exposée et des possibilités de déplacement depuis un point de départ convenu, avec des conditions d’arrêt explicites.',
			items: ['Cartographie de l’exposition', 'Tests de cloisonnement', 'Constats et recommandations']
		},
		{
			index: '04',
			title: 'Contre-vérification',
			summary: 'Confirmer que les corrections apportées ferment réellement les failles constatées.',
			detail:
				'Reprise ciblée des constats du rapport initial, sur un périmètre daté. Le livrable indique ce qui est corrigé, partiellement corrigé ou toujours ouvert.',
			items: ['Périmètre limité aux constats', 'Vérification datée', 'Statut par constat']
		}
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		serviceType: 'Audits de cybersécurité et tests d’intrusion',
		provider: { '@type': 'Organization', name: site.name, url: site.url },
		areaServed: 'FR',
		description:
			'Audits de cybersécurité, tests d’intrusion web, API et réseau, réalisés sur autorisation écrite et dans un périmètre défini.'
	};
</script>

<Seo
	title="Audits & tests d’intrusion"
	description="Audits de cybersécurité, pentests web, API et réseau en France. Périmètre autorisé, livrables, limites et tarifs sur devis."
	jsonLd={jsonLd}
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Audits & pentests' }]} />
		<h1>Comprendre. Tester. <span class="serif" style="color:var(--accent);">Prioriser.</span></h1>
		<p class="lede">
			Des prestations encadrées pour les entreprises, les indépendants et les particuliers. Un
			périmètre défini, une autorisation écrite, un rapport exploitable.
		</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="grid-2">
			{#each services as service (service.index)}
				<article class="panel">
					<div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">
						<span class="eyebrow eyebrow--plain">{service.index}</span>
						<span class="tag">Sur devis</span>
					</div>
					<h2 style="margin-top:0.8rem;">{service.title}</h2>
					<p>{service.summary}</p>
					<p style="margin-top:0.8rem;">{service.detail}</p>
					<ul>
						{#each service.items as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section" style="padding-top:0;">
	<div class="container split">
		<div>
			<span class="eyebrow">Le cadre</span>
			<h2 style="margin:0.9rem 0 1rem;">Aucun test sans autorisation écrite.</h2>
			<p class="lede">
				Le document d’autorisation précise les cibles, les exclusions, les créneaux, les
				interlocuteurs, les conditions d’arrêt et la confidentialité. Les systèmes de tiers ne sont
				jamais inclus sans accord explicite.
			</p>
			<p class="lede" style="margin-top:1rem;">
				Un test d’intrusion n’est ni une certification, ni une assurance, ni une surveillance
				continue : il décrit un état à un instant donné, sur un périmètre donné.
			</p>
		</div>
		<div class="panel">
			<h2>Ce qui détermine le prix</h2>
			<ul>
				<li>Nombre de cibles et complexité</li>
				<li>Rôles et comptes de test</li>
				<li>Profondeur attendue des scénarios</li>
				<li>Contraintes d’exploitation et horaires</li>
				<li>Livrables : rapport, synthèse, restitution</li>
				<li>Contre-vérification éventuelle</li>
			</ul>
			<p style="margin-top:1rem;">
				Un devis sérieux détaille ces facteurs. Un prix affiché sans périmètre ne veut rien dire.
			</p>
		</div>
	</div>
</section>

<section class="section" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Questions fréquentes</span>
				<h2>Avant de demander un devis.</h2>
			</div>
		</div>
		<div class="faq">
			<details>
				<summary>Faut-il un environnement de test ?</summary>
				<p>
					C’est préférable lorsque la production est sensible. À défaut, les créneaux et les
					précautions sont définis par écrit, avec des conditions d’arrêt claires.
				</p>
			</details>
			<details>
				<summary>Combien de temps prend une mission ?</summary>
				<p>
					Cela dépend du périmètre. Une application simple se traite en quelques jours ; un système
					avec plusieurs rôles et API demande davantage. Le calendrier figure au devis.
				</p>
			</details>
			<details>
				<summary>Que contient le rapport ?</summary>
				<p>
					Le périmètre, les vérifications menées, les constats, leurs limites, leur gravité et des
					recommandations. Une synthèse destinée à la direction peut être prévue.
				</p>
			</details>
			<details>
				<summary>Les données sont-elles confidentielles ?</summary>
				<p>
					Oui. La confidentialité est précisée dans le document d’autorisation, avec la durée de
					conservation des éléments collectés.
				</p>
			</details>
		</div>
	</div>
</section>

<CtaBand
	title="Parlons du périmètre."
	description="Décrivez les systèmes que vous êtes habilité à faire auditer, votre objectif et vos contraintes. Le périmètre, le prix et les livrables sont précisés avant tout engagement."
	ctaLabel="Demander un devis"
/>
