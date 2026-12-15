import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { COMPANY } from '../config/company';
import { SERVICES, SERVICE_DIVISIONS, getServiceBySlug } from '../data/services';
import { SeoHead } from '../components/seo/SeoHead';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const divisionMeta = SERVICE_DIVISIONS.find((d) => d.id === service.division);
  const sameDivision = SERVICES.filter(
    (item) => item.slug !== service.slug && item.division === service.division
  ).slice(0, 2);
  const crossDivision = SERVICES.filter((item) => item.division !== service.division).slice(0, 1);
  const otherServices = [...sameDivision, ...crossDivision];
  const contactHref = `/contact?service=${service.slug}&intent=${service.defaultIntent}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.seoDescription,
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.domain,
    },
    areaServed: ['NG', 'West Africa', 'Worldwide'],
    url: `${COMPANY.domain}/services/${service.slug}`,
  };

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        jsonLd={serviceJsonLd}
      />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                <span className="text-[#00D4FF]">
                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                </span>
                <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#00D4FF]">
                  {divisionMeta?.code} · Practice {service.number} · {service.accentTag}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                {service.heroHeadline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={contactHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC]"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/approach"
                  className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  How We Deliver
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#0D2545]/80 p-6 lg:col-span-4">
              <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[#00D4FF]">
                Service Proposition
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {service.proposition}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Solved & Proposed Solutions */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Problems */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Challenges We Solve"
                title="Where organisations typically get stuck."
              />
              <ul className="mt-8 space-y-4">
                {service.problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F7F9FC] p-4 text-sm leading-relaxed text-[#334155]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]"
                      aria-hidden="true"
                    />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="What We Deliver"
                title={`How Turboworks executes ${service.shortTitle.toLowerCase()}.`}
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {service.solutions.map((solution, idx) => (
                  <Reveal key={solution.title} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-6">
                      <span className="font-[var(--font-mono)] text-xs font-semibold text-[#0066FF]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-[#0B192C]">
                        {solution.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {solution.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="border-y border-slate-200/80 bg-[#F7F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Value"
            title="Key outcomes you can expect."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6">
                  <CheckCircle2 className="h-5 w-5 text-[#0066FF]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold text-[#0B192C]">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{benefit.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Methodology */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Delivery Process"
            title="Structured execution from discovery to handover."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-6">
                  <span className="font-[var(--font-mono)] text-2xl font-bold text-[#0066FF]">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0B192C]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Ideal Client Profiles */}
      <section className="border-t border-slate-200/80 bg-[#EEF2F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 lg:col-span-6">
              <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                Capabilities &amp; Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">
                Relevant technologies &amp; disciplines
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {service.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-lg border border-slate-200 bg-[#F7F9FC] px-3.5 py-2 text-sm font-medium text-[#0B192C]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 lg:col-span-6">
              <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                Who This Is For
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">Ideal client profiles</h2>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#334155]">
                {service.idealClients.map((profile) => (
                  <li key={profile} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                      aria-hidden="true"
                    />
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions."
            align="center"
          />
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F7F9FC]">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="p-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-bold text-[#0B192C]">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0052CC]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#475569]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200/80 bg-[#F7F9FC] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#0B192C]">Explore complementary practices</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#0066FF]/40 hover:shadow-md"
              >
                <span className="font-[var(--font-mono)] text-xs text-[#0052CC]">
                  {item.number}
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0B192C] group-hover:text-[#0052CC]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow={service.accentTag}
        title={`Ready to explore ${service.shortTitle.toLowerCase()} with Turboworks?`}
        description="Share your goals, timeline, or current operational bottleneck. We will respond within one business day with a structured next step."
        primaryLabel={service.ctaLabel}
        primaryService={service.slug}
        primaryIntent={service.defaultIntent}
      />
    </>
  );
};
