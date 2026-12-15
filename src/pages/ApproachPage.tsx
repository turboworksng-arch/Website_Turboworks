import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  DELIVERY_PHASES,
  ENGINEERING_COMMITMENTS,
  ENGAGEMENT_MODELS,
} from '../data/approach';
import { SeoHead } from '../components/seo/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

export const ApproachPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Our Approach & Delivery Methodology | Turboworks"
        description="Discover how Turboworks delivers software, automation, and transformation engagements—from structured discovery and architecture through QA, security, and team enablement."
        path="/approach"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
              Our Approach
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Disciplined execution, radical transparency, and zero guesswork.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Great technology outcomes rarely happen by accident. Our four-stage methodology aligns
              leadership goals, architecture, engineering quality, and workforce adoption from day
              one.
            </p>
          </div>
        </div>
      </section>

      {/* Four-Stage Delivery Lifecycle */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Delivery Lifecycle"
            title="Four structured phases from discovery to lasting impact."
          />

          <div className="mt-12 space-y-6">
            {DELIVERY_PHASES.map((phase, idx) => (
              <Reveal key={phase.number} delay={idx * 0.05}>
                <div className="grid gap-8 rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-7 lg:grid-cols-12 lg:p-9">
                  <div className="lg:col-span-5">
                    <span className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                      {phase.durationHint}
                    </span>
                    <div className="mt-2 flex items-baseline gap-3">
                      <span className="font-[var(--font-mono)] text-3xl font-bold text-[#0066FF]">
                        {phase.number}
                      </span>
                      <h2 className="text-2xl font-bold text-[#0B192C]">{phase.title}</h2>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-base leading-relaxed text-[#475569]">{phase.summary}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {phase.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3.5 text-xs font-medium leading-relaxed text-[#334155]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-y border-slate-200/80 bg-[#EEF2F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Models"
            title="Flexible ways to work with Turboworks."
            description="We structure engagements around your clarity of scope, internal team capacity, and budget rhythm."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <Reveal key={model.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7">
                  <div>
                    <p className="font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                      Best for: {model.bestFor}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-[#0B192C]">{model.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {model.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#334155]">
                      {model.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-2">
                    <Link
                      to="/contact?intent=consultation"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
                    >
                      Discuss this model
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Security Standards */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Quality & Security"
            title="Non-negotiable engineering standards."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {ENGINEERING_COMMITMENTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="flex gap-4 rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF4FF] text-[#0052CC]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B192C]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want a clear scope and roadmap before committing?"
        description="Start with a discovery consultation. We will map your requirements and outline practical options."
        primaryLabel="Book a Discovery Consultation"
      />
    </>
  );
};
