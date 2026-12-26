import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ShieldCheck } from 'lucide-react';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import PilotCta from '@/components/PilotCta';
import { buildMetadata } from '@/lib/seo';
import { pagePath } from '@/lib/paths';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'about');
}

/** About: mission and principles only. No founder story, names or numbers until the owner supplies them. */
export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const h = await getTranslations({ locale, namespace: 'pages.about' });
  const t = await getTranslations({ locale, namespace: 'aboutPage' });
  const body = t.raw('body') as string[];
  const principles = t.raw('principles') as string[];

  return (
    <PageShell>
      <PageHeader eyebrow={h('eyebrow')} title={t('mission')} />
      <section className="section-y bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
            {body.map((p, i) => (
              <p key={p} className={i === 0 ? 'text-xl font-medium text-primary' : 'text-on-surface-variant'}>
                {p}
              </p>
            ))}
            <p>
              <a
                href={pagePath(locale, 'contact')}
                className="font-semibold text-brand-green underline underline-offset-4 hover:text-primary"
              >
                {t('contactLink')}
              </a>
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="on-dark rounded-3xl bg-primary p-8 text-white shadow-lift">
              <ShieldCheck className="h-9 w-9 text-brand-amber" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-extrabold">{t('principlesHeading')}</h2>
              <ul className="mt-5 space-y-3">
                {principles.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-primary-fixed/90">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-amber" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <PilotCta />
    </PageShell>
  );
}
