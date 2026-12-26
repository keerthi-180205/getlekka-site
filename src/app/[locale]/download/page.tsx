import type { Metadata } from 'next';
import { Smartphone } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, softwareJsonLd } from '@/lib/seo';
import { pagePath } from '@/lib/paths';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'download');
}

/** Download: honest "coming soon". Swap the status for a Play Store badge only once the listing exists. */
export default async function DownloadPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const h = await getTranslations({ locale, namespace: 'pages.download' });
  const t = await getTranslations({ locale, namespace: 'downloadPage' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const facts = t.raw('facts') as string[];

  return (
    <PageShell>
      <JsonLd data={softwareJsonLd(meta('download.description'))} />
      <PageHeader eyebrow={h('eyebrow')} title={h('title')} description={h('description')} />
      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 shadow-lift ring-1 ring-primary/10 sm:p-12">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-brand-amber">
              <Smartphone className="h-8 w-8" aria-hidden="true" />
            </span>
            <p className="eyebrow mt-6 inline-block rounded-full bg-tertiary-fixed px-3.5 py-1.5 text-tertiary">
              {t('status')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-primary">
              {t('heading')}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-on-surface-variant">{t('body')}</p>
            <ul className="mt-6 space-y-2 border-t border-line pt-6">
              {facts.map((f) => (
                <li key={f} className="flex items-start gap-3 font-medium">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-green" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href={pagePath(locale, 'pilot')} size="lg" arrow className="w-full sm:w-auto">
                {t('cta')}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
