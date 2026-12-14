import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  LayoutGrid,
  PieChart,
  Plug,
  RefreshCw,
  Share2,
  Scale,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import {
  DashboardScreen,
  DocsScreen,
  MatchScreen,
  AccountsScreen,
  RecordsScreen,
  ReportsScreen,
} from '../components/product/ModuleScreens';
import HeroDashboard, { HeroDashboardMobile } from '../components/product/HeroDashboard';
import AIPanel from '../components/product/AIPanel';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const clientLogos = [
  'A2',
  'Aliment',
  'Baboo Ocean',
  'Breathe Collections',
  'Cactus',
  'COCO Kitchen',
  'Cozy Corner',
  'Crave',
  'Crust',
  'Dream Cabana',
  'Smoke Kitchen',
  'Hakuna Matata',
  'HASHI Japanese',
  'Heimat Hugs',
  'K Plus Food',
  'Kabala Sunset',
  'Kabalana Surf Hostel',
  'Kisa',
  'KOBA Lounge',
  'Lamana',
  'Ling',
  'Malu',
  'Mellow',
  'Mermaids Kitchen',
  'Roaming Retreat',
  'Rollingpin',
  'Shans Star',
  'Tap Bar',
  'Tapioca',
  'The Bus Stop',
  'The Cinnamon Trail',
  'The Garlic',
  'The Roost',
  'Townhouse',
  'Unsung',
  'Zupiri',
];

const benefits = [
  {
    icon: LayoutGrid,
    title: 'Everything in One Place',
    body: 'Bring scattered business information, records and documents together.',
  },
  {
    icon: Plug,
    title: 'Work Your Way',
    body: 'Keep using your existing systems and work with the professionals you already trust.',
  },
  {
    icon: Check,
    title: 'Stay Organized',
    body: 'Maintain accessible information and keep important records structured.',
  },
  {
    icon: RefreshCw,
    title: 'Less Manual Work',
    body: 'Use intelligent assistance to simplify repetitive information-management tasks.',
  },
  {
    icon: PieChart,
    title: 'Better Visibility',
    body: 'Understand business information through summaries, reports and insights.',
  },
  {
    icon: Share2,
    title: 'Professional Collaboration',
    body: 'Organize information and share it easily with the professionals you work with.',
  },
];

const modules = [
  {
    name: 'Home / Dashboard',
    caption: 'See what matters at a glance.',
    body: 'Business overview, important information, activity summaries and quick navigation to every module.',
    Screen: DashboardScreen,
  },
  {
    name: 'Records',
    caption: 'Keep your information organized.',
    body: 'Every business transaction — organized with search, filters, categories, statuses and full details.',
    Screen: RecordsScreen,
  },
  {
    name: 'Match',
    caption: 'Reconcile your bank statements.',
    body: 'Match bank statement lines against your transactions, see unmatched items and review differences.',
    Screen: MatchScreen,
  },
  {
    name: 'Accounts',
    caption: 'Understand your financial information.',
    body: 'Bank, petty cash, wallet and other accounts — activity, transaction lists and balances where supported.',
    Screen: AccountsScreen,
  },
  {
    name: 'Reports',
    caption: 'Turn information into meaningful insights.',
    body: 'Business reports, financial summaries, charts and the indicators that matter most.',
    Screen: ReportsScreen,
  },
  {
    name: 'Docs',
    caption: 'Keep important documents accessible.',
    body: 'A document library with folders, previews, uploads and sharing and access indicators.',
    Screen: DocsScreen,
  },
];

const philosophy = [
  {
    title: 'Already have a system? Good.',
    body: 'Keep using it. Bring your existing business information into Minchi.',
  },
  {
    title: 'Already have a professional? Good.',
    body: 'Continue working with them. Organize your information and share it easily.',
  },
  {
    title: "Can't update everything in real time? That's okay.",
    body: 'Update your information at your own pace. Staying up to date simply makes things easier.',
  },
  {
    title: 'Prefer to manage things yourself?',
    body: 'You can organize and maintain your information independently.',
  },
  {
    title: 'Need professional support?',
    body: 'Work with the professionals you trust and give them access to relevant information with your authorization.',
  },
];

const steps = [
  { n: '01', title: 'Organize', body: 'Bring your existing business information, records and documents together.' },
  { n: '02', title: 'Maintain', body: 'Update and manage your information at your own pace.' },
  { n: '03', title: 'Understand', body: 'Review your information through reports, summaries and intelligent assistance.' },
  { n: '04', title: 'Share', body: 'Share relevant information with the professionals you work with.' },
];

const aiCapabilities = [
  'Document reading and information extraction',
  'Information classification and preparation',
  'Matching assistance',
  'Identifying missing or inconsistent information',
  'Summaries and insights',
];

export default function Home() {
  return (
    <>
      <Seo
        title="Minchi Business | Your business information, finally in one place"
        description="Organize your business information, manage records, understand your numbers and share everything easily with the professionals you trust — with Dashboard, Records, Match, Accounts, Reports and Docs in one connected workspace."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Business | Your business information, finally in one place',
            '/',
            'One connected workspace to organize, maintain, review and understand your business information — Dashboard, Records, Match, Accounts, Reports and Docs.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden pt-28 lg:pt-40 pb-16 lg:pb-24">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-brand-yellow opacity-[0.07] blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                Minchi Business
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tightest text-navy-800">
                Your business information.{' '}
                <span className="gradient-brand-text">Finally, in one place.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mx-auto mt-6 max-w-2xl text-lg lg:text-xl font-light leading-relaxed text-navy-500">
                Organize your business information, manage your records, understand your numbers and share
                everything easily with the professionals you trust.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/business"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white/70 px-8 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:bg-white hover:border-navy-200 hover:gap-3"
                >
                  Explore Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={4}>
              <p className="mt-8 text-sm text-navy-400">
                <span className="font-semibold text-navy-800">Minchi adapts to you.</span> Use your existing
                systems. Work with your preferred professionals. Manage information at your own pace.
              </p>
            </Reveal>
          </div>

          {/* Hero product illustration */}
          <Reveal delay={2}>
            <div className="relative mt-16 lg:mt-20">
              <div className="absolute -inset-x-8 top-8 bottom-0 rounded-[3rem] bg-gradient-to-b from-navy-50/80 to-transparent" aria-hidden />
              <div className="relative hidden md:block">
                <HeroDashboard />
              </div>
              <div className="relative md:hidden">
                <HeroDashboardMobile />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Trusted by growing businesses (preserved) ===== */}
      <section className="relative pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative border-y border-navy-100 bg-white/60 py-8 overflow-hidden">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
              Trusted by growing businesses
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
              <div className="marquee w-max items-center gap-14 pr-14">
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-lg font-display font-semibold text-navy-300 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Why businesses choose Minchi (preserved, restyled) ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                Why businesses choose Minchi
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything you need. Nothing you don't.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <b.icon className="h-5 w-5 text-white" strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Explore Minchi Business modules ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                Minchi Business modules
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything you need to manage your information.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                One connected workspace to organize, maintain, review and understand your business information.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 space-y-20 lg:space-y-28">
            {modules.map((m, i) => (
              <div
                key={m.name}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div>
                    <m.Screen />
                  </div>
                </Reveal>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <Reveal>
                    <span className="font-display text-sm font-bold gradient-brand-text">
                      {String(i + 1).padStart(2, '0')} — {m.name}
                    </span>
                  </Reveal>
                  <Reveal delay={1}>
                    <h3 className="mt-4 font-display text-3xl lg:text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                      {m.caption}
                    </h3>
                  </Reveal>
                  <Reveal delay={2}>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-navy-500">{m.body}</p>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Minchi adapts to you ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40 overflow-hidden">
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-brand-orange opacity-[0.05] blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                  Minchi adapts to you
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Your business. <span className="gradient-brand-text">Your way.</span>
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Not every business works the same way. You don't need to change everything to use Minchi.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 rounded-3xl bg-navy-800 p-8 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Scale className="h-4 w-4 text-brand-yellow" />
                    </span>
                    <p className="font-display text-lg font-semibold text-white">Your pace. Your rules.</p>
                  </div>
                  <div className="mt-6 space-y-3">
                    {['Your systems', 'Your professionals', 'Your schedule', 'Your level of involvement'].map((chip) => (
                      <div key={chip} className="flex items-center gap-2.5 text-sm text-navy-200">
                        <Check className="h-4 w-4 shrink-0 text-brand-orange" />
                        {chip}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="space-y-4">
              {philosophy.map((p, i) => (
                <Reveal key={p.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="group rounded-3xl bg-white border border-navy-100 p-7 transition-all duration-500 hover:border-navy-200 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                    <h3 className="font-display text-lg font-semibold text-navy-800">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How it works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                A simpler way to manage your information.
              </h2>
            </Reveal>
          </div>
          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-navy-100 lg:block" aria-hidden />
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className="relative text-center lg:text-left">
                    <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 font-display text-sm font-bold text-white shadow-[0_12px_30px_-10px_rgba(21,22,42,0.4)]">
                      {s.n}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500 lg:pr-6">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Minchi AI ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi AI</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Intelligence that works with your information.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Make your information easier to process, organize and understand with intelligent assistance.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {aiCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <AIPanel />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Ready to manage your information <span className="gradient-brand-text">your way?</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Bring your information together, keep it organized and get more value from what you already have.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-9 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Get Started with Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-navy-300">
              Minchi HQ — Business. Refreshed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
