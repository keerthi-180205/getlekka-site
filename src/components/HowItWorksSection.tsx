import { useTranslations } from 'next-intl';
import SectionHeading from './ui/SectionHeading';

/** Three numbered steps: add, record, check and share. */
export default function HowItWorksSection() {
  const t = useTranslations('how');
  const steps = t.raw('steps') as { title: string; desc: string }[];

  return (
    <section id="how" className="section-y relative bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent"
      />
      <div className="container-x">
        <SectionHeading eyebrow={t('tag')} title={t('heading')} />
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-3xl bg-surface p-7 pt-10 ring-1 ring-primary/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="absolute -top-5 left-7 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-display text-lg font-extrabold text-white shadow-btn">
                {i + 1}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-primary">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-on-surface-variant">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
