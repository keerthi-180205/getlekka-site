import { useLocale, useTranslations } from 'next-intl';
import { ButtonLink } from './ui/Button';
import { pagePath } from '@/lib/paths';

/** The closing call to action: join the free pilot. */
export default function PilotCta() {
  const locale = useLocale();
  const t = useTranslations('pilotCta');

  return (
    <section className="bg-surface px-4 pb-16 pt-6 sm:px-6 md:pb-24">
      <div className="on-dark relative isolate mx-auto max-w-content overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white shadow-phone sm:px-12 md:py-20">
        <div aria-hidden="true" className="ledger-grid-light absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand-green/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-16 -z-10 h-72 w-72 rounded-full bg-brand-amber/30 blur-3xl"
        />
        <h2 className="mx-auto max-w-3xl font-display text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {t('heading')}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-primary-fixed/85">{t('sub')}</p>
        <div className="mt-9 flex justify-center">
          <ButtonLink
            href={pagePath(locale, 'pilot')}
            variant="amber"
            size="lg"
            arrow
            className="w-full sm:w-auto"
          >
            {t('button')}
          </ButtonLink>
        </div>
        <p className="mt-5 text-sm font-medium text-primary-fixed/80">{t('note')}</p>
      </div>
    </section>
  );
}
