import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, FolderKanban, LayoutGrid, Sparkles, BadgeCheck, HandHeart,
  Folders, ShieldCheck, Scale, Lightbulb, TrendingUp, Compass, Users, Briefcase,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { HeroBusinessScene, PartnershipScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const ecosystem = [
  {
    to: '/business',
    icon: FolderKanban,
    badge: 'The core product',
    name: 'Minchi Business',
    body: 'A connected environment to manage your business information, activities, records and needs — serving individuals, businesses and professionals.',
  },
  {
    to: '/ai',
    icon: Sparkles,
    badge: 'Supports Minchi Business',
    name: 'Minchi AI',
    body: 'An intelligence layer that helps you read, process and understand your information — assisting people, not replacing them.',
  },
  {
    to: '/pro',
    icon: BadgeCheck,
    badge: 'Connections',
    name: 'Minchi Pro',
    body: 'Connects individuals and businesses with accountants, tax, audit and advisory professionals — and helps professionals serve their clients.',
  },
  {
    to: '/apps',
    icon: LayoutGrid,
    badge: 'Optional',
    name: 'Minchi Apps',
    body: 'Optional applications for specific business activities — foods, staff, stock, bills, stays and events — for those who need them.',
  },
  {
    to: '/operate',
    icon: HandHeart,
    badge: 'Optional',
    name: 'Minchi Operate',
    body: 'Optional human assistance with recording, entering and reviewing information — there when you want help, never a requirement.',
  },
];

const outcomes = [
  {
    icon: Folders,
    title: 'Better organisation',
    body: 'Business information and activities brought together in one structured environment.',
  },
  {
    icon: ShieldCheck,
    title: 'Greater control',
    body: 'Understand what is happening and maintain better visibility over business matters.',
  },
  {
    icon: Scale,
    title: 'Clearer understanding',
    body: 'Organised information becomes meaningful reports, insights and a better picture of performance.',
  },
  {
    icon: Lightbulb,
    title: 'Informed decisions',
    body: 'Use reliable information to make more informed decisions with confidence.',
  },
  {
    icon: TrendingUp,
    title: 'Improved visibility',
    body: 'See your business clearly — across activities, records and responsibilities.',
  },
  {
    icon: Compass,
    title: 'Business readiness',
    body: 'Build stronger foundations for growth and changing business, tax, reporting and regulatory requirements.',
  },
];

const flow = [
  { step: 'Organize', body: 'Bring business information together.' },
  { step: 'Process', body: 'AI helps prepare records and surface what needs attention.' },
  { step: 'Review', body: 'Correct information yourself — or request optional human help.' },
  { step: 'Understand', body: 'Turn organised information into reports and insight.' },
  { step: 'Connect', body: 'Engage professionals through Minchi Pro.' },
  { step: 'Prepare', body: 'Build a foundation ready for what comes next.' },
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
        title="MinchiHQ | Business. Refreshed."
        description="MinchiHQ brings technology, AI and human expertise together to help individuals and businesses organize information, manage business needs, gain valuable insights and prepare for what's next."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            "MinchiHQ brings technology, AI and human expertise together to help individuals and businesses organize information, manage business needs, gain valuable insights and prepare for what's next."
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
                  Business. Refreshed.
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.98] tracking-tightest text-navy-800">
                  Build a business that's <span className="gradient-brand-text">ready for what's next.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-xl lg:text-2xl font-light text-navy-500 max-w-xl leading-relaxed">
                  Minchi brings technology, AI and human expertise together to help individuals and businesses organize their information, manage their business needs, gain valuable insights and prepare for changing business and regulatory requirements.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/business"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Explore Minchi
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

      {/* ===== The ecosystem ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The MinchiHQ ecosystem</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                One core product. One connected ecosystem.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                MinchiHQ brings together individuals, businesses and professionals. Minchi Business is the core product; AI supports it, Pro connects people with expertise, and Apps and Operate are optional additions.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {ecosystem.map((p, i) => (
              <Reveal key={p.name} delay={((i % 2) + 1) as 1 | 2} className={i === 0 ? 'lg:col-span-2' : ''}>
                <Link
                  to={p.to}
                  className={`group relative block h-full overflow-hidden rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-1 ${
                    i === 0
                      ? 'bg-navy-800 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)]'
                      : 'bg-white border border-navy-100 hover:border-navy-200 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.18)]'
                  }`}
                >
                  {i === 0 && <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />}
                  <div className="relative flex flex-col sm:flex-row sm:items-start gap-6">
                    <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${i === 0 ? 'gradient-brand' : 'bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800'}`}>
                      <p.icon className={`h-5 w-5 ${i === 0 ? 'text-white' : 'text-navy-800 transition-colors duration-300 group-hover:text-white'}`} />
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className={`font-display text-2xl font-bold tracking-tightest ${i === 0 ? 'text-white' : 'text-navy-800'}`}>
                          {p.name}
                        </h3>
                        <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${i === 0 ? 'bg-white/10 text-navy-200' : 'bg-navy-50 text-navy-400'}`}>
                          {p.badge}
                        </span>
                      </div>
                      <p className={`mt-3 max-w-xl text-sm leading-relaxed ${i === 0 ? 'text-navy-200' : 'text-navy-500'}`}>
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Outcomes ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What you gain</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Outcomes, not admin.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Minchi Business provides the capabilities behind every outcome — so the value shows up in your business, not just in software.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <o.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Two audiences, one ecosystem ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Two audiences, one ecosystem</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Made for both sides of the table.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal delay={1}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50">
                  <Users className="h-5 w-5 text-navy-800" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tightest text-navy-800">Individuals & Businesses</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">
                  Manage information, organize activities, understand performance, make better decisions and connect with professional expertise.
                </p>
                <Link
                  to="/who-we-serve/individuals-businesses"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Explore for Individuals & Businesses
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="h-full rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <Briefcase className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tightest text-white">Professionals</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">
                    Connect with clients, access authorized information, provide professional services and manage client engagements.
                  </p>
                  <Link
                    to="/who-we-serve/professionals"
                    className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
                  >
                    Explore Minchi Pro
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How Minchi works (flow) ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">How Minchi works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                From scattered information to business readiness.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-200 leading-relaxed max-w-xl">
                A simple path — use the parts you need, skip the ones you don't. Every step builds on the same organised information.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {flow.map((s, i) => (
              <Reveal key={s.step} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full bg-navy-800 px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.step}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 text-center">
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                See how it works in detail
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Why Minchi ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Trusted by real businesses</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Trusted with the details that matter.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-3">
            {[
              { value: '50+', label: 'cafes, restaurants, shops and villas run on Minchi every day' },
              { value: '1', label: 'platform where all your business information lives' },
              { value: '100%', label: 'of your information in one organised, connected place' },
            ].map((s) => (
              <div key={s.value} className="bg-white px-8 py-10 text-center sm:text-left">
                <p className="font-display text-5xl font-bold tracking-tightest gradient-brand-text">{s.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              'Owner-level visibility without the admin workload',
              'Organised records your accountants and auditors can rely on',
              'A partner invested in how your business runs, not just its software',
            ].map((item, i) => (
              <Reveal key={item} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex items-start gap-3 rounded-2xl bg-white border border-navy-100 px-6 py-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                    <Check className="h-3 w-3 text-navy-800" />
                  </span>
                  <span className="text-sm text-navy-700">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Technology, AI and human expertise ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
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
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Technology, AI and human expertise</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  AI assists. People decide. Professionals advise.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Minchi AI helps process information and surface what needs attention. You stay in control of your records — and when you want expert eyes on them, Minchi Pro connects you with qualified professionals.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    'AI helps prepare, classify and review information',
                    'You can review and correct your own information at any time',
                    'Optional human assistance through Minchi Operate',
                    'Professional expertise on tap through Minchi Pro',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <SolutionCrossLinks />

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Move forward with greater <span className="gradient-brand-text">clarity and confidence.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Discover how MinchiHQ can help you organize information, understand your business and connect with the expertise you need.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/business"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
