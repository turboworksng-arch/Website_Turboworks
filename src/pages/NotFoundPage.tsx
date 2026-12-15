import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found | Turboworks"
        description="The page you are looking for could not be found."
        path="/404"
      />
      <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-28 text-center">
        <span className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">
          Error 404
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0B192C] sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#475569]">
          The link you followed may have moved or been mistyped. You can return to the homepage or
          explore our core technology services below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A1E38] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0052CC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B192C] hover:border-[#0066FF] hover:text-[#0052CC]"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};
