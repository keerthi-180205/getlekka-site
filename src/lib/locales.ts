/**
 * The languages the site is published in.
 *
 * Kannada ('kn') is switched OFF for now because its text was written for the old product story.
 * It comes back (add 'kn' here) only after every string has been re-translated and reviewed by a
 * native speaker. Everything else (routes, sitemap, hreflang tags, language switch, sitemap) reads this list,
 * so turning it on is a one-word change.
 */
export const ENABLED_LOCALES = ['en'] as const;

/** A language code the site is currently published in. */
export type SiteLocale = (typeof ENABLED_LOCALES)[number];

/** True when `value` is a language the site is published in. */
export function isEnabledLocale(value: string): value is SiteLocale {
  return (ENABLED_LOCALES as readonly string[]).includes(value);
}

/** Language tags used in `hreflang` and `lang`: en → en-IN, kn → kn-IN. */
export const HREFLANG: Record<string, string> = { en: 'en-IN', kn: 'kn-IN' };
