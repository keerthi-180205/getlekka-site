import { useTranslations } from 'next-intl';
import { BookX, Boxes, ReceiptText, StickyNote } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const ICONS = [BookX, ReceiptText, Boxes, StickyNote];
const TILES = [
  'bg-error-container text-error',
  'bg-tertiary-fixed text-tertiary-container',
  'bg-secondary-container text-secondary',
  'bg-surface-container-high text-primary',
];

/** The problem, as four ruled "khata" pages: what a shop keeps track of today, and where. */
export default function ProblemSection() {
  const t = useTranslations('problem');
  const cards = t.raw('cards') as { title: string; desc: string }[];

  return (
    <section className="section-y relative overflow-hidden bg-surface">
      <div className="container-x">
        <SectionHeading eyebrow={t('tag')} title={t('heading')} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={c.title}
                className="paper rounded-3xl border border-line p-7 pl-[3.4rem] shadow-resting transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${TILES[i]}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold text-primary">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-on-surface-variant">{c.desc}</p>
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-12 max-w-2xl text-center font-display text-xl font-bold leading-snug text-primary sm:text-2xl">
          {t('closing')}
        </p>
      </div>
    </section>
  );
}
