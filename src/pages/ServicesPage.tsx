import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/seo/SeoHead';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Services | Software, Automation, AI Training & Advisory | Turboworks"
        description="Explore Turboworks' six core technology practices: Custom Software Development, Business Process Automation, IT & AI Training, Technical Staff Outsourcing, System Optimisation, and Technology Strategy."
        path="/services"
      />

      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
              Our Capabilities
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Technology services engineered for measurable business outcomes.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you are building a mission-critical platform, eliminating manual operational
              bottlenecks, preparing your workforce for AI, or scaling engineering capacity, our six
              practices work independently or together as one cohesive transformation partner.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-6 lg:px-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <article className="grid gap-8 rounded-2xl border border-slate-200/90 bg-white p-8 transition-shadow hover:shadow-lg hover:shadow-[#07192E]/5 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4FF] text-[#0052CC]">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                        {service.number} · {service.accentTag}
                      </span>
                      <h2 className="text-2xl font-bold text-[#0B192C]">{service.title}</h2>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {service.proposition}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0A1E38] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC]"
                    >
                      View Service Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${service.slug}&intent=${service.defaultIntent}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B192C] transition-colors hover:border-[#0066FF] hover:text-[#0052CC]"
                    >
                      {service.ctaLabel}
                    </Link>
                  </div>
                </div>

                <div className="grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <h3 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Key Solutions
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                      {service.solutions.map((sol) => (
                        <li key={sol.title} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                            aria-hidden="true"
                          />
                          <span>{sol.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Core Capabilities
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-md border border-slate-200 bg-[#F7F9FC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Not sure which service fits your current challenge?"
        description="Book a focused 30-minute discovery conversation. We will help you clarify priorities, scope options, and the most pragmatic starting point."
        primaryLabel="Book a Discovery Consultation"
        primaryIntent="consultation"
        secondaryLabel="See Our Delivery Approach"
        secondaryTo="/approach"
      />
    </>
  );
};
