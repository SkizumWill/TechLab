<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import { site } from '#lib/site.ts';
</script>

<Seo
	title="Confidentialité"
	description="Quelles données sont collectées, pourquoi, combien de temps, et comment exercer vos droits. Ce site statique ne dépose aucun cookie publicitaire."
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Confidentialité' }]} />
		<h1>Confidentialité</h1>
		<p class="lede">Dernière mise à jour : décembre 2026.</p>
	</div>
</section>

<section class="section">
	<div class="container prose">
		<h2>Principe</h2>
		<p>
			Ce site est statique : les pages sont générées à l’avance et servies telles quelles. Il ne
			dépose aucun cookie publicitaire, n’utilise aucun outil de mesure d’audience et ne crée aucun
			profil de visiteur.
		</p>

		<h2>Données techniques</h2>
		<p>
			Comme tout site web, l’hébergeur traite des données techniques de connexion (adresse IP, date,
			page demandée, agent utilisateur) pour servir les pages et assurer la sécurité du service. Ces
			traitements relèvent de l’hébergeur et sont décrits dans sa propre politique de confidentialité.
		</p>

		<h2>Formulaire de contact</h2>
		<p>
			Le formulaire de contact ne transmet rien à ce site : il prépare un message dans votre
			messagerie ou dans WhatsApp, que vous relisez et envoyez vous-même. Les informations saisies ne
			sont donc pas enregistrées par le site.
		</p>
		<p>
			Si vous nous écrivez, votre message et vos coordonnées sont utilisés uniquement pour répondre à
			votre demande. Ils ne sont ni revendus, ni utilisés à des fins publicitaires.
		</p>

		<h2>Durée de conservation</h2>
		<p>
			Les échanges par courriel sont conservés le temps nécessaire au traitement de la demande, puis
			archivés ou supprimés selon les obligations applicables.
		</p>

		<h2>Vos droits</h2>
		<p>
			Vous disposez d’un droit d’accès, de rectification, d’effacement et d’opposition sur les
			données vous concernant. Pour l’exercer, écrivez à
			<a href="mailto:{site.email}">{site.email}</a>. Vous pouvez également adresser une réclamation à
			la CNIL.
		</p>

		<h2>Sécurité</h2>
		<p>
			Le site est servi en HTTPS. Aucun mot de passe, code de connexion, clé privée ou phrase de
			récupération ne doit être transmis par le formulaire ou par courriel.
		</p>

		<h2>Modifications</h2>
		<p>
			Cette page peut être mise à jour pour refléter un changement de fonctionnement du site. La date
			de mise à jour figure en haut de page.
		</p>
	</div>
</section>
