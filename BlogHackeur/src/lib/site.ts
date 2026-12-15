import { PUBLIC_CONTACT_EMAIL, PUBLIC_SITE_URL } from '$app/env/public';

export const site = {
	name: 'BlogHackeur',
	tagline: 'Cybersécurité, en clair.',
	description:
		'Guides indépendants sur la cybersécurité en France : comptes piratés, téléphones espionnés, arnaques aux faux hackers, audits et tests d’intrusion autorisés.',
	url: PUBLIC_SITE_URL,
	locale: 'fr_FR',
	lang: 'fr',
	email: PUBLIC_CONTACT_EMAIL,
	author: 'La rédaction',
	themeColor: '#0b141b'
} as const;

export const nav = [
	{ label: 'Guides', href: '/blog/' },
	{ label: 'Audits & pentests', href: '/services/' },
	{ label: 'Méthode', href: '/methode/' },
	{ label: 'À propos', href: '/a-propos/' }
] as const;

export const footerNav = [
	{
		title: 'Le blog',
		links: [
			{ label: 'Tous les guides', href: '/blog/' },
			{ label: 'Comptes piratés', href: '/blog/?theme=comptes' },
			{ label: 'Téléphones & espionnage', href: '/blog/?theme=mobile' },
			{ label: 'Arnaques & faux hackers', href: '/blog/?theme=arnaques' }
		]
	},
	{
		title: 'Prestations',
		links: [
			{ label: 'Audits & pentests', href: '/services/' },
			{ label: 'Notre méthode', href: '/methode/' },
			{ label: 'À propos', href: '/a-propos/' },
			{ label: 'Contact', href: '/contact/' }
		]
	},
	{
		title: 'Informations',
		links: [
			{ label: 'Mentions légales', href: '/mentions-legales/' },
			{ label: 'Confidentialité', href: '/confidentialite/' },
			{ label: 'Charte éditoriale', href: '/a-propos/#charte' },
			{ label: 'Plan du site', href: '/sitemap.xml' }
		]
	}
] as const;
