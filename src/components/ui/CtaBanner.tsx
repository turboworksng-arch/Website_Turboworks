import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { EnquiryIntentId } from '../../config/company';
import { Reveal } from './Reveal';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryService?: string;
  primaryIntent?: EnquiryIntentId;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow = 'Start a Conversation',
  title = 'Ready to build, automate, or modernise your operations?',
  description = 'Tell us about the operational challenge or initiative in front of your team. We respond within one business day with a clear next step—never a generic sales pitch.',
  primaryLabel = "Let's Talk About Your Project",
  primaryService,
  primaryIntent = 'consultation',
  secondaryLabel = 'Explore Our Services',
  secondaryTo = '/services',
}) => {
  const params = new URLSearchParams();
  if (primaryService) params.set('service', primaryService);
  if (primaryIntent) params.set('intent', primaryIntent);
  const contactHref = params.toString() ? `/contact?${params.toString()}` : '/contact';

  return (
    <section className="relative overflow-hidden bg-[#07192E] py-20 sm:py-24">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#0066FF]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-10 rounded-2xl border border-white/10 bg-[#0D2545]/80 p-8 backdrop-blur-sm sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
                {eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                to={contactHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0052CC] hover:shadow-md"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
