<script lang="ts">
	import { site } from '#lib/site.ts';

	interface Props {
		title?: string;
		description?: string;
		ctaLabel?: string;
		ctaHref?: string;
	}

	let {
		title = 'Un doute sur votre sécurité ?',
		description = 'Décrivez votre situation : nous vous indiquons ce qui peut être vérifié, dans quel cadre, et ce qui relève d’une procédure officielle.',
		ctaLabel = 'Nous écrire',
		ctaHref = '/contact/'
	}: Props = $props();
</script>

<section class="section" aria-labelledby="cta-title">
	<div class="container">
		<div class="cta-band">
			<div>
				<span class="eyebrow">La prochaine étape</span>
				<h2 id="cta-title">{title}</h2>
				<p>{description}</p>
			</div>
			<a class="btn btn-primary" href={ctaHref}>{ctaLabel} <span aria-hidden="true">↗</span></a>
		</div>
	</div>
</section>

<p class="container" style="font-size:0.72rem;color:var(--fg-dim);margin-top:-2rem;">
	{site.name} ne propose ni récupération de comptes, ni surveillance, ni récupération de fonds.
</p>
