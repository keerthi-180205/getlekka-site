import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import PilotCta from '@/components/PilotCta';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
import VoiceSection from '@/components/VoiceSection';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'voice');
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'pages.voice' });

  return (
    <PageShell>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
      <VoiceSection />
      <PilotCta />
    </PageShell>
  );
}
