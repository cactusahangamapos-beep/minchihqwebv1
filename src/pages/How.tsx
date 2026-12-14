import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, Folders, LayoutGrid, Sparkles, ClipboardCheck, LineChart,
  BadgeCheck, Compass, HandHeart,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const steps = [
  {
    num: '01',
    label: 'Organize',
    icon: Folders,
    title: 'Bring information together',
    body: 'Individuals and businesses use Minchi Business to organize and manage their business-related information — records, activities and documents in one structured environment.',
  },
  {
    num: '02',
    label: 'Capture',
    icon: LayoutGrid,
    title: 'Capture business activities',
    body: 'Work with information directly, or optionally use Minchi Apps to capture specific activities — foods, staff, stock, bills, stays and events. Apps are optional; the ecosystem works without them.',
    optional: 'Optional',
  },
  {
    num: '03',
    label: 'Process',
    icon: Sparkles,
    title: 'Let AI assist',
    body: 'Minchi AI helps process information, prepare records, identify incomplete or inconsistent items and produce useful insights — supporting people, not replacing them.',
  },
  {
    num: '04',
    label: 'Review',
    icon: ClipboardCheck,
    title: 'Improve information reliability',
    body: 'Review and correct information yourself, or request optional human assistance through Minchi Operate — recording, entering and reviewing records on your behalf, with your authorization.',
    optional: 'Optional',
  },
  {
    num: '05',
    label: 'Understand',
    icon: LineChart,
    title: 'Understand and make decisions',
    body: 'Use organized information, reports and insights to understand what is happening and make better-informed decisions.',
  },
  {
    num: '06',
    label: 'Connect',
    icon: BadgeCheck,
    title: 'Connect with professionals',
    body: 'Use Minchi Pro to find and engage professionals — or invite your existing professional through Bring Your Own Professional (BYOP).',
  },
  {
    num: '07',
    label: 'Prepare',
    icon: Compass,
    title: "Prepare for what's next",
    body: 'Build a stronger foundation for business growth and changing business, reporting, tax, regulatory and compliance requirements.',
  },
];

const plainParts = [
  {
    name: 'Minchi Business',
    plain: 'The core product',
    body: 'A connected environment to manage your business information, activities, records and needs.',
  },
  {
    name: 'Minchi AI',
    plain: 'The intelligence layer',
    body: 'Helps read, prepare and understand information — highlighting what needs attention.',
  },
  {
    name: 'Minchi Pro',
    plain: 'The professional connection',
    body: 'Connects individuals and businesses with qualified professionals, or brings yours along.',
  },
  {
    name: 'Minchi Apps',
    plain: 'Optional applications',
    body: 'Capture specific business activities — foods, staff, stock, bills, stays and events.',
  },
  {
    name: 'Minchi Operate',
    plain: 'Optional human help',
    body: 'The MinchiHQ team handles selected tasks on your behalf, with your authorization.',
  },
];

export default function How() {
  return (
    <>
      <Seo
        title="How Minchi Works | From Organized Information to Business Readiness"
        description="See how the Minchi ecosystem works, step by step: organize information, capture activities, let AI assist, review, understand, connect with professionals and prepare for what's next."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How Minchi Works',
            '/how-it-works',
            'Organize → Capture → Process → Review → Understand → Connect → Prepare. See how the Minchi ecosystem works, step by step.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="How it works"
        title={<>From scattered information to <span className="gradient-brand-text">business readiness.</span></>}
        subtitle="A simple sequence — use the parts you need, skip the ones you don't. Every step builds on the same organized information."
        cta={{ label: 'Start Your Journey', to: '/contact' }}
      />

      {/* ===== The five parts, in plain words ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">First, the pieces</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Five parts. Explained simply.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                You will hear the names everywhere — here is what each one actually is. No jargon, no dashboards to learn.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plainParts.map((p, i) => (
              <Reveal key={p.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-navy-800">{p.name}</h3>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] gradient-brand-text">0{i + 1}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-brand-orange">{p.plain}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== The seven steps ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The journey</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Seven steps. Your pace.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                The full flow — you don't have to use every part. Steps marked optional are there when they add value for you.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-6">
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group relative flex flex-col gap-6 rounded-3xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] lg:flex-row lg:items-start lg:gap-10">
                  <div className="flex items-center gap-5 lg:w-64 lg:shrink-0">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-800 transition-colors duration-300 group-hover:bg-navy-700">
                      <s.icon className="h-6 w-6 text-white" />
                    </span>
                    <div>
                      <span className="font-display text-sm font-bold gradient-brand-text">{s.num}</span>
                      <h3 className="font-display text-xl font-semibold text-navy-800">{s.label}</h3>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-display text-lg font-semibold text-navy-800">{s.title}</h4>
                      {s.optional && (
                        <span className="rounded-full bg-navy-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                          {s.optional}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500 lg:max-w-2xl">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Flow summary ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Organize → Capture → Process → Review → Understand → Connect → Prepare
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-6 text-lg text-navy-200 leading-relaxed">
                Not every user uses every step — the ecosystem adapts to what your business needs.
              </p>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Link
                to="/who-we-serve/individuals-businesses"
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:bg-white/10"
              >
                <h3 className="font-display text-xl font-semibold text-white">For individuals & businesses</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">
                  See how Minchi Business helps you organize, understand and prepare.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
              <Link
                to="/who-we-serve/professionals"
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:bg-white/10"
              >
                <h3 className="font-display text-xl font-semibold text-white">For professionals</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">
                  See how Minchi Pro connects your expertise with the businesses that need it.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-12 text-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Start Your Journey
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
