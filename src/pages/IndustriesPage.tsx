import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES, SOLUTION_BLUEPRINTS } from '../data/industries';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/seo/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

export const IndustriesPage: React.FC = () => {
  const getServiceLabel = (slug: string) =>
    SERVICES.find((s) => s.slug === slug)?.shortTitle ?? slug;

  return (
    <>
      <SeoHead
        title="Industries We Serve | Financial Services, Enterprise, Logistics & More | Turboworks"
        description="Explore how Turboworks delivers tailored software, process automation, AI training, and system optimisation across Financial Services, Enterprise Operations, Logistics, Public Sector, Healthcare, Education, and Startups."
        path="/industries"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
              Industries We Serve
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Technology tailored to real operational environments.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every sector carries its own regulatory pressures, customer expectations, and
              workflow bottlenecks. We adapt our engineering and advisory practices to fit your
              industry&apos;s exact realities.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="bg-[#F7F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-8">
                  <div>
                    <span className="inline-block rounded-md bg-[#EDF4FF] px-2.5 py-1 font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#0052CC]">
                      {industry.tag}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#0B192C]">{industry.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {industry.summary}
                    </p>

                    <div className="mt-6 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
                      <div>
                        <h3 className="font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Common Challenges
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#475569]">
                          {industry.challenges.map((c) => (
                            <li key={c} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                          How We Help
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
                          {industry.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]"
                                aria-hidden="true"
                              />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                    <span className="mr-1 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-slate-400">
                      Key Practices:
                    </span>
                    {industry.relevantServices.map((slug) => (
                      <Link
                        key={slug}
                        to={`/services/${slug}`}
                        className="rounded-md border border-slate-200 bg-[#F7F9FC] px-2.5 py-1 text-xs font-medium text-[#0B192C] transition-colors hover:border-[#0066FF]/40 hover:text-[#0052CC]"
                      >
                        {getServiceLabel(slug)}
                      </Link>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Blueprints */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Reference Architectures"
            title="Representative solution blueprints."
            description="Concrete examples of how our engineering and automation patterns address cross-industry operational challenges."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SOLUTION_BLUEPRINTS.map((bp) => (
              <div
                key={bp.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6"
              >
                <div>
                  <span className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-[#0052CC]">
                    {bp.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0B192C]">{bp.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{bp.architecture}</p>
                </div>
                <Link
                  to={`/services/${bp.serviceSlug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
                >
                  Explore practice
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Operating in a specialised sector?"
        description="Tell us about your domain, compliance needs, and systems landscape—we will tailor a practical roadmap."
      />
    </>
  );
};
