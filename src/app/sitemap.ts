import type { MetadataRoute } from 'next';
import { LOCALES, PAGES, SITE_URL, languageAlternates, pathFor } from '@/lib/seo';

export const dynamic = 'force-static';

/** One entry per page per published language, each listing its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${pathFor(locale, page)}`,
      lastModified: new Date(BUILD_DATE),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(page)).filter(([tag]) => tag !== 'x-default'),
        ),
      },
    })),
  );
}

/** Date shown to search engines. Update when page content changes in a meaningful way. */
const BUILD_DATE = '2026-12-30';
