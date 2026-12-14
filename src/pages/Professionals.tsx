import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, UserCheck, Inbox, ShieldCheck, FileText, Users2,
  Calculator, BookOpen, Landmark, FileSearch, Wallet, Briefcase, MessageSquare,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { PartnershipScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const disciplines = [
  { icon: Calculator, label: 'Accountants' },
  { icon: BookOpen, label: 'Bookkeepers' },
  { icon: Landmark, label: 'Tax professionals' },
  { icon: FileSearch, label: 'Auditors' },
  { icon: Wallet, label: 'Financial consultants' },
  { icon: Briefcase, label: 'Business advisors' },
  { icon: UserCheck, label: 'Other qualified professionals' },
];

const forProfessionals = [
  'Connect with potential clients',
  'Build professional relationships',
  'Receive client invitations',
  'Access authorized client information',
  'Submit estimates and service proposals',
  'Manage multiple client engagements',
  'Work with clients who invite their existing professional through BYOP',
];

const forClients = [
  'Discover and connect with professionals',
  'Find expertise relevant to their needs',
  'Receive service proposals or estimates',
  'Engage professionals for specific services',
  'Invite existing professionals through BYOP',
  'Work with multiple professionals where required',
];

export default function Professionals() {
  return (
    <>
      <Seo
        title="Minchi Pro for Professionals | Connect With Clients Through Minchi"
        description="Minchi Pro helps professionals connect with individuals and businesses, access authorized client information, submit proposals and manage client engagements."
        path="/who-we-serve/professionals"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Pro for Professionals',
            '/who-we-serve/professionals',
            'Minchi Pro helps professionals connect with clients, access authorized information, submit proposals and manage engagements.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Who We Serve', path: '/who-we-serve/professionals' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Who we serve — Professionals"
        title={<>Connect your expertise with the <span className="gradient-brand-text">businesses that need it.</span></>}
        subtitle="Minchi Pro creates a connection between professionals and individuals or businesses, helping both sides work together through a more organized and connected environment."
        cta={{ label: 'Explore Minchi Pro', to: '/pro' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <PartnershipScene className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Disciplines ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who this is for</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for every professional discipline.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((d, i) => (
              <Reveal key={d.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-5 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <d.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{d.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Two sides ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How Minchi Pro works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                A connection that works both ways.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal delay={1}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50">
                  <UserCheck className="h-5 w-5 text-navy-800" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tightest text-navy-800">For professionals</h3>
                <ul className="mt-6 space-y-3">
                  {forProfessionals.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-navy-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="h-full rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <Users2 className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tightest text-white">For individuals & businesses</h3>
                  <ul className="mt-6 space-y-3">
                    {forClients.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-navy-100">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Organized information ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why it works</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Organized information makes better professional work.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  When client information is organized within the Minchi ecosystem, professionals can review what they are authorized to see, submit estimates with confidence and spend less time chasing documents — and more time on the work that matters.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl bg-navy-800 p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-brand-orange" />
                    <span className="text-sm font-semibold text-white">Authorized by design</span>
                  </div>
                  <p className="mt-3 text-sm text-navy-200 leading-relaxed">
                    Professional engagements and access to information are subject to authorization. MinchiHQ facilitates the connection — professional advice and services remain the responsibility of the relevant professional.
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Inbox, title: 'Receive invitations', body: 'Clients can find and invite you directly.' },
                  { icon: FileText, title: 'Submit proposals', body: 'Send estimates clients can review and accept.' },
                  { icon: ShieldCheck, title: 'Scoped access', body: 'See only the information you are authorized to access.' },
                  { icon: MessageSquare, title: 'Manage engagements', body: 'Handle multiple client relationships in one place.' },
                ].map((f, i) => (
                  <Reveal key={f.title} delay={((i % 2) + 1) as 1 | 2}>
                    <div className="h-full rounded-2xl border border-navy-100 bg-white px-6 py-5 transition-all duration-300 hover:border-navy-200">
                      <f.icon className="h-5 w-5 text-brand-orange" />
                      <h4 className="mt-3 font-display text-base font-semibold text-navy-800">{f.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{f.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Closing CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Bring your expertise to a <span className="gradient-brand-text">connected ecosystem.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/pro"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore Minchi Pro
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Contact MinchiHQ
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
