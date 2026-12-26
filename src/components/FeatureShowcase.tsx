import { useTranslations } from 'next-intl';
import { Check, WifiOff } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import PhoneFrame from './phone/PhoneFrame';
import type { ScreenName } from './phone/AppScreens';

/** Feature id (key in the `features.items` messages) → the app screen that shows it. */
const FEATURES: { id: 'credit' | 'bills' | 'stock' | 'suppliers' | 'summary'; screen: ScreenName }[] = [
  { id: 'credit', screen: 'customer' },
  { id: 'bills', screen: 'bill' },
  { id: 'stock', screen: 'stock' },
  { id: 'suppliers', screen: 'suppliers' },
  { id: 'summary', screen: 'summary' },
];

/** The five parts of the app, each as a text block beside a phone, alternating left and right. */
export default function FeatureShowcase({ id }: { id?: string }) {
  const t = useTranslations('features');

  return (
    <section id={id} className="section-y relative bg-gradient-to-b from-surface to-sage/60">
      <div className="container-x">
        <SectionHeading eyebrow={t('tag')} title={t('heading')} description={t('intro')} />

        <div className="mx-auto mt-10 flex max-w-2xl items-center gap-4 rounded-3xl bg-primary p-5 text-white shadow-lift">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-amber text-primary">
            <WifiOff className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-lg font-extrabold">{t('offline.title')}</p>
            <p className="text-primary-fixed/85">{t('offline.desc')}</p>
          </div>
        </div>

        <div className="mt-16 space-y-20 md:space-y-28">
          {FEATURES.map(({ id: key, screen }, i) => {
            const bullets = t.raw(`items.${key}.bullets`) as string[];
            return (
              <article key={key} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <span className="eyebrow text-brand-green">{t(`items.${key}.title`)}</span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight text-primary sm:text-4xl">
                    {t(`items.${key}.headline`)}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-on-surface-variant">
                    {t(`items.${key}.desc`)}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-container text-brand-green">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="font-medium">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`relative flex justify-center ${i % 2 ? 'lg:order-1' : ''}`}>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 inset-y-10 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-green/20 to-brand-amber/25 blur-3xl"
                  />
                  <PhoneFrame
                    screen={screen}
                    alt={`${t(`items.${key}.title`)} screen of the GetLekka app (illustration)`}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
