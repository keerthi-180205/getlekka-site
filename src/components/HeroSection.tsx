import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Undo2, WifiOff } from 'lucide-react';
import { ButtonLink } from './ui/Button';
import PhoneFrame from './phone/PhoneFrame';
import { pagePath } from '@/lib/paths';

/** The first screen of the home page: the promise, two buttons, and the app on two phones. */
export default function HeroSection() {
  const locale = useLocale();
  const t = useTranslations('hero');
  const common = useTranslations('common');
  const points = t.raw('points') as string[];

  return (
    <section className="hero-bg relative isolate overflow-x-clip">
      <div aria-hidden="true" className="ledger-grid absolute inset-0 -z-10" />
      <div className="container-x pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="animate-fade-up text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-float ring-1 ring-primary/10">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-brand-amber" />
              {t('badge')}
            </span>

            <h1 className="hero-title mt-6 font-display text-balance text-[2.1rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-primary sm:text-5xl lg:text-[3.4rem]">
              {t('titleLead')}{' '}
              <span className="block">
                <span className="box-decoration-clone bg-[linear-gradient(transparent_62%,rgba(242,169,59,0.55)_62%)] px-1 -mx-1">
                  {t('titleAccent')}
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant sm:text-xl lg:mx-0">
              {t('subtitle')}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
              <ButtonLink href={pagePath(locale, 'pilot')} size="lg" arrow>
                {t('ctaPrimary')}
              </ButtonLink>
              <ButtonLink href={pagePath(locale, 'how-it-works')} variant="secondary" size="lg">
                {t('ctaSecondary')}
              </ButtonLink>
            </div>

            <ul className="mt-8 flex flex-col items-center gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2 text-left text-[0.95rem] font-semibold text-on-surface-variant"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{common('androidNote')}</p>
          </div>

          <div className="animate-fade-up [animation-delay:150ms] lg:col-span-6">
            <div className="relative mx-auto flex max-w-[520px] justify-center">
              <PhoneFrame
                screen="customer"
                alt="Customer page of the app: Suresh Kumar owes ₹1,100, with Give credit and Receive buttons and a history list (illustration)"
                className="absolute left-14 top-14 hidden -rotate-6 scale-[0.82] opacity-95 sm:block"
              />
              <PhoneFrame
                screen="home"
                alt="Home screen of the app showing the total to receive, today's sales and quick actions (illustration)"
                className="relative z-10 sm:ml-32"
              />
              <div
                aria-hidden="true"
                className="absolute -right-6 bottom-28 z-20 hidden animate-float items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-4 shadow-lift ring-1 ring-primary/5 lg:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-brand-amber">
                  <WifiOff className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-primary">{t('chipOffline')}</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute -left-2 bottom-4 z-20 hidden animate-float-slow items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-4 shadow-lift ring-1 ring-primary/5 lg:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-amber/25 text-gold">
                  <Undo2 className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-primary">{t('chipUndo')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
