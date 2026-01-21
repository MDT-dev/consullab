import type { Metadata, Viewport } from "next";
import { getTranslations } from "next-intl/server";

interface GenerateMetadataProps {
	title?: string;
	description?: string;
	path: string;
	locale: string;
	imageUrl?: string;
	keywords?: string[];
	publishedTime?: string;
	modifiedTime?: string;
	author?: {
		name: string;
		url?: string;
	};
	noindex?: boolean;
	alternateLocales?: string[];
}

interface SocialMedia {
	twitter?: string;
	facebook?: string;
	instagram?: string;
	linkedin?: string;
}

const SITE_CONFIG = {
	name: "Consullab",
	domain: "consullab.co.ao",
	defaultLocale: "pt",
	social: {
		twitter: "@consullab",
		facebook: "consullab",
		instagram: "consullab",
		linkedin: "company/consullab",
	} as SocialMedia,
};

const MAXKEYWORDS = 15;

export async function GenerateMetadata({
	title,
	description,
	path,
	locale,
	imageUrl = "/og-image.jpg",
	keywords = [],
	publishedTime,
	modifiedTime,
	author,
	noindex = false,
	alternateLocales = ["pt", "en"],
}: GenerateMetadataProps): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "Metadata" });

	const defaultTitle = t("defaultTitle");
	const defaultDescription = t("defaultDescription");

	const defaultKeywords = t("defaultKeywords")
		.split(",")
		.map((k) => k.trim());

	const seoTitle = title ? `${title} | ${SITE_CONFIG.name}` : defaultTitle;
	const seoDescription = description || defaultDescription;
	const seoKeywords = [...new Set([...defaultKeywords, ...keywords])];
	const pageKeywords = seoKeywords.slice(0, MAXKEYWORDS);
	const canonicalUrl = `https://${SITE_CONFIG.domain}/${SITE_CONFIG.defaultLocale}${path}`;

	const ogImage = {
		url: imageUrl.startsWith("http")
			? imageUrl
			: `https://${SITE_CONFIG.domain}${imageUrl}`,
		width: 1200,
		height: 630,
		alt: t("ogImageAlt"),
		type: "image/jpeg",
	};

	// Generate alternate language versions
	const languages: Record<string, string> = {};
	for (const loc of alternateLocales) {
		languages[loc] = `https://${SITE_CONFIG.domain}/${loc}${path}`;
	}

	return {
		title: seoTitle,
		description: seoDescription,
		keywords: pageKeywords,

		// Basic Metadata
		applicationName: SITE_CONFIG.name,
		referrer: "origin-when-cross-origin",
		authors: [{ name: author?.name || SITE_CONFIG.name, url: author?.url }],
		generator: "Next.js",
		creator: SITE_CONFIG.name,
		publisher: SITE_CONFIG.name,
		formatDetection: {
			email: true,
			address: true,
			telephone: true,
			date: true,
			url: true,
		},

		// OpenGraph
		openGraph: {
			title: seoTitle,
			description: seoDescription,
			url: canonicalUrl,
			siteName: SITE_CONFIG.name,
			locale: locale,
			type: "website",
			images: [ogImage],
			...(publishedTime && { publishedTime }),
			...(modifiedTime && { modifiedTime }),
		},

		// Twitter
		twitter: {
			card: "summary_large_image",
			title: seoTitle,
			description: seoDescription,
			site: SITE_CONFIG.social.twitter,
			creator: SITE_CONFIG.social.twitter,
			images: [ogImage],
		},

		// Alternate and Canonical URLs
		alternates: {
			canonical: canonicalUrl,
			languages,
		},

		// Robots
		robots: {
			index: !noindex,
			follow: !noindex,
			googleBot: {
				index: !noindex,
				follow: !noindex,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},

		// Icons
		icons: {
			icon: [
				{ url: "/favicon.ico" },
				{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
				{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
				{
					url: "/android-chrome-192x192.png",
					sizes: "192x192",
					type: "image/png",
				},
				{
					url: "/android-chrome-512x512.png",
					sizes: "512x512",
					type: "image/png",
				},
			],
			apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
		},

		// Verification
		verification: {
			google: "hV9N6hTM9Ojcl6MBSzjhClra1NJ1Mf4nNKr2DBanmfo",
			other: {
				"msvalidate.01": "your-bing-verification",
				"yandex-verification": "your-yandex-verification",
				me: "your-me-verification",
			},
		},
	};
}

export function generateViewport(): Viewport {
	return {
		width: "device-width",
		initialScale: 1,
		minimumScale: 1,
		maximumScale: 5,
		userScalable: true,
		themeColor: "#ffffff",
		// colorScheme: "light dark",
		viewportFit: "cover",
	};
}
