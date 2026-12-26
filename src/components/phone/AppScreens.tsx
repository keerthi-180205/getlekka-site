import type { ReactNode } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Ellipsis,
  House,
  Mic,
  Package,
  ReceiptIndianRupee,
  Share2,
  Users,
} from 'lucide-react';

/**
 * Illustrated versions of the app's screens, drawn with the same colours and layout as the real app.
 *
 * They exist so the website can show the product before real screenshots are dropped into
 * `public/app-screens/`. `PhoneFrame` automatically prefers a real screenshot when one exists.
 * All names and amounts are fictional. Each screen is 244px wide and decorative (the frame
 * supplies the accessible description), so everything inside is hidden from screen readers.
 */
export type ScreenName =
  'home' | 'customer' | 'bill' | 'stock' | 'suppliers' | 'summary' | 'listening' | 'confirm';

const TABS = [
  { label: 'Home', Icon: House },
  { label: 'Customers', Icon: Users },
  { label: 'Bills', Icon: ReceiptIndianRupee },
  { label: 'Stock', Icon: Package },
  { label: 'More', Icon: Ellipsis },
];

/** Shared page: a title bar, scrolling content and the five bottom tabs with one highlighted. */
function Page({ title, active, children }: { title: string; active: number; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-background text-[10px] leading-snug text-ink">
      <div className="px-3.5 pb-1 pt-8 text-[13px] font-bold">{title}</div>
      <div className="flex-1 space-y-2 overflow-hidden px-3.5 pb-2">{children}</div>
      <div className="flex h-12 items-center border-t border-line bg-white">
        {TABS.map(({ label, Icon }, i) => (
          <div
            key={label}
            className={`flex flex-1 flex-col items-center gap-0.5 text-[8px] font-semibold ${i === active ? 'text-primary' : 'text-muted'}`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-white p-2.5 ${className}`}>{children}</div>;
}

function Row({
  title,
  sub,
  right,
  tone,
}: {
  title: string;
  sub?: string;
  right: string;
  tone?: 'owed' | 'recv';
}) {
  return (
    <Card className="flex items-center gap-2">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary-container text-[9px] font-bold text-primary">
        {title
          .split(' ')
          .map((w) => w[0])
          .slice(0, 2)
          .join('')}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] font-semibold">{title}</div>
        {sub && <div className="text-[9px] text-muted">{sub}</div>}
      </div>
      <div
        className={`text-[11px] font-bold ${tone === 'owed' ? 'text-danger' : tone === 'recv' ? 'text-success' : ''}`}
      >
        {right}
      </div>
    </Card>
  );
}

const Btn = ({ children, solid = false }: { children: ReactNode; solid?: boolean }) => (
  <div
    className={`flex h-8 flex-1 items-center justify-center gap-1 rounded-lg text-[10px] font-semibold ${solid ? 'bg-primary text-white' : 'border border-primary text-primary'}`}
  >
    {children}
  </div>
);

const SCREENS: Record<ScreenName, () => ReactNode> = {
  home: () => (
    <Page title="Raju Kirana Store" active={0}>
      <div className="rounded-2xl bg-primary p-3 text-white">
        <div className="text-[9px] text-primary-fixed">To receive from 5 customers</div>
        <div className="text-[22px] font-bold">₹3,200</div>
      </div>
      <Card className="flex justify-between">
        <div>
          <div className="text-[8px] text-muted">Today&apos;s sales</div>
          <div className="text-[12px] font-bold">₹880</div>
        </div>
        <div className="text-right">
          <div className="text-[8px] text-muted">Bills today</div>
          <div className="text-[12px] font-bold">2</div>
        </div>
      </Card>
      <div className="grid grid-cols-2 gap-2">
        {['Give credit', 'Receive payment', 'New bill', 'Add stock'].map((x) => (
          <Card key={x} className="text-[10px] font-semibold">
            <div className="mb-1.5 h-6 w-6 rounded-lg bg-surface-container" />
            {x}
          </Card>
        ))}
      </div>
      <Card className="flex items-center gap-2">
        <div className="h-6 w-6 rounded-lg bg-brand-amber/30" />
        <div>
          <div className="text-[10px] font-semibold">2 items running low</div>
          <div className="text-[8px] text-muted">Tap to see what to reorder</div>
        </div>
      </Card>
    </Page>
  ),
  customer: () => (
    <Page title="Suresh Kumar" active={1}>
      <Card className="text-center">
        <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-secondary-container text-[11px] font-bold text-primary">
          SK
        </div>
        <div className="text-[9px] text-muted">Owes you</div>
        <div className="text-[24px] font-bold text-danger">₹1,100</div>
      </Card>
      <div className="flex gap-2">
        <Btn>
          <ArrowUpRight className="h-3 w-3" />
          Give credit
        </Btn>
        <Btn solid>
          <ArrowDownLeft className="h-3 w-3" />
          Receive
        </Btn>
      </div>
      <div className="pt-1 text-[11px] font-bold">History</div>
      <Row title="Credit given" sub="Bill B-1042 · Today" right="₹650" tone="owed" />
      <Row title="Credit given" sub="Groceries · 22 Dec" right="₹450" tone="owed" />
      <div className="text-right text-[9px] font-semibold text-accent">Undo latest entry</div>
    </Page>
  ),
  bill: () => (
    <Page title="Bill B-1042" active={2}>
      <div className="rounded-xl border border-dashed border-outline-variant bg-white p-3">
        <div className="text-center text-[11px] font-bold">Raju Kirana Store</div>
        <div className="mb-2 text-center text-[8px] text-muted">Suresh Kumar · Today</div>
        {[
          ['Rice, 5 kg', '₹310'],
          ['Cooking oil, 2 litre', '₹300'],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between py-1 text-[10px]">
            <span>{a}</span>
            <span>{b}</span>
          </div>
        ))}
        <div className="mt-1 flex justify-between border-t-2 border-ink pt-1.5 text-[12px] font-bold">
          <span>Total</span>
          <span>₹650</span>
        </div>
        <div className="mt-2 text-center">
          <span className="rounded-full bg-error-container px-2 py-0.5 text-[8px] font-semibold text-on-error-container">
            On credit
          </span>
        </div>
      </div>
      <Btn solid>
        <Share2 className="h-3 w-3" />
        Share on WhatsApp
      </Btn>
    </Page>
  ),
  stock: () => (
    <Page title="Stock" active={3}>
      <Row title="Rice" sub="₹62 per kg" right="48 kg" />
      <Row title="Sugar" sub="₹44 per kg" right="12 kg" />
      <Row title="Toor dal" sub="₹140 per kg · Low" right="8 kg" />
      <Row title="Cooking oil" sub="₹150 per litre" right="22 litre" />
      <Row title="Tea powder" sub="₹120 per pack · Low" right="5 pack" />
      <Row title="Biscuits" sub="₹10 per packet" right="60" />
    </Page>
  ),
  suppliers: () => (
    <Page title="Suppliers" active={4}>
      <div className="rounded-2xl bg-primary-container p-3 text-white">
        <div className="text-[9px] text-primary-fixed">You owe suppliers</div>
        <div className="text-[22px] font-bold">₹16,700</div>
      </div>
      <Row title="Sri Ganesh Traders" sub="Rice, dal, sugar" right="₹12,500" tone="owed" />
      <Row title="Mysore Oil Depot" sub="Cooking oil" right="₹4,200" tone="owed" />
      <Row title="Anand Distributors" sub="Settled" right="₹0" />
    </Page>
  ),
  summary: () => (
    <Page title="Day summary" active={4}>
      <div className="text-[9px] text-muted">Today</div>
      {[
        ['Total sales', '₹880', ''],
        ['Given on credit', '₹650', 'text-danger'],
        ['Money received', '₹0', 'text-success'],
        ['Pending from customers', '₹3,200', ''],
      ].map(([a, b, c]) => (
        <Card key={a} className="flex items-center justify-between">
          <span className="text-muted">{a}</span>
          <span className={`text-[12px] font-bold ${c}`}>{b}</span>
        </Card>
      ))}
      <div className="rounded-lg bg-tertiary-fixed p-2 text-[9px] text-tertiary">
        Reminder at 9 PM to check your summary: on
      </div>
    </Page>
  ),
  listening: () => (
    <div className="flex h-full flex-col items-center bg-background px-4 pt-12 text-center text-ink">
      <div className="text-[13px] font-bold">Voice entry</div>
      <div className="mt-16 flex h-28 w-28 items-center justify-center rounded-full bg-primary/10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
            <Mic className="h-6 w-6" />
          </div>
        </div>
      </div>
      <div className="mt-6 text-[14px] font-bold">Listening… speak now</div>
      <div className="mt-1 text-[10px] text-muted">Tap the microphone when you finish</div>
    </div>
  ),
  confirm: () => (
    <div className="flex h-full flex-col bg-background px-3.5 pt-8 text-[10px] text-ink">
      <div className="mb-3 text-[13px] font-bold">Voice entry</div>
      <div className="mb-2 rounded-lg bg-surface-container p-2 text-[10px] text-muted">
        I heard: “ಸುರೇಶ್ ಗೆ 650 ರೂಪಾಯಿ ಸಾಲ ಕೊಟ್ಟೆ”
      </div>
      <Card>
        <div className="mb-2 text-[12px] font-bold">Check before saving</div>
        {[
          ['Customer', 'Suresh Kumar'],
          ['Amount', '₹650'],
          ['Type', 'Credit given'],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between border-b border-line py-1.5 last:border-0">
            <span className="text-muted">{a}</span>
            <span className="font-semibold">{b}</span>
          </div>
        ))}
        <div className="mt-2 text-[9px] text-muted">
          Voice can make mistakes. Check the customer, the amount and credit or payment.
        </div>
      </Card>
      <div className="mt-3 flex gap-2">
        <Btn>Speak again</Btn>
        <Btn solid>Save</Btn>
      </div>
    </div>
  ),
};

/** Renders one illustrated screen. */
export default function AppScreen({ name }: { name: ScreenName }) {
  return (
    <div aria-hidden="true" className="h-full w-full">
      {SCREENS[name]()}
    </div>
  );
}
