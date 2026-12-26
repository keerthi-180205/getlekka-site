import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import FAQSection from '@/components/FAQSection';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, faqJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'help');
}

/** Help: every question and answer, with matching structured data for search engines. */
export default async function HelpPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const h = await getTranslations({ locale, namespace: 'pages.help' });
  const faq = await getTranslations({ locale, namespace: 'faq' });
  const items = faq.raw('items') as { q: string; a: string }[];

  return (
    <PageShell>
      <JsonLd data={faqJsonLd(items)} />
      <PageHeader eyebrow={h('eyebrow')} title={h('title')} description={h('description')} />
      <FAQSection />
    </PageShell>
  );
}
