import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, LayoutGrid, FolderTree, GitCompareArrows, Calculator,
  LineChart, FileText, Folders, ShieldCheck, Wand2, Lightbulb, UserCheck,
  Clock3, HandHeart, Users, Sparkles,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { HeroBusinessScene, PartnershipScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const principles = [
  { icon: LayoutGrid, title: 'Already have a system? Keep it.', body: 'Bring information from your existing systems into Minchi — no need to replace what works.' },
  { icon: UserCheck, title: 'Already have a professional? Work with them.', body: 'Organize your information and share it with the professionals you already trust.' },
  { icon: FolderTree, title: 'Prefer to manage things yourself? You can.', body: 'Organize and maintain your own information, at your own pace.' },
  { icon: Clock3, title: "Can't update everything in real time? That's okay.", body: 'You decide when and how often to update. Up-to-date information simply gives better visibility and confidence.' },
  { icon: HandHeart, title: 'Need additional support? Get the help you need.', body: 'You choose how much support you need — nothing more.' },
];

const benefits = [
  {
    icon: Folders,
    title: 'Everything in One Place',
    body: 'Bring scattered business information, records and documents together in one organized environment.',
    gain: 'Less searching. Better organization.',
  },
  {
    icon: ShieldCheck,
    title: 'Stay on Top of Your Information',
    body: 'Maintain records, review important details and identify information that needs attention.',
    gain: 'More clarity. Fewer gaps.',
  },
  {
    icon: Wand2,
    title: 'Reduce Manual Work',
    body: 'Use intelligent assistance to process information, connect records and simplify repetitive tasks.',
    gain: 'Less manual effort. More efficiency.',
  },
  {
    icon: Lightbulb,
    title: 'Understand Your Business Better',
    body: 'Turn organized information into meaningful summaries, reports and insights.',
    gain: 'Better visibility. Informed decisions.',
  },
  {
    icon: UserCheck,
    title: 'Work Better With Professionals',
    body: 'Share relevant information with the professionals you already work with — less back-and-forth, fewer repeated requests.',
    gain: 'Easier collaboration. Better preparation.',
  },
  {
    icon: Clock3,
    title: "Stay Prepared for What's Next",
    body: 'Maintain accessible, organized information that can support future business needs and requirements.',
    gain: 'More readiness. Greater confidence.',
  },
];

const modules = [
  {
    icon: LayoutGrid,
    name: 'Dashboard',
    tagline: 'Your central overview of business information.',
    points: ['See important information at a glance', 'Review business activity and updates', 'Identify items that need attention', 'Navigate your information easily'],
  },
  {
    icon: FolderTree,
    name: 'Records',
    tagline: 'Keep your business information organized.',
    points: ['Create and maintain records', 'Upload and organize existing information', 'Keep relevant records accessible', 'Maintain a structured information history'],
  },
  {
    icon: GitCompareArrows,
    name: 'Match',
    tagline: 'Connect related information and identify differences.',
    points: ['Match relevant records and transactions', 'Review unmatched information', 'Identify discrepancies', 'Make information easier to reconcile'],
  },
  {
    icon: Calculator,
    name: 'Accounts',
    tagline: 'Organize and understand financial information.',
    points: ['Maintain financial information', 'Review account activity and transactions', 'Understand financial movements', 'Support better financial visibility'],
  },
  {
    icon: LineChart,
    name: 'Reports',
    tagline: 'Turn information into meaningful insights.',
    points: ['Review business reports', 'Understand important figures', 'Identify trends and changes', 'Support informed decision-making'],
  },
  {
    icon: FileText,
    name: 'Docs',
    tagline: 'Keep important business documents together.',
    points: ['Upload and organize documents', 'Keep documents accessible', 'Retrieve information when needed', 'Share relevant documents with authorized professionals'],
  },
];

const journey = [
  { num: '01', title: 'Organize', body: 'Bring together information from your existing systems, documents and records.' },
  { num: '02', title: 'Maintain', body: 'Update and manage your information at your own pace.' },
  { num: '03', title: 'Understand', body: 'Use organized information, reports and intelligent assistance to gain better visibility.' },
  { num: '04', title: 'Share', body: 'Share relevant information with the professionals you work with, under your control.' },
];

const aiCapabilities = [
  'Document reading and information extraction',
  'Information preparation and classification',
  'Transaction matching assistance',
  'Identifying missing or inconsistent information',
  'Summaries and insights',
];

const clientLogos = [
  'A2', 'Aliment', 'Baboo Ocean', 'Breathe Collections', 'Cactus', 'COCO Kitchen',
  'Cozy Corner', 'Crave', 'Crust', 'Dream Cabana', 'Smoke Kitchen', 'Hakuna Matata',
  'HASHI Japanese', 'Heimat Hugs', 'K Plus Food', 'Kabala Sunset', 'Kabalana Surf Hostel',
  'Kisa', 'KOBA Lounge', 'Lamana', 'Ling', 'Malu', 'Mellow', 'Mermaids Kitchen',
  'Roaming Retreat', 'Rollingpin', 'Shans Star', 'Tap Bar', 'Tapioca', 'The Bus Stop',
  'The Cinnamon Trail', 'The Garlic', 'The Roost', 'Townhouse', 'Unsung', 'Zupiri',
];

export default function Home() {
  return (
    <>
      <Seo
        title="Minchi HQ | Business. Refreshed."
        description="Minchi Business helps individuals and businesses organize information, maintain records, understand their business better and share information with the professionals they trust — adapting to the way you already work."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi HQ | Business. Refreshed.',
            '/',
            'Bring your information together. Keep it organized. Understand it better. Share it easily with the professionals you trust.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
      <section className="relative pt-32 lg:pt-44 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full opacity-[0.05] blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-navy-50 opacity-60 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-3xl">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                  Minchi HQ adapts to you
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.98] tracking-tightest text-navy-800">
                  Your business information deserves a <span className="gradient-brand-text">better place.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-xl lg:text-2xl font-light text-navy-500 max-w-xl leading-relaxed">
                  Bring your information together. Keep it organized. Understand it better. Share it easily with the professionals you trust.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/business"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Explore Minchi Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white/70 px-7 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:bg-white hover:border-navy-200 hover:gap-3"
                  >
                    Talk to Our Team
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="relative mt-10 lg:mt-0">
                <div className="absolute inset-0 grid-bg opacity-40 rounded-full" aria-hidden />
                <HeroBusinessScene className="relative w-full" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Trusted by growing businesses ===== */}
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

      {/* ===== The Minchi philosophy ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Minchi philosophy</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your business. Your way.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Every individual and business works differently. You may already have systems, records, professionals and processes that work for you. You don't have to change everything. Minchi helps you organize your information, work more efficiently and get the support you need — in a way that suits you.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <p.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-navy-800">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== User benefits ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why Minchi</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Less scattered information. More control over your business.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full flex flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <b.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{b.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{b.body}</p>
                  <p className="mt-5 border-t border-navy-100 pt-4 text-xs font-semibold uppercase tracking-[0.14em] gradient-brand-text">
                    {b.gain}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Explore Minchi Business — six modules ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Explore Minchi Business</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything you need to manage your information.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Minchi Business brings together the tools you need to organize, maintain, review and understand your business information.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <Reveal key={m.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-800 transition-colors duration-300 group-hover:bg-navy-700">
                      <m.icon className="h-5 w-5 text-white" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-navy-800">{m.name}</h3>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-brand-orange">{m.tagline}</p>
                  <ul className="mt-4 space-y-2">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-navy-500">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== How it works — four steps ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How it works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                A better way to manage your information.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Start with the information you already have and build your information environment over time.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((s, i) => (
              <Reveal key={s.num} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="relative h-full border-t border-navy-100 pt-5">
                  <span className="font-display text-sm font-bold gradient-brand-text">{s.num}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-800">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.body}</p>
                  {i < journey.length - 1 && (
                    <div className="hidden lg:block absolute top-6 -right-4 h-px w-8 gradient-brand" aria-hidden />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={3}>
            <div className="mt-12">
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
              >
                See how it works in detail
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Minchi AI ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">Minchi AI</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                  Intelligence that helps you work with your information.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-200 leading-relaxed">
                  Minchi AI helps make business information easier to process, organize and understand — an assistant that supports you, not a replacement for your judgement or your professional's advice.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/ai"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
                >
                  Learn about Minchi AI
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="space-y-3">
                {aiCapabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-100">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Two audiences ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <div className="absolute inset-0 grid-bg opacity-40 rounded-3xl" aria-hidden />
                <PartnershipScene />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who we serve</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Individuals & businesses first.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Minchi Business is built for individuals and business owners who want their information organized, understandable and easy to share. Professionals collaborate through better-organized client information — with permission, under your control.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/who-we-serve/individuals-businesses"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    <Users className="h-4 w-4" />
                    Individuals & Businesses
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/who-we-serve/professionals"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white px-6 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-300 hover:border-navy-200 hover:gap-3"
                  >
                    <Sparkles className="h-4 w-4" />
                    Professionals
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Your information. <span className="gradient-brand-text">Your way.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Start organizing your information with Minchi Business. Keep the systems and professional relationships you already trust, and get more value from the information you have.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4">
              <Link
                to="/business"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Get Started with Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <p className="font-display text-lg font-semibold text-navy-200">
                Business. <span className="gradient-brand-text">Refreshed.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
