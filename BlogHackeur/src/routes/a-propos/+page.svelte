<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { site } from '#lib/site.ts';
</script>

<Seo
	title="À propos & charte éditoriale"
	description="Qui écrit ces guides, comment ils sont vérifiés, et les règles que nous nous imposons : pas de récupération vendue, pas de promesse impossible, des limites explicites."
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'À propos' }]} />
		<h1>Des guides utiles, <span class="serif" style="color:var(--accent);">sans promesse magique.</span></h1>
		<p class="lede">
			{site.name} publie des ressources pratiques sur les incidents de sécurité courants. L’objectif
			est simple : vous aider à agir dans le bon ordre et à reconnaître ce qui relève de l’arnaque.
		</p>
	</div>
</section>

<section class="section">
	<div class="container split">
		<div>
			<span class="eyebrow">Pourquoi ce site</span>
			<h2 style="margin:0.9rem 0 1rem;">Le vide que ces guides comblent.</h2>
			<p class="lede">
				Une recherche sur un compte piraté renvoie surtout des offres de « récupération » payantes,
				souvent frauduleuses. Les procédures officielles existent, mais elles sont dispersées et
				rarement expliquées dans l’ordre.
			</p>
			<p class="lede" style="margin-top:1rem;">
				Nous rassemblons ces informations, indiquons leurs limites, et distinguons clairement ce qui
				relève d’une démarche personnelle, d’une procédure officielle ou d’un audit encadré.
			</p>
		</div>
		<div class="panel">
			<h2>Nos principes</h2>
			<ul>
				<li>Aucune récupération de compte ou de fonds n’est vendue.</li>
				<li>Les procédures officielles sont citées avant toute alternative.</li>
				<li>Les limites techniques sont explicitées, pas masquées.</li>
				<li>Les contenus sont datés et révisés.</li>
				<li>Aucun test n’est réalisé sans autorisation écrite.</li>
			</ul>
		</div>
	</div>
</section>

<section class="section" id="charte" style="padding-top:0;">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Charte éditoriale</span>
				<h2>Comment nous écrivons.</h2>
			</div>
			<p>
				Ces règles s’appliquent à chaque page du journal, y compris aux contenus les plus anciens
				lorsqu’ils sont révisés.
			</p>
		</div>

		<div class="grid-2">
			<div class="panel">
				<h2>Sources</h2>
				<p>
					Nous nous appuyons sur les procédures publiées par les plateformes, les recommandations
					des autorités françaises et les bonnes pratiques techniques documentées. Lorsqu’une
					information dépend d’un contexte précis, elle est présentée comme telle.
				</p>
			</div>
			<div class="panel">
				<h2>Limites</h2>
				<p>
					Un guide ne remplace ni un diagnostic sur votre appareil, ni un conseil juridique. Nous
					indiquons ce qu’une méthode permet de conclure — et ce qu’elle ne permet pas.
				</p>
			</div>
			<div class="panel">
				<h2>Corrections</h2>
				<p>
					Une erreur signalée est corrigée et la date de mise à jour est modifiée. Les corrections
					substantielle sont mentionnées en bas de page.
				</p>
			</div>
			<div class="panel">
				<h2>Indépendance</h2>
				<p>
					Les guides ne contiennent pas de lien d’affiliation vers des services de récupération. Les
					prestations d’audit sont présentées séparément, avec leur cadre et leurs limites.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="section" style="padding-top:0;">
	<div class="container">
		<div class="panel">
			<h2>Une question, une correction ?</h2>
			<p>
				Écrivez-nous à <a href="mailto:{site.email}" style="color:var(--accent);">{site.email}</a>. Pour
				une demande liée à une mission d’audit, précisez le périmètre envisagé et votre rôle sur les
				systèmes concernés.
			</p>
		</div>
	</div>
</section>

<CtaBand
	title="Besoin d’un cadre professionnel ?"
	description="Les audits et tests d’intrusion sont présentés séparément, avec leurs conditions et leurs limites."
	ctaLabel="Voir les prestations"
	ctaHref="/services/"
/>
