/**
 * Centralised Turboworks company configuration.
 * Update contact details, office location, and social URLs here before production launch.
 */
export const COMPANY = {
  name: 'Turboworks',
  legalName: 'Turboworks Technology',
  domain: 'https://turboworks.com.ng',
  tagline: 'Infrastructure. Software. Transformation.',
  legacyTagline: 'Accelerating Business Through Technology.',
  heroHeadline: 'End-to-End Technology, Infrastructure & Intelligent Software.',
  heroSubheadline:
    'From enterprise hardware, structured networking, and smart security systems to custom software, workflow automation, and practical AI—Turboworks is your single accountable technology partner.',
  positioningStatement:
    'Our solutions are built around measurable business outcomes, not just technology.',
  contact: {
    // Placeholder details — update with final verified production channels before launch
    email: 'info@turboworks.com.ng',
    legacyEmailNote: 'info@turboworks.com',
    phoneDisplay: '+234 (0) 800 000 0000',
    phoneHref: 'tel:+2348000000000',
    locationShort: 'Lagos, Nigeria',
    locationFull: 'Victoria Island, Lagos, Nigeria (Serving West Africa & International Clients)',
    businessHours: 'Monday – Friday, 8:30 AM – 5:30 PM WAT',
    responseSla: 'Within 1 business day',
    isPlaceholderContact: true,
  },
  social: {
    linkedin: 'https://www.linkedin.com',
    github: 'https://github.com',
    x: 'https://x.com',
  },
  copyrightYear: 2026,
} as const;

export const ENQUIRY_INTENTS = [
  { id: 'consultation', label: 'Book a Consultation' },
  { id: 'proposal', label: 'Request a Project Proposal' },
  { id: 'hardware', label: 'Request Hardware / Equipment Quote' },
  { id: 'infrastructure', label: 'Book a Site / Infrastructure Assessment' },
  { id: 'automation', label: 'Discuss a Process Automation Project' },
  { id: 'training', label: 'Request IT / AI Training' },
  { id: 'talent', label: 'Hire Technical Talent' },
  { id: 'general', label: 'General Partnership / Other' },
] as const;

export type EnquiryIntentId = (typeof ENQUIRY_INTENTS)[number]['id'];
