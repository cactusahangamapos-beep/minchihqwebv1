import { Link } from 'react-router-dom';
import { ArrowRight, Check, Users, Briefcase, CreditCard } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import {
  BusinessEcosystemWorkflow,
} from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const areas = [
  'Sales records and daily closing information',
  'Stock records',
  'Bills and expenses',
  'Assets and operational records',
  'Staff-related records',
  'Business documents',
  'Operational summaries and reports',
];

const keepOptions = [
  {
    icon: Users,
    title: 'Have an existing team?',
    body: 'Your managers and employees can continue running the business. Minchi supports agreed information collection, processing and reporting activities.',
  },
  {
    icon: Briefcase,
    title: 'Already work with external professionals?',
    body: 'We help maintain organised business records and documentation that can support your accountants, auditors, tax consultants, HR consultants and legal advisors.',
  },
  {
    icon: CreditCard,
    title: 'Already have a Software, Excel or POS',
    body: 'Keep using it. We can work with your existing system and support other information management requirements. You can also use Minchi Foods or Minchi Sales for sales management.',
  },
];

export default function Business() {
  return (
    <>
      <Seo
        title="Minchi Business | Organize, Maintain, Understand and Share Your Business Information"
        description="Minchi Business is a data-management platform that helps individuals and businesses collect, organize, maintain, understand and share their information with the professionals they trust — adapting to the way they already work."
        path="/business"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Business',
            '/business',
            'Organize, maintain, understand and share your business information — with the systems and professionals you already trust.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Business', path: '/business' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi Business"
        title={<>Your business. Your way. <span className="gradient-brand-text">We'll adapt to you.</span></>}
        subtitle="A data-management platform that helps you collect, organize, maintain, understand and share your business information — using your existing systems, at your own pace, with the professionals you already trust."
        cta={{ label: "Talk to Our Team", to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <BusinessEcosystemWorkflow className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Keep what works ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi adapts to you</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Keep what works. Bring everything together.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                You don't need to replace your systems, your employees or your professionals. Minchi organizes information from your existing setup and makes it easier to access, understand and share.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {keepOptions.map((opt, i) => (
              <Reveal key={opt.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <opt.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{opt.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{opt.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== What we do — four stages ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What you can do</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                From scattered records to organized information.
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { num: '01', title: 'Collect', body: 'Bring business data, documents and records together from your existing systems and files.' },
              { num: '02', title: 'Organize', body: 'Structure and classify your information so it is easier to access and maintain.' },
              { num: '03', title: 'Understand', body: 'Turn organized information into reports, summaries and insight — supported by intelligent assistance.' },
              { num: '04', title: 'Share', body: 'Share relevant information with the professionals you work with, under your control and with your authorization.' },
            ].map((s, i) => (
              <Reveal key={s.num} delay={(i + 1) as 1 | 2 | 3 | 4 | 5}>
                <div className="border-t border-navy-100 pt-5">
                  <span className="font-display text-sm font-bold gradient-brand-text">{s.num}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-800">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== What we help organise ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What it helps you manage</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  What it helps you manage.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-navy-500 leading-relaxed">
                  The scope of what Minchi Business manages is agreed according to each business's requirements. These are the areas it can support.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {areas.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 transition-colors duration-300 hover:border-navy-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-700">{a}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">Getting started</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Start with what you already have.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {[
              { num: '01', title: 'Bring it together', body: 'Start with the information you already have — existing records, documents and systems.' },
              { num: '02', title: 'Organize your way', body: 'Structure your information at your own pace. There is no requirement to update everything in real time.' },
              { num: '03', title: 'Grow from there', body: 'Build your information environment over time — understanding more, sharing more, preparing better.' },
            ].map((s, i) => (
              <Reveal key={s.num} delay={(i + 1) as 1 | 2 | 3}>
                <div className="relative">
                  <span className="font-display text-5xl font-bold text-white/10">{s.num}</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">{s.body}</p>
                  {i < 2 && (
                    <div className="hidden lg:block absolute top-8 -right-4 h-px w-8 gradient-brand" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tightest text-navy-800">
              Spend less time managing information.
              <br />
              <span className="gradient-brand-text">More time running your business.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-500 max-w-2xl mx-auto">
              Spend less time chasing scattered information — and more time running your business, your way.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <SolutionCrossLinks />
    </>
  );
}
