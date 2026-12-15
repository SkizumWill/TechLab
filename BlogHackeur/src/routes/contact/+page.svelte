<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import { site } from '#lib/site.ts';

	let name = $state('');
	let email = $state('');
	let audience = $state('Particulier');
	let subject = $state('Question sur un guide');
	let message = $state('');
	let status = $state('');

	const subjects = [
		'Question sur un guide',
		'Audit de cybersécurité',
		'Test d’intrusion web & API',
		'Test d’intrusion réseau',
		'Contre-vérification après correction',
		'Autre demande'
	];

	function buildBody(): string {
		return [
			`Nom : ${name}`,
			`E-mail : ${email}`,
			`Profil : ${audience}`,
			`Demande : ${subject}`,
			'',
			message
		].join('\n');
	}

	function sendEmail(event: SubmitEvent) {
		event.preventDefault();
		const body = buildBody();
		window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
			`[${site.name}] ${subject}`
		)}&body=${encodeURIComponent(body)}`;
		status = 'Votre messagerie s’ouvre avec le message prérempli. Vous le relisez puis vous l’envoyez.';
	}

	function sendWhatsApp() {
		const text = `Bonjour, ${buildBody()}`;
		window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
		status = 'WhatsApp s’ouvre avec le message prérempli. Vous choisissez le destinataire.';
	}
</script>

<Seo
	title="Contact"
	description="Une question sur un guide, une demande d’audit ou un projet de test d’intrusion : décrivez votre situation. Aucun mot de passe ni code de connexion ne doit être transmis."
/>

<section class="page-head">
	<div class="container">
		<Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Contact' }]} />
		<h1>Parlons du <span class="serif" style="color:var(--accent);">périmètre.</span></h1>
		<p class="lede">
			Décrivez votre situation, votre objectif et vos contraintes. Le périmètre, le prix et les
			livrables sont précisés avant tout engagement.
		</p>
	</div>
</section>

<section class="section">
	<div class="container split">
		<div>
			<h2>Préparer un échange utile.</h2>
			<ol style="margin:1rem 0 0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.7rem;color:var(--fg-muted);font-size:0.9rem;">
				<li>Votre profil et votre rôle sur les systèmes concernés : propriétaire, dirigeant ou administrateur habilité.</li>
				<li>Le périmètre envisagé : site, API, réseau ou revue des configurations, sans identifiant secret.</li>
				<li>Votre objectif, les contraintes d’exploitation et les dates souhaitées.</li>
			</ol>

			<div class="panel" style="margin-top:1.6rem;">
				<h2>Coordonnées</h2>
				<p>
					E-mail : <a href="mailto:{site.email}" style="color:var(--accent);">{site.email}</a>
				</p>
				<p style="margin-top:0.4rem;">Réponse sous deux jours ouvrés.</p>
			</div>

			<div class="panel" style="margin-top:1rem;border-left:3px solid var(--danger);">
				<h2 style="color:var(--danger);">Ne transmettez jamais</h2>
				<p>
					Aucun mot de passe, code de connexion, clé privée, phrase de récupération ou fichier client
					par ce formulaire. Les accès nécessaires et les moyens d’échange sont définis après cadrage
					de la mission.
				</p>
			</div>
		</div>

		<form class="form" onsubmit={sendEmail}>
			<h2 style="font-size:1.2rem;">Parlez-nous de votre situation.</h2>

			<div class="field">
				<label for="name">Votre nom</label>
				<input id="name" name="name" autocomplete="name" maxlength="120" required bind:value={name} />
			</div>

			<div class="field">
				<label for="email">Votre e-mail</label>
				<input
					id="email"
					name="email"
					type="email"
					autocomplete="email"
					maxlength="254"
					required
					bind:value={email}
				/>
			</div>

			<div class="field">
				<label for="audience">Vous nous contactez en tant que</label>
				<select id="audience" name="audience" bind:value={audience}>
					<option>Particulier</option>
					<option>Indépendant</option>
					<option>Entreprise / organisation</option>
				</select>
			</div>

			<div class="field">
				<label for="subject">Votre demande concerne</label>
				<select id="subject" name="subject" bind:value={subject}>
					{#each subjects as option (option)}
						<option>{option}</option>
					{/each}
				</select>
			</div>

			<div class="field">
				<label for="message">Quelques mots sur votre situation</label>
				<textarea
					id="message"
					name="message"
					rows="5"
					minlength="10"
					maxlength="3000"
					required
					bind:value={message}
				></textarea>
			</div>

			<div style="display:flex;flex-wrap:wrap;gap:0.7rem;">
				<button class="btn btn-primary" type="submit">Préparer mon e-mail ↗</button>
				<button class="btn btn-ghost" type="button" onclick={sendWhatsApp}>Continuer sur WhatsApp ↗</button>
			</div>

			<p class="form-status" aria-live="polite">{status}</p>

			<p class="form-note">
				Ce formulaire prépare votre message dans votre messagerie ou WhatsApp. Vous le relisez puis
				vous l’envoyez vous-même. Les informations saisies ne sont pas enregistrées par ce site.
			</p>
		</form>
	</div>
</section>
