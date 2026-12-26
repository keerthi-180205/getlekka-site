import { useTranslations } from 'next-intl';
import { Send, ShieldCheck, Smartphone, Trash2 } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const ICONS = [ShieldCheck, Smartphone, Send, Trash2];

/** What GetLekka does and does not do with your records and your money. */
export default function TrustSection() {
  const t = useTranslations('trust');
  const points = t.raw('points') as { title: string; desc: string }[];

  return (
    <section className="section-y relative bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t('tag')} title={t('heading')} />
        <ul className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
          {points.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={p.title}
                className="flex items-start gap-4 rounded-3xl bg-surface p-6 ring-1 ring-primary/10 transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-brand-amber">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-primary">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-on-surface-variant">{p.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
