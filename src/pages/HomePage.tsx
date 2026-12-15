import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Layers3,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../config/company';
import { SERVICE_DIVISIONS, getServicesByDivision } from '../data/services';
import { INDUSTRIES, SOLUTION_BLUEPRINTS } from '../data/industries';
import { DELIVERY_PHASES, ENGINEERING_COMMITMENTS } from '../data/approach';
import { SeoHead, buildOrganizationJsonLd } from '../components/seo/SeoHead';
import { HeroArchitectureVisual } from '../components/home/HeroArchitectureVisual';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

const TRUST_PILLARS = [
  {
    icon: <Layers3 className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Full Code & IP Ownership',
    description: 'Clean, documented architecture built for long-term independence—never vendor lock-in.',
  },
  {
    icon: <Lock className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Security & NDPR Mindset',
    description: 'Role-based access, encrypted data flows, and disciplined privacy governance from day one.',
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Transparent Milestone Delivery',
    description: 'Clear specifications, regular staging reviews, and honest communication at every phase.',
  },
  {
    icon: <Globe2 className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Regional Context, Global Standard',
    description: 'Rooted in Nigeria and West Africa while engineering to international reliability benchmarks.',
  },
];

export const HomePage: React.FC = () => {
  const digitalServices = getServicesByDivision('digital');
  const infraServices = getServicesByDivision('infrastructure');

  return (
    <>
      <SeoHead
        title="Turboworks | Complete Technology, Infrastructure & Software Partner"
        description="Turboworks is a full-spectrum technology and business transformation company delivering enterprise hardware supply, networking & server rooms, smart security systems, custom software, process automation, AI training, and advisory."
        path="/"
        jsonLd={buildOrganizationJsonLd()}
      />

      {/* 1. HERO SECTION — Deep Midnight Navy Anchor */}
      <section className="relative overflow-hidden bg-[#0A1E38] text-white">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75" />
        <div
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#0066FF]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#00D4FF]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#00D4FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" aria-hidden="true" />
                {COMPANY.tagline}
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                {COMPANY.heroHeadline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {COMPANY.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  to="/contact?intent=consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0066FF]/25 transition-all hover:bg-[#0052CC]"
                >
                  Let&apos;s Talk About Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10"
                >
                  Explore Our Services
                </Link>
              </div>

              <p className="mt-8 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400">
                <strong className="font-semibold text-slate-200">
                  {COMPANY.positioningStatement}
                </strong>{' '}
                Serving corporate enterprises, ambitious SMEs, and institutions across Nigeria,
                West Africa, and global markets.
              </p>
            </div>

            {/* Interactive Connected Systems Diagram */}
            <div className="lg:col-span-6">
              <HeroArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED TECHNOLOGY PARTNER & STANDARDS STRIP — Crisp White */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="flex flex-col">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF4FF]">
                    {pillar.icon}
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[#0B192C]">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TWO-DIVISION SERVICES OVERVIEW — Architectural Off-White */}
      <section className="bg-[#F7F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Complete Technology Capabilities"
              title="Two integrated divisions. One accountable turnkey partner."
              description="From physical hardware, structured networks, and smart office security to bespoke software, automation, and AI—Turboworks handles complete IT projects from assessment through long-term support."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0052CC] transition-colors hover:text-[#0043A8]"
            >
              View all 10 services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Turnkey Lifecycle Strip */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['01', 'Assess Needs'],
              ['02', 'Design Solution'],
              ['03', 'Supply Hardware'],
              ['04', 'Install & Cable'],
              ['05', 'Build Software'],
              ['06', 'Support & Scale'],
            ].map(([step, label]) => (
              <div key={step} className="flex items-center gap-2.5 rounded-xl bg-[#F7F9FC] px-3 py-2.5">
                <span className="font-[var(--font-mono)] text-xs font-bold text-[#0066FF]">
                  {step}
                </span>
                <span className="text-xs font-semibold text-[#0B192C]">{label}</span>
              </div>
            ))}
          </div>

          {/* Division 01: Software, Automation & AI (3x2) */}
          <div className="mt-14">
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                  {SERVICE_DIVISIONS[0].code}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-[#0B192C]">
                  {SERVICE_DIVISIONS[0].title}
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#475569]">
                {SERVICE_DIVISIONS[0].description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {digitalServices.map((service, idx) => (
                <Reveal key={service.slug} delay={idx * 0.04}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066FF]/40 hover:shadow-lg hover:shadow-[#07192E]/5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF4FF] text-[#0052CC] transition-colors group-hover:bg-[#0066FF] group-hover:text-white">
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>
                        <span className="font-[var(--font-mono)] text-xs font-medium text-slate-400">
                          {service.number}
                        </span>
                      </div>

                      <p className="mt-5 font-[var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#0052CC]">
                        {service.accentTag}
                      </p>
                      <h4 className="mt-1.5 text-xl font-bold text-[#0B192C] group-hover:text-[#0052CC]">
                        {service.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-sm font-semibold text-[#0B192C] group-hover:text-[#0052CC]">
                      Explore practice
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Division 02: Hardware, Networking & Smart Infrastructure (2x2) */}
          <div className="mt-16">
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                  {SERVICE_DIVISIONS[1].code}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-[#0B192C]">
                  {SERVICE_DIVISIONS[1].title}
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#475569]">
                {SERVICE_DIVISIONS[1].description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {infraServices.map((service, idx) => (
                <Reveal key={service.slug} delay={idx * 0.04}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066FF]/40 hover:shadow-lg hover:shadow-[#07192E]/5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1E38] text-[#00D4FF] transition-colors group-hover:bg-[#0066FF] group-hover:text-white">
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>
                        <span className="font-[var(--font-mono)] text-xs font-medium text-slate-400">
                          {service.number}
                        </span>
                      </div>

                      <p className="mt-5 font-[var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#0052CC]">
                        {service.accentTag}
                      </p>
                      <h4 className="mt-1.5 text-xl font-bold text-[#0B192C] group-hover:text-[#0052CC]">
                        {service.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-sm font-semibold text-[#0B192C] group-hover:text-[#0052CC]">
                      Explore practice
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY TURBOWORKS — Asymmetric Editorial Split on White */}
      <section className="border-y border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Turboworks"
                title="A technology partner, not just a coding vendor."
                description="Most software agencies stop at shipping tickets. We focus on the operational outcome—combining software engineering, workflow redesign, AI enablement, and strategy so your technology actually moves the business."
              />
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6">
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#0052CC]">
                  Our Commitment
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  We do not hide behind jargon, inflated claims, or black-box deliverables. Every
                  client receives clear documentation, transparent milestone reviews, and systems
                  engineered to outlast the initial launch.
                </p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
                >
                  Read our story &amp; standards
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {ENGINEERING_COMMITMENTS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-6">
                    <CheckCircle2 className="h-5 w-5 text-[#0066FF]" aria-hidden="true" />
                    <h3 className="mt-4 text-base font-bold text-[#0B192C]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REFERENCE ARCHITECTURE BLUEPRINTS — Deep Midnight Navy Anchor */}
      <section className="relative overflow-hidden bg-[#07192E] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Solution Blueprints"
            title="How we architect practical business transformation."
            description="Rather than publishing inflated vanity metrics, here are four representative architecture patterns across infrastructure, automation, software, and AI enablement."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SOLUTION_BLUEPRINTS.map((blueprint, idx) => (
              <Reveal key={blueprint.id} delay={idx * 0.07}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#0D2545]/80 p-7">
                  <div>
                    <span className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[#00D4FF]">
                      {blueprint.category}
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                      {blueprint.title}
                    </h3>

                    <div className="mt-5 space-y-4 border-t border-white/10 pt-5 text-sm">
                      <div>
                        <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-slate-400">
                          Operational Challenge
                        </p>
                        <p className="mt-1 leading-relaxed text-slate-300">
                          {blueprint.challenge}
                        </p>
                      </div>
                      <div>
                        <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-slate-400">
                          System Architecture
                        </p>
                        <p className="mt-1 leading-relaxed text-slate-200">
                          {blueprint.architecture}
                        </p>
                      </div>
                      <div>
                        <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-[#00D4FF]">
                          Target Outcome
                        </p>
                        <p className="mt-1 leading-relaxed text-slate-200">
                          {blueprint.targetOutcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <Link
                      to={`/services/${blueprint.serviceSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] transition-colors hover:text-white"
                    >
                      See related service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE — Cool Slate Surface */}
      <section className="bg-[#EEF2F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries"
              title="Built for complex, real-world operating environments."
              description="We tailor our engineering, automation, and advisory work to the regulatory, operational, and commercial realities of each sector."
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
            >
              Explore industry solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6">
                  <div>
                    <span className="inline-block rounded-md bg-[#EDF4FF] px-2.5 py-1 font-[var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#0052CC]">
                      {industry.tag}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#0B192C]">{industry.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {industry.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DELIVERY METHODOLOGY — Crisp White */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="How We Work"
              title="A disciplined four-stage delivery methodology."
              description="Predictable execution requires clarity before code. Every engagement follows a transparent structure from discovery through launch and team enablement."
            />
            <Link
              to="/approach"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
            >
              View full methodology
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PHASES.map((phase, idx) => (
              <Reveal key={phase.number} delay={idx * 0.06}>
                <div className="relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-2xl font-bold text-[#0066FF]">
                      {phase.number}
                    </span>
                    <span className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-slate-400">
                      {phase.durationHint}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B192C]">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{phase.summary}</p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-xs text-[#334155]">
                    {phase.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CONVERSION BANNER */}
      <CtaBanner />
    </>
  );
};
