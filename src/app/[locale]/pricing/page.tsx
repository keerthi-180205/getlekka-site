import type { Metadata } from 'next';
import { Check, Gift } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';
import { pagePath } from '@/lib/paths';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'pricing');
}

/** Pricing: only "free during the pilot". No plan names or prices exist until the owner decides them. */
export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const h = await getTranslations({ locale, namespace: 'pages.pricing' });
  const t = await getTranslations({ locale, namespace: 'pricingPage' });
  const points = t.raw('points') as string[];

  return (
    <PageShell>
      <PageHeader eyebrow={h('eyebrow')} title={h('title')} description={h('description')} />
      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 text-center shadow-lift ring-1 ring-primary/10 sm:p-12">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-brand-amber px-5 py-2.5 font-bold text-primary shadow-btn">
              <Gift className="h-5 w-5" aria-hidden="true" />
              {t('banner')}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-on-surface-variant">{t('body')}</p>
            <ul className="mx-auto mt-8 max-w-md space-y-3 text-left">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-container text-brand-green">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={pagePath(locale, 'pilot')} size="lg" arrow>
                {t('cta')}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
