import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY, ENQUIRY_INTENTS, type EnquiryIntentId } from '../config/company';
import { SERVICES, SERVICE_DIVISIONS, getServicesByDivision } from '../data/services';
import { submitEnquiry, type EnquiryResponse } from '../services/enquiryApi';
import { SeoHead } from '../components/seo/SeoHead';

interface FormState {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  intent: EnquiryIntentId;
  serviceSlug: string;
  timeline: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const TIMELINE_OPTIONS = [
  'Immediate (within 30 days)',
  'Near-term (1 – 3 months)',
  'Planning phase (3 – 6 months)',
  'Exploring options / Advisory',
];

function isValidIntent(value: string | null): value is EnquiryIntentId {
  return ENQUIRY_INTENTS.some((item) => item.id === value);
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initialIntent = useMemo<EnquiryIntentId>(() => {
    const param = searchParams.get('intent');
    return isValidIntent(param) ? param : 'consultation';
  }, [searchParams]);

  const initialService = useMemo<string>(() => {
    const param = searchParams.get('service');
    return SERVICES.some((s) => s.slug === param) ? (param as string) : 'general';
  }, [searchParams]);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    intent: initialIntent,
    serviceSlug: initialService,
    timeline: TIMELINE_OPTIONS[1],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<EnquiryResponse | null>(null);

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!state.fullName.trim() || state.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!state.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      next.email = 'Please enter a valid business or personal email address.';
    }
    if (!state.company.trim()) {
      next.company = 'Please share your organisation or project name.';
    }
    if (!state.message.trim() || state.message.trim().length < 20) {
      next.message = 'Please provide at least a brief overview (20+ characters) so we can prepare.';
    }
    return next;
  };

  const handleChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitEnquiry({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        phone: form.phone.trim() || undefined,
        intent: form.intent,
        serviceSlug: form.serviceSlug,
        timeline: form.timeline,
        message: form.message.trim(),
        sourcePath: window.location.pathname + window.location.search,
      });
      setConfirmation(response);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Turboworks | Book a Consultation or Request a Proposal"
        description="Start a conversation with Turboworks about custom software development, business process automation, IT & AI training, staff outsourcing, system optimisation, or technology strategy."
        path="/contact"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A1E38] py-20 text-white sm:py-24">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] text-[#00D4FF]">
              Contact Turboworks
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let&apos;s discuss your project or transformation goals.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Share a brief overview of what you are looking to build, automate, optimise, or train
              your team on. Every enquiry is reviewed directly by a senior technical lead.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Direct Channels */}
      <section className="bg-[#F7F9FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Rail */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7">
                <h2 className="text-lg font-bold text-[#0B192C]">Direct Contact</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Prefer to reach out directly? Use the channels below or submit the enquiry brief.
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.contact.email}`}
                        className="font-medium text-[#0B192C] hover:text-[#0052CC]"
                      >
                        {COMPANY.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <a
                        href={COMPANY.contact.phoneHref}
                        className="font-medium text-[#0B192C] hover:text-[#0052CC]"
                      >
                        {COMPANY.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="font-medium text-[#0B192C]">{COMPANY.contact.locationFull}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Response Time
                      </p>
                      <p className="font-medium text-[#0B192C]">{COMPANY.contact.responseSla}</p>
                      <p className="text-xs text-slate-500">{COMPANY.contact.businessHours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-[#0A1E38] p-7 text-white">
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#00D4FF]">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-3 text-sm text-slate-300">
                  <li className="flex gap-2.5">
                    <span className="font-[var(--font-mono)] text-[#00D4FF]">01</span>
                    <span>We review your brief and confirm any clarifying questions.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-[var(--font-mono)] text-[#00D4FF]">02</span>
                    <span>We schedule a focused 30-minute discovery call at your convenience.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-[var(--font-mono)] text-[#00D4FF]">03</span>
                    <span>You receive a clear scope, architecture outline, and delivery plan.</span>
                  </li>
                </ol>
              </div>
            </aside>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-10">
                {confirmation ? (
                  <div className="py-6" role="status" aria-live="polite">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#0B192C]">
                      Enquiry Received — Reference {confirmation.referenceId}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      Thank you, <strong className="text-[#0B192C]">{form.fullName}</strong>.{' '}
                      {confirmation.message}
                    </p>
                    {confirmation.mode === 'preview' && (
                      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
                        <strong>Frontend Preview Mode:</strong> No backend API URL is configured
                        yet (`VITE_API_BASE_URL`). Once your ASP.NET Core API is connected,
                        submissions will route directly to `POST /api/enquiries`.
                      </p>
                    )}
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          setForm((prev) => ({ ...prev, message: '' }));
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B192C] hover:border-[#0066FF] hover:text-[#0052CC]"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[#0B192C]">Project &amp; Consultation Brief</h2>
                      <p className="mt-1 text-sm text-[#475569]">
                        Fields marked with <span className="text-rose-600">*</span> are required.
                      </p>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-[#0B192C]"
                        >
                          Full Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={form.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          placeholder="e.g. Adaobi Okafor"
                          className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 ${
                            errors.fullName
                              ? 'border-rose-400 bg-rose-50/40'
                              : 'border-slate-300 bg-white focus:border-[#0066FF]'
                          }`}
                        />
                        {errors.fullName && (
                          <p id="fullName-error" className="mt-1 text-xs text-rose-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-[#0B192C]">
                          Work Email <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder="name@company.com"
                          className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 ${
                            errors.email
                              ? 'border-rose-400 bg-rose-50/40'
                              : 'border-slate-300 bg-white focus:border-[#0066FF]'
                          }`}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1 text-xs text-rose-600">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-semibold text-[#0B192C]"
                        >
                          Organisation / Company <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? 'company-error' : undefined}
                          placeholder="Company or Institution Name"
                          className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 ${
                            errors.company
                              ? 'border-rose-400 bg-rose-50/40'
                              : 'border-slate-300 bg-white focus:border-[#0066FF]'
                          }`}
                        />
                        {errors.company && (
                          <p id="company-error" className="mt-1 text-xs text-rose-600">
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-[#0B192C]">
                          Phone Number <span className="font-normal text-slate-400">(Optional)</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="+234 ..."
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="intent"
                          className="block text-sm font-semibold text-[#0B192C]"
                        >
                          How Can We Help?
                        </label>
                        <select
                          id="intent"
                          name="intent"
                          value={form.intent}
                          onChange={(e) =>
                            handleChange('intent', e.target.value as EnquiryIntentId)
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0066FF]"
                        >
                          {ENQUIRY_INTENTS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="serviceSlug"
                          className="block text-sm font-semibold text-[#0B192C]"
                        >
                          Primary Service Area
                        </label>
                        <select
                          id="serviceSlug"
                          name="serviceSlug"
                          value={form.serviceSlug}
                          onChange={(e) => handleChange('serviceSlug', e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0066FF]"
                        >
                          <option value="general">Turnkey / Multiple Services</option>
                          {SERVICE_DIVISIONS.map((div) => (
                            <optgroup key={div.id} label={`${div.code} — ${div.shortTitle}`}>
                              {getServicesByDivision(div.id).map((service) => (
                                <option key={service.slug} value={service.slug}>
                                  {service.title}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-sm font-semibold text-[#0B192C]"
                      >
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={form.timeline}
                        onChange={(e) => handleChange('timeline', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0066FF]"
                      >
                        {TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-[#0B192C]"
                      >
                        Project Overview or Goals <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder="Describe the workflow, system, training need, or challenge you would like to address..."
                        className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 ${
                          errors.message
                            ? 'border-rose-400 bg-rose-50/40'
                            : 'border-slate-300 bg-white focus:border-[#0066FF]'
                        }`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1 text-xs text-rose-600">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                      <p className="text-xs text-slate-500">
                        Your details are handled confidentially and never shared with third parties.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0052CC] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Sending Enquiry...
                          </>
                        ) : (
                          <>
                            Send Project Enquiry
                            <Send className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
