import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileInput, ListOrdered, FolderTree, ClipboardCheck, PenLine, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const tasks = [
  { icon: FileInput, title: 'Recording information', body: 'Capture information from documents into structured records.' },
  { icon: ListOrdered, title: 'Entering records', body: 'Enter transactions and other records on your behalf.' },
  { icon: FolderTree, title: 'Organizing information', body: 'Keep business information tidy, classified and up to date.' },
  { icon: ClipboardCheck, title: 'Reviewing records', body: 'Review incomplete or mismatched records and flag what needs your attention.' },
  { icon: PenLine, title: 'Correcting information', body: 'Make corrections where you have authorized them.' },
  { icon: Sparkles, title: 'Beyond AI', body: 'Handle work that AI cannot confidently complete — with human judgement.' },
];

export default function Operate() {
  return (
    <>
      <Seo
        title="Minchi Operate | Optional Human-Assisted Service"
        description="Minchi Operate is an optional service where the MinchiHQ team handles selected tasks on your behalf — recording information, entering records and reviewing incomplete data, with your authorization."
        path="/operate"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Operate | Optional Human-Assisted Service',
            '/operate',
            'Optional human assistance with recording, entering, organizing and reviewing business information — when you want it.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Operate', path: '/operate' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi Operate — optional service"
        title={<>Extra hands for your <span className="gradient-brand-text">business information.</span></>}
        subtitle="An optional service for individuals and businesses who want MinchiHQ to handle selected tasks on their behalf. You always stay in control of your information — Operate is simply there when you want help."
        cta={{ label: 'Talk to Our Team', to: '/contact' }}
      />

      {/* ===== What Operate can do ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What we can handle</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Selected tasks, done for you.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Operate may include the following, depending on what you agree with the team.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((t, i) => (
              <Reveal key={t.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <t.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== You stay in control ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">You stay in control</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your information. Your call.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                You can manage and correct your own information at any time — Operate never takes that away. It is an additional way to receive assistance, not a requirement for using Minchi Business. Corrections are only made where you have authorized them, and the service scope is agreed with you in advance.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <ul className="mt-8 space-y-3">
                {[
                  'Optional — Minchi Business works fully without it',
                  'You always manage and correct your own information',
                  'Corrections only where authorized',
                  'Scope agreed with you in advance',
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
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Want a hand with the <span className="gradient-brand-text">information work?</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/business"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Explore Minchi Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
