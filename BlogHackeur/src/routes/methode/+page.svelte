<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';

	const steps = [
		{
			index: '01',
			title: 'Écouter & qualifier',
			text: 'Nous précisons votre situation, les actifs concernés, votre droit à agir et le résultat attendu. Un premier échange ne vaut pas autorisation de tester.'
		},
		{
			index: '02',
			title: 'Définir & autoriser',
			text: 'Devis, périmètre, exclusions, interlocuteurs, calendrier et confidentialité sont convenus par écrit. Les autorisations des tiers sont obtenues si nécessaire.'
		},
		{
			index: '03',
			title: 'Examiner & restituer',
			text: 'L’intervention respecte les limites convenues. Les constats sont expliqués, les priorités hiérarchisées et les recommandations rassemblées dans un livrable adapté.'
		},
		{
			index: '04',
			title: 'Corriger & vérifier',
			text: 'Vous choisissez les actions à engager. Une assistance à la correction ou une nouvelle vérification peut être prévue au devis, avec un périmètre et une date définis.'
		}
	];
</script>

<Seo
	title="Notre méthode"
	description="Comment se déroule une mission : qualification, autorisation écrite, périmètre, restitution et contre-vérification. Les limites de chaque étape sont explicitées."
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Notre méthode' }]} />
		<h1>Du besoin au <span class="serif" style="color:var(--accent);">plan d’action.</span></h1>
		<p class="lede">
			Une mission de cybersécurité doit vous permettre de décider. Nous définissons ensemble ce qui
			sera examiné, dans quelles conditions, puis les éléments qui vous seront remis.
		</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<ol class="steps">
			{#each steps as step (step.index)}
				<li>
					<span class="step-index">{step.index}</span>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="section" style="padding-top:0;">
	<div class="container split">
		<div class="panel">
			<h2>Ce que nous ne faisons pas</h2>
			<ul>
				<li>Récupérer un compte ou un accès perdu</li>
				<li>Surveiller un téléphone ou une personne</li>
				<li>Récupérer des cryptomonnaies ou des fonds</li>
				<li>Tester un système sans autorisation écrite</li>
				<li>Promettre l’absence de faille</li>
			</ul>
			<p style="margin-top:1rem;">
				Ces demandes relèvent d’autres procédures — officielles, judiciaires ou simplement
				impossibles techniquement. Les guides du journal expliquent lesquelles.
			</p>
		</div>
		<div class="panel">
			<h2>Ce que vous recevez</h2>
			<ul>
				<li>Un document d’autorisation signé avant intervention</li>
				<li>Un rapport décrivant le périmètre et les vérifications</li>
				<li>Des constats expliqués et hiérarchisés</li>
				<li>Des recommandations réalistes</li>
				<li>Une synthèse adaptée à votre audience</li>
			</ul>
			<p style="margin-top:1rem;">
				Le format exact est convenu au devis. La contre-vérification est une option distincte, avec
				son propre périmètre.
			</p>
		</div>
	</div>
</section>

<section class="section" style="padding-top:0;">
	<div class="container">
		<div class="panel">
			<h2>Le cadre légal, en une phrase</h2>
			<p>
				En France, l’accès ou le maintien frauduleux dans un système de traitement automatisé de
				données est réprimé par le code pénal. Une mission légitime repose donc sur une autorisation
				écrite du responsable habilité, un périmètre précis et des conditions d’arrêt connues de tous.
			</p>
			<p style="margin-top:0.8rem;">
				Cette page est informative et ne constitue pas un conseil juridique. Pour une situation
				contentieuse, consultez un avocat.
			</p>
		</div>
	</div>
</section>

<CtaBand
	title="Un projet à cadrer ?"
	description="Décrivez votre contexte et vos contraintes. Nous vous répondons avec un périmètre proposé, pas avec une promesse."
	ctaLabel="Nous écrire"
/>
