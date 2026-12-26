import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageShell from '@/components/PageShell';
import HeroSection from '@/components/HeroSection';
import ProblemSection from '@/components/ProblemSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import FeatureShowcase from '@/components/FeatureShowcase';
import VoiceSection from '@/components/VoiceSection';
import TrustSection from '@/components/TrustSection';
import ShopsGrid from '@/components/ShopsGrid';
import FAQSection from '@/components/FAQSection';
import PilotCta from '@/components/PilotCta';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, organizationJsonLd, softwareJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '');
}

/** Home: promise, problem, how it works, the five features, voice (in testing), trust, shop types, pilot call to action, FAQ. */
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const common = await getTranslations({ locale, namespace: 'common' });
  const meta = await getTranslations({ locale, namespace: 'meta' });

  return (
    <PageShell stickyCta>
      <JsonLd data={[organizationJsonLd(common('email')), softwareJsonLd(meta('home.description'))]} />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <FeatureShowcase />
      <VoiceSection />
      <TrustSection />
      <ShopsGrid />
      <PilotCta />
      <FAQSection limit={6} />
    </PageShell>
  );
}
