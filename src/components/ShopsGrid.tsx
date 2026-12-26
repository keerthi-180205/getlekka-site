import { useTranslations } from 'next-intl';
import { Pill, Scissors, ShoppingBasket, Smartphone, Sparkles } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const ICONS = [ShoppingBasket, Pill, Scissors, Sparkles, Smartphone];

/** The kinds of shop GetLekka is made for. Descriptions use only features the app really has. */
export default function ShopsGrid() {
  const t = useTranslations('shops');
  const items = t.raw('items') as { name: string; desc: string }[];

  return (
    <section className="section-y relative bg-surface">
      <div className="container-x">
        <SectionHeading eyebrow={t('tag')} title={t('heading')} description={t('intro')} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={s.name}
                className="rounded-3xl bg-white p-7 shadow-resting ring-1 ring-primary/10 transition-all hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-container text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold text-primary">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-on-surface-variant">{s.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
