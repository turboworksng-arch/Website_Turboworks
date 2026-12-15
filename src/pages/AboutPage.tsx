import React from 'react';
import { CheckCircle2, Compass, Shield, Sparkles, Target } from 'lucide-react';
import { COMPANY } from '../config/company';
import { ENGINEERING_COMMITMENTS } from '../data/approach';
import { SeoHead } from '../components/seo/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/ui/CtaBanner';

const VALUES = [
  {
    icon: <Target className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Outcome Over Output',
    description:
      'Lines of code and slide decks mean nothing if operations stay slow. We measure success by tangible business progress.',
  },
  {
    icon: <Shield className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Engineering Integrity',
    description:
      'We build secure, maintainable systems, communicate risks early, and never fabricate claims or cut corners behind the scenes.',
  },
  {
    icon: <Sparkles className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Practical Innovation',
    description:
      'We adopt AI, cloud, and automation where they create durable operational advantage—never for empty buzzwords.',
  },
  {
    icon: <Compass className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />,
    title: 'Long-Term Partnership',
    description:
      'We design every handover, training session, and codebase so your organisation grows stronger and more capable over time.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Turboworks | Technology & Business Transformation Partner"
        description="Learn about Turboworks—our mission, vision, engineering standards, data protection commitments, and how we partner with organisations across Nigeria, West Africa, and globally."
        path="/about"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
              About Turboworks
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Built to bridge ambitious business goals and world-class engineering.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Turboworks is a complete technology and business transformation company—uniting
              enterprise hardware supply, structured networking, smart security systems, and
              managed IT support with custom software engineering, workflow automation, practical
              AI enablement, and strategic advisory.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story + Mission & Vision */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Story"
                title="Why we started Turboworks."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
                <p>
                  Across Nigeria, West Africa, and global growth markets, capable organisations
                  frequently hit the same wall: they know technology can unlock efficiency and
                  scale, yet too many projects end in fragile codebases, unused software licences,
                  or fragmented manual workarounds.
                </p>
                <p>
                  Turboworks was founded to offer a sharper alternative—a partner that thinks
                  deeply about business operations first, engineers clean and reliable systems
                  second, and equips internal teams to own their transformation long after launch.
                </p>
                <p className="font-medium text-[#0B192C]">
                  {COMPANY.positioningStatement}
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <Reveal>
                <div className="rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-7">
                  <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                    Mission
                  </p>
                  <p className="mt-3 text-lg font-bold leading-snug text-[#0B192C]">
                    To design, build, and optimise intelligent technology systems—and equip the
                    people behind them—so organisations operate with greater speed, clarity, and
                    resilience.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-slate-200/90 bg-[#0A1E38] p-7 text-white">
                  <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#00D4FF]">
                    Vision
                  </p>
                  <p className="mt-3 text-lg font-bold leading-snug text-white">
                    To be a recognised, trusted, and internationally competitive technology
                    transformation partner—setting the benchmark for engineering discipline and
                    practical AI adoption across Africa and beyond.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-slate-200/80 bg-[#F7F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title="The principles that govern every engagement."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF4FF]">
                    {val.icon}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B192C]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality, Security & Leadership Governance */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Standards & Security"
                title="Built for institutional trust."
                description="Whether working with an enterprise operations unit or a fast-moving founder, we apply disciplined engineering and data-protection safeguards."
              />
              <ul className="mt-8 space-y-4">
                {ENGINEERING_COMMITMENTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0066FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#0B192C]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-8">
                <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0052CC]">
                  Leadership &amp; Delivery Oversight
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">
                  Senior technical accountability on every project.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  Turboworks is led by multidisciplinary engineering and business-transformation
                  practitioners committed to direct, hands-on oversight. Clients never get handed
                  off to an unmonitored junior team after discovery—a dedicated technical lead
                  remains accountable from architecture through handover.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-slate-400">
                      Turnkey Scope
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                      Infrastructure, Hardware, Software &amp; AI
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-slate-400">
                      Operating Footprint
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                      Lagos, Nigeria · West Africa · Global
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Looking for a dependable long-term technology partner?"
        description="Let us discuss your upcoming initiative, operational goals, or team capability needs."
      />
    </>
  );
};
