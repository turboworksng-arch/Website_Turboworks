import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { TurboworksLogo } from '../brand/TurboworksLogo';
import { COMPANY } from '../../config/company';
import { getServicesByDivision } from '../../data/services';

export const Footer: React.FC = () => {
  const digitalServices = getServicesByDivision('digital');
  const infraServices = getServicesByDivision('infrastructure');

  return (
    <footer className="border-t border-white/10 bg-[#061325] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <Link to="/" aria-label="Turboworks Home">
              <TurboworksLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              {COMPANY.positioningStatement} Full-spectrum IT infrastructure, hardware supply,
              smart security, custom software, automation, and AI enablement for Nigeria, West
              Africa, and global clients.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-[#00D4FF]">
              {COMPANY.tagline}
            </div>
          </div>

          {/* Division 01 Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Software, Automation &amp; AI
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {digitalServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Division 02 + Company Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Hardware &amp; Infrastructure
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {infraServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Company
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/approach" className="text-slate-400 transition-colors hover:text-white">
                  Approach
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-400 transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <a
                  href={COMPANY.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <span>{COMPANY.contact.locationShort} · Serving Global Clients</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                to="/contact?intent=consultation"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] transition-colors hover:text-white"
              >
                Start a Project Enquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {COMPANY.copyrightYear} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-[var(--font-mono)] text-[0.7rem] text-slate-500">
            {COMPANY.domain.replace('https://', '')} · {COMPANY.legacyTagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
