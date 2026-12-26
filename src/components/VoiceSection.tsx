import { useTranslations } from 'next-intl';
import { Mic, ShieldCheck } from 'lucide-react';
import PhoneFrame from './phone/PhoneFrame';
import SectionHeading from './ui/SectionHeading';

/** Kannada voice entry. Always labelled "in testing", never with an accuracy figure. */
export default function VoiceSection() {
  const t = useTranslations('voice');
  const steps = t.raw('steps') as { title: string; desc: string }[];

  return (
    <section className="on-dark section-y relative isolate overflow-hidden bg-primary text-white">
      <div aria-hidden="true" className="ledger-grid-light absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-brand-green/40 blur-3xl"
      />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={t('tag')}
            title={t('heading')}
            description={t('intro')}
            align="left"
            tone="light"
          />
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-amber font-display font-extrabold text-primary">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold">{s.title}</p>
                  <p className="text-primary-fixed/85">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-amber px-4 py-2 font-bold text-primary">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            {t('promise')}
          </p>
          <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-primary-fixed/80">
            <Mic className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {t('note')}
          </p>
        </div>
        <div className="flex justify-center gap-6">
          <PhoneFrame
            screen="listening"
            alt="Voice entry screen while the phone is listening (illustration)"
            className="hidden sm:block"
          />
          <PhoneFrame
            screen="confirm"
            alt="The check-before-saving card showing customer, amount and type (illustration)"
          />
        </div>
      </div>
    </section>
  );
}
