import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ENABLED_LOCALES, HREFLANG } from './locales';
import { pagePath } from './paths';

/** Public address of the site. Change here when the real domain is bought (it drives canonicals and the sitemap). */
export const SITE_URL = 'https://getlekka.com';

/** Languages the site is published in (see `locales.ts`). */
export const LOCALES = ENABLED_LOCALES;

/** Every public page. '' is the home page. These are the URL folder names. */
export const PAGES = [
  '',
  'features',
  'how-it-works',
  'voice',
  'for-shops',
  'pricing',
  'download',
  'about',
  'pilot',
  'contact',
  'help',
  'privacy',
  'terms',
] as const;

/** Page address → key of its entry in the `meta` messages (hyphens are not allowed in message keys). */
const META_KEY: Record<string, string> = {
  '': 'home',
  'how-it-works': 'howItWorks',
  'for-shops': 'forShops',
};

/** Share image shown when a link is posted on WhatsApp, Facebook, LinkedIn, X. */
export const OG_IMAGE = {
  url: '/og/og-default.png',
  width: 1200,
  height: 630,
  alt: 'GetLekka: an Android app for small shops',
};

export const pathFor = pagePath;

/** The `hreflang` map for one page: each published language plus `x-default`. */
export function languageAlternates(page: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of ENABLED_LOCALES) {
    map[HREFLANG[locale]] = `${SITE_URL}${pathFor(locale, page)}`;
  }
  map['x-default'] = `${SITE_URL}${pathFor('en', page)}`;
  return map;
}

/** Title, description, canonical, language alternates, Open Graph and Twitter tags for one page. */
export async function buildMetadata(locale: string, page: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const key = META_KEY[page] ?? page;
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: pathFor(locale, page), languages: languageAlternates(page) },
    openGraph: {
      title,
      description,
      url: pathFor(locale, page),
      siteName: 'GetLekka',
      locale: locale === 'kn' ? 'kn_IN' : 'en_IN',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

/** Structured data about the organisation (name, site, logo, contact). No claims beyond those facts. */
export function organizationJsonLd(email: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'GetLekka',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    email,
  };
}

/**
 * Structured data describing the app. Deliberately minimal: no price, no rating, no review count,
 * no download link, because none of those exist yet (see docs/claims-register.md).
 */
export function softwareJsonLd(description: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'GetLekka',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android',
    description,
  };
}

/** Structured data for a list of questions and answers (the Help page). */
export function faqJsonLd(items: { q: string; a: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
