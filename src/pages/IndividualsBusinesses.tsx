import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, FolderKanban, Sparkles, BadgeCheck, User, Store, Hotel,
  UtensilsCrossed, Palmtree, Network, LineChart,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { HeroBusinessScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const audiences = [
  { icon: User, label: 'Individuals managing business or financial activities' },
  { icon: Store, label: 'Entrepreneurs' },
  { icon: LineChart, label: 'Small and medium-sized businesses' },
  { icon: Network, label: 'Growing businesses' },
  { icon: Hotel, label: 'Hospitality and tourism businesses' },
  { icon: UtensilsCrossed, label: 'Retail and service businesses' },
  { icon: Palmtree, label: 'Established organizations' },
];

const outcomes = [
  'Organize information',
  'Manage business activities',
  'Improve visibility and control',
  'Understand business performance',
  'Gain meaningful insights',
  'Make informed decisions',
  'Prepare for changing requirements',
  'Access professional expertise when needed',
];

const roles = [
  {
    icon: FolderKanban,
    name: 'Minchi Business',
    body: 'The core product. A connected environment to manage your business information, activities, records and needs.',
    to: '/business',
  },
  {
    icon: Sparkles,
    name: 'Minchi AI',
    body: 'Supports and enhances the experience — reading documents, preparing records, highlighting what needs attention and producing insights.',
    to: '/ai',
  },
  {
    icon: BadgeCheck,
    name: 'Minchi Pro',
    body: 'Connects you with accountants, tax, audit and advisory professionals — or bring your own professional.',
    to: '/pro',
  },
];

export default function IndividualsBusinesses() {
  return (
    <>
      <Seo
        title="Minchi for Individuals & Businesses | Business Information Management"
        description="Minchi Business helps individuals and businesses organize information, manage activities, understand performance, make informed decisions and prepare for what's next."
        path="/who-we-serve/individuals-businesses"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi for Individuals & Businesses',
            '/who-we-serve/individuals-businesses',
            'Minchi Business helps individuals and businesses organize information, manage activities, understand performance and make informed decisions.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Who We Serve', path: '/who-we-serve/individuals-businesses' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Who we serve — Individuals & Businesses"
        title={<>Everything you need to understand and <span className="gradient-brand-text">manage your business better.</span></>}
        subtitle="Minchi brings your business information, activities and needs into a connected environment, helping you gain greater control, clarity and confidence."
        cta={{ label: 'Explore Minchi Business', to: '/business' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <HeroBusinessScene className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Audiences ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who this is for</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for every kind of business journey.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-5 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <a.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{a.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Outcomes ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Outcomes</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  What you can achieve.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-navy-500 leading-relaxed">
                  Minchi Business provides the product capabilities that make these outcomes possible — and you choose how far to take it.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 transition-colors duration-300 hover:border-navy-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-700">{o}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How the products fit ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How the products fit</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                One core product. Optional extras when you need them.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                You never need everything. Minchi Business works on its own — AI, Pro, Apps and Operate are there when they add value for you.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {roles.map((r, i) => (
              <Reveal key={r.name} delay={(i + 1) as 1 | 2 | 3}>
                <Link
                  to={r.to}
                  className="group flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <r.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{r.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{r.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 group-hover:gap-3">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <div className="mt-12 rounded-3xl border border-navy-100 bg-white p-8">
              <p className="text-sm leading-relaxed text-navy-500">
                <span className="font-semibold text-navy-800">Optional additions:</span> Minchi Apps capture specific business activities — foods, staff, stock, bills, stays and events. Minchi Operate provides human assistance with recording and reviewing information when you want an extra pair of hands.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Closing CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Ready to gain greater <span className="gradient-brand-text">control and clarity?</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/business"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore Minchi Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
