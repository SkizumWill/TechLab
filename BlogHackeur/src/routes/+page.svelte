<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import ArticleCard from '#lib/components/ArticleCard.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Shield from '#lib/components/Shield.svelte';
	import { sortedArticles, themes } from '#lib/content/articles.ts';
	import { site } from '#lib/site.ts';

	const all = sortedArticles();
	const featured = all.filter((article) => article.featured).slice(0, 2);
	const latest = all.filter((article) => !article.featured).slice(0, 6);

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: site.name,
			url: site.url,
			description: site.description,
			inLanguage: 'fr-FR'
		},
		{
			'@context': 'https://schema.org',
			'@type': 'Organization',
			name: site.name,
			url: site.url,
			description: site.description,
			email: site.email
		}
	];
</script>

<Seo title={site.name} description={site.description} jsonLd={jsonLd} />

<section class="hero">
	<div class="container hero-grid">
		<div>
			<span class="eyebrow">Guides indépendants · France</span>
			<h1>
				Comprendre l’incident. <em>Reprendre la main.</em>
			</h1>
			<p class="lede">
				Comptes piratés, téléphones suspects, arnaques aux faux hackers : des guides clairs pour
				savoir quoi faire, dans quel ordre, et ce qu’il ne faut surtout pas payer.
			</p>
			<div class="hero-actions">
				<a class="btn btn-primary" href="/blog/">Lire les guides <span aria-hidden="true">↗</span></a>
				<a class="link-arrow" href="/services/">Audits &amp; pentests <span aria-hidden="true">↓</span></a>
			</div>
			<p class="hero-note">Particuliers · Indépendants · TPE &amp; PME · Équipes IT</p>
		</div>

		<figure class="hero-art">
			<Shield size={220} />
			<figcaption>Comprendre. Vérifier. Sécuriser.</figcaption>
		</figure>
	</div>
</section>

<div class="assurances">
	<div class="container assurances-inner">
		<div>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
			Aucune récupération vendue
		</div>
		<div>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
			Procédures officielles d’abord
		</div>
		<div>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
			Sources et limites citées
		</div>
		<div>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
			Autorisation écrite pour tout test
		</div>
	</div>
</div>

<section class="section" aria-labelledby="themes-title">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Par situation</span>
				<h2 id="themes-title">Votre problème. Notre point de départ.</h2>
			</div>
			<p>
				Chaque parcours rassemble les guides utiles, les vérifications gratuites et les démarches
				officielles à connaître.
			</p>
		</div>

		<div class="grid-2">
			{#each themes as theme (theme.id)}
				<a class="panel" href="/blog/?theme={theme.id}" style="display:block;">
					<span class="tag tag--accent">{theme.short}</span>
					<h2 style="margin-top:0.9rem;">{theme.label}</h2>
					<p style="margin-top:0.5rem;">
						{#if theme.id === 'comptes'}
							Reprendre le contrôle d’un compte compromis, dans le bon ordre, sans perdre les preuves.
						{:else if theme.id === 'mobile'}
							Trier les signaux d’un téléphone suspect avant d’installer quoi que ce soit.
						{:else if theme.id === 'arnaques'}
							Reconnaître une promesse impossible et éviter de payer deux fois.
						{:else}
							Cadrer un audit ou un test d’intrusion, comprendre les livrables et les limites.
						{/if}
					</p>
					<span class="link-arrow" style="margin-top:1rem;">Explorer <span aria-hidden="true">↗</span></span>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section" aria-labelledby="featured-title" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">À lire en premier</span>
				<h2 id="featured-title">Les guides essentiels.</h2>
			</div>
			<a class="link-arrow" href="/blog/">Tous les guides <span aria-hidden="true">↗</span></a>
		</div>

		<div class="grid-2">
			{#each featured as article, i (article.slug)}
				<ArticleCard {article} index={i + 1} featured />
			{/each}
		</div>
	</div>
</section>

<section class="section" aria-labelledby="latest-title" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Le journal</span>
				<h2 id="latest-title">Comprendre, pour mieux agir.</h2>
			</div>
			<p>Des guides pratiques, mis à jour quand les procédures des plateformes changent.</p>
		</div>

		<div class="grid-3">
			{#each latest as article, i (article.slug)}
				<ArticleCard {article} index={i + 3} />
			{/each}
		</div>
	</div>
</section>

<section class="section" aria-labelledby="method-title" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Notre méthode</span>
				<h2 id="method-title">Du besoin au plan d’action.</h2>
			</div>
			<p>
				Un audit doit vous permettre de décider. Le périmètre, les livrables et les limites sont
				connus avant l’intervention.
			</p>
		</div>

		<ol class="steps">
			<li>
				<span class="step-index">01</span>
				<h3>Écouter &amp; qualifier</h3>
				<p>Situation, actifs concernés, droit à agir et résultat attendu. Un échange ne vaut pas autorisation.</p>
			</li>
			<li>
				<span class="step-index">02</span>
				<h3>Définir &amp; autoriser</h3>
				<p>Devis, périmètre, exclusions, calendrier et confidentialité convenus par écrit.</p>
			</li>
			<li>
				<span class="step-index">03</span>
				<h3>Examiner &amp; restituer</h3>
				<p>Constats expliqués, priorités hiérarchisées, recommandations réalistes.</p>
			</li>
			<li>
				<span class="step-index">04</span>
				<h3>Corriger &amp; vérifier</h3>
				<p>Assistance à la correction et contre-vérification en option, avec un périmètre daté.</p>
			</li>
		</ol>
	</div>
</section>

<section class="section" aria-labelledby="faq-title" style="padding-top:0;">
	<div class="container split">
		<div>
			<span class="eyebrow">Vos questions</span>
			<h2 id="faq-title" style="margin:0.9rem 0 1rem;">Des réponses claires.</h2>
			<p class="lede">
				Un point reste à éclaircir ? <a href="/contact/" style="color:var(--accent);">Écrivez-nous</a>.
			</p>
		</div>
		<div class="faq">
			<details>
				<summary>Proposez-vous de récupérer un compte piraté ?</summary>
				<p>
					Non. La récupération d’un compte passe par la procédure officielle et gratuite de la
					plateforme concernée. Nos guides expliquent comment la mener ; nous ne vendons aucune
					intervention d’accès.
				</p>
			</details>
			<details>
				<summary>Quelle différence entre un audit et un test d’intrusion ?</summary>
				<p>
					L’audit examine les pratiques et configurations pour prioriser les corrections. Le test
					d’intrusion vérifie activement des cibles autorisées. Le devis précise la méthode, le
					périmètre et les livrables.
				</p>
			</details>
			<details>
				<summary>Quelles autorisations sont nécessaires ?</summary>
				<p>
					Le responsable habilité doit autoriser par écrit les vérifications. Les cibles, créneaux,
					exclusions et conditions d’arrêt sont définis. Les systèmes de tiers ne sont jamais inclus
					sans autorisation.
				</p>
			</details>
			<details>
				<summary>Un test garantit-il l’absence de faille ?</summary>
				<p>
					Non. Les résultats correspondent au périmètre et à la période examinés. Un test n’est ni
					une certification ni une surveillance continue.
				</p>
			</details>
			<details>
				<summary>Les guides sont-ils à jour ?</summary>
				<p>
					Ils sont révisés lorsque les procédures des plateformes changent. La date de publication
					est affichée sur chaque page, et les limites de chaque méthode sont explicitées.
				</p>
			</details>
		</div>
	</div>
</section>

<CtaBand />
