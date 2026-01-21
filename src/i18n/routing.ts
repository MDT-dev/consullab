import { defineRouting } from "next-intl/routing";
import { createSharedPathnamesNavigation } from "next-intl/navigation";

export const routing = defineRouting({
	// A list of all locales that are supported
	locales: ["en", "pt"],

	// Used when no locale matches
	defaultLocale: "pt",

	pathnames: {
		// Páginas estáticas
		"/": {
			en: "/",
			pt: "/",
		},

		"/services": {
			en: "/services",
			pt: "/servicos",
		},
		"/team": {
			en: "/team",
			pt: "/equipa",
		},
		"/about-us": {
			en: "/about-us",
			pt: "/sobre-nos",
		},
		"/blog": {
			en: "/blog",
			pt: "/blog",
		},
		"/team/careers": {
			en: "/team/careers",
			pt: "/equipa/carreiras",
		},

		// Rotas dinâmicas
		"/services/[slugService]": {
			en: "/services/[slugService]",
			pt: "/servicos/[slugService]",
		},
		"/blog/[slug]": {
			en: "/blog/[slug]",
			pt: "/blog/[slug]",
		},
		"/team/[memberSlug]": {
			en: "/team/[memberSlug]",
			pt: "/equipa/[memberSlug]",
		},
		"/team/careers/[slug]": {
			en: "/team/careers/[slug]",
			pt: "/equipa/carreiras/[slug]",
		},
		"/contact": {
			en: "/contact",
			pt: "/contacto",
		},
		"/privacy-policy": {
			en: "/privacy-policy",
			pt: "/politicas-de-privacidade",
		},
		"/terms-and-conditions": {
			en: "/terms-and-conditions",
			pt: "/termos-e-condicoes",
		},
	} as const,
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter } =
	createSharedPathnamesNavigation(routing);
