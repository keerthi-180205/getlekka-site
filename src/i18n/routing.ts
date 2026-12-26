import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';
import { ENABLED_LOCALES } from '@/lib/locales';

export const routing = defineRouting({
  locales: [...ENABLED_LOCALES],
  defaultLocale: 'en',
  localePrefix: {
    mode: 'as-needed',
  },
});

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
