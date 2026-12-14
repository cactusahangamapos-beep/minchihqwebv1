import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, Folders, Clock3, Lightbulb, UserCheck, LayoutGrid,
  FolderTree, Wand2, FileText,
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
    title: 'Bring your information together',
    body: 'Bring together information from your existing systems, documents and records. Upload what you have — Minchi gives it structure, without asking you to replace the tools that already work for you.',
    points: ['Keep using your existing systems', 'Upload and organize existing records', 'Everything in one structured place'],
  },
  {
    num: '02',
    label: 'Maintain',
    icon: Clock3,
    title: 'Manage your information at your own pace',
    body: "You decide when and how often to update. Review records, keep details current when convenient, and identify information that needs attention. Keeping information up to date gives better visibility, confidence and preparation.",
    points: ['Your information. Your pace.', 'Review and update when convenient', 'Spot gaps before they matter'],
  },
  {
    num: '03',
    label: 'Understand',
    icon: Lightbulb,
    title: 'Gain better visibility',
    body: 'Use organized information, reports and intelligent assistance to understand your business better — summaries, trends and the figures that matter, without building a single spreadsheet.',
    points: ['Meaningful reports and summaries', 'Identify trends and changes', 'Support informed decisions'],
  },
  {
    num: '04',
    label: 'Share',
    icon: UserCheck,
    title: 'Collaborate under your control',
    body: 'Share relevant information with the professionals you already work with — under your control, with appropriate authorization. Less repeated document requests, less back-and-forth.',
    points: ['Keep the professionals you trust', 'Share only what is relevant', 'You control what is shared'],
  },
];

const fit = [
  { icon: LayoutGrid, title: 'Have a system? Keep it.', body: 'Minchi organizes information from your existing systems — it does not replace them.' },
  { icon: Clock3, title: 'Busy? Update at your pace.', body: 'Real-time updates are welcome but never required. Organized information simply works better.' },
  { icon: UserCheck, title: 'Have a professional? Keep them.', body: 'Share organized information with the professionals you already trust.' },
  { icon: Wand2, title: 'Want assistance? It is there.', body: 'Intelligent help with processing, matching and reviewing — when you want it.' },
];

const parts = [
  { icon: LayoutGrid, name: 'Dashboard', body: 'Your central overview — activity, updates and items that need attention.' },
  { icon: FolderTree, name: 'Records', body: 'Create, upload and maintain structured business records.' },
  { icon: Wand2, name: 'Match', body: 'Connect related records and identify differences to reconcile.' },
  { icon: FileText, name: 'Docs', body: 'Important documents, organized, accessible and ready to share.' },
];

export default function How() {
  return (
    <>
      <Seo
        title="How Minchi Works | Organize, Maintain, Understand, Share"
        description="A better way to manage your business information: organize what you have, maintain it at your own pace, understand it through reports and insights, and share it with the professionals you trust."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How Minchi Works',
            '/how-it-works',
            'Organize → Maintain → Understand → Share. A better way to manage your business information.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="How it works"
        title={<>A better way to manage <span className="gradient-brand-text">your information.</span></>}
        subtitle="Start with the information you already have. Organize it, maintain it at your own pace, understand it better, and share it with the professionals you work with — under your control."
        cta={{ label: 'Get Started', to: '/contact' }}
      />

      {/* ===== Four steps ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The journey</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Four steps. Your pace.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 space-y-6">
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group relative flex flex-col gap-6 rounded-3xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] lg:flex-row lg:items-start lg:gap-10">
                  <div className="flex items-center gap-5 lg:w-72 lg:shrink-0">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-800 transition-colors duration-300 group-hover:bg-navy-700">
                      <s.icon className="h-6 w-6 text-white" />
                    </span>
                    <div>
                      <span className="font-display text-sm font-bold gradient-brand-text">{s.num}</span>
                      <h3 className="font-display text-xl font-semibold text-navy-800">{s.label}</h3>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-navy-800">{s.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500 lg:max-w-2xl">{s.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.points.map((pt) => (
                        <li key={pt} className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5 text-xs font-medium text-navy-600">
                          <Check className="h-3 w-3 text-navy-400" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Minchi adapts to you ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi adapts to you</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                However you work, Minchi fits around it.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {fit.map((f, i) => (
              <Reveal key={f.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group flex h-full items-start gap-5 rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <f.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy-800">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== The tools you'll use ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The tools</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                What you'll use along the way.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {parts.map((p, i) => (
              <Reveal key={p.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-7 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <p.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Your information. <span className="gradient-brand-text">Your way.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Get Started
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
