import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { TurboworksLogo } from '../brand/TurboworksLogo';
import { SERVICES } from '../../data/services';
import { ServiceIcon } from '../ui/ServiceIcon';

const PRIMARY_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Our Approach', to: '/approach' },
  { label: 'Industries', to: '/industries' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesHovered || servicesPinned;

  useEffect(() => {
    setMobileOpen(false);
    setServicesHovered(false);
    setServicesPinned(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesHovered(false);
        setServicesPinned(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesHovered(false);
        setServicesPinned(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-[0_1px_12px_rgba(7,25,46,0.06)] backdrop-blur-md'
          : 'border-b border-slate-200/60 bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" aria-label="Turboworks Home" className="shrink-0">
          <TurboworksLogo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#EDF4FF] text-[#0052CC]'
                  : 'text-[#334155] hover:bg-slate-100 hover:text-[#0B192C]'
              }`
            }
          >
            Home
          </NavLink>

          {/* Services Mega Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesHovered(true)}
            onMouseLeave={() => setServicesHovered(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesPinned((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isServicesActive || servicesOpen
                  ? 'bg-[#EDF4FF] text-[#0052CC]'
                  : 'text-[#334155] hover:bg-slate-100 hover:text-[#0B192C]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 top-full z-50 mt-2 w-[660px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xl shadow-[#07192E]/10"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 px-2 pb-2.5">
                    <span className="font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Core Capabilities
                    </span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0052CC] hover:text-[#0043A8]"
                    >
                      All Services Overview
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F7F9FC]"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0052CC] transition-colors group-hover:border-[#0066FF]/30 group-hover:bg-[#0066FF] group-hover:text-white">
                          <ServiceIcon name={service.icon} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#0B192C] group-hover:text-[#0052CC]">
                            {service.shortTitle}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {service.summary}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EDF4FF] text-[#0052CC]'
                    : 'text-[#334155] hover:bg-slate-100 hover:text-[#0B192C]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact?intent=consultation"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A1E38] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#0052CC]"
          >
            Book Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B192C] hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-1 px-6 py-5">
              <Link
                to="/"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0B192C] hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0B192C] hover:bg-slate-50"
              >
                Services Overview
              </Link>
              <div className="ml-3 space-y-1 border-l border-slate-200 pl-3">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="block rounded-md px-2.5 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#0052CC]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0B192C] hover:bg-slate-50"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3">
                <Link
                  to="/contact?intent=consultation"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0052CC]"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
