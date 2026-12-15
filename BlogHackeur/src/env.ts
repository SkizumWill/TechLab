import { defineEnvVars } from '@sveltejs/kit/env';

/**
 * Public build-time settings. Override them in the Cloudflare Pages build
 * environment (for example PUBLIC_SITE_URL=https://mon-domaine.fr).
 */
export const variables = defineEnvVars({
	PUBLIC_SITE_URL: {
		public: true,
		static: true,
		description: 'Origine publique du site, sans slash final.',
		schema: (value) => (value || 'https://bloghackeur.pages.dev').replace(/\/+$/, '')
	},
	PUBLIC_CONTACT_EMAIL: {
		public: true,
		static: true,
		description: 'Adresse e-mail affichée sur le site.',
		schema: (value) => value || 'contact@bloghackeur.fr'
	}
});
