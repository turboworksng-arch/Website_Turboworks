export interface MethodologyPhase {
  number: string;
  title: string;
  durationHint: string;
  summary: string;
  deliverables: string[];
}

export interface EngineeringCommitment {
  title: string;
  description: string;
}

export interface EngagementModel {
  title: string;
  bestFor: string;
  description: string;
  highlights: string[];
}

export const DELIVERY_PHASES: MethodologyPhase[] = [
  {
    number: '01',
    title: 'Discovery & Commercial Alignment',
    durationHint: 'Phase 1',
    summary:
      'Before writing a line of code or selecting tools, we map your operational reality, constraints, and the exact business outcomes that define success.',
    deliverables: [
      'Stakeholder interviews & workflow mapping',
      'Clear problem definition & measurable KPIs',
      'Scope boundaries, risks, and realistic timeline',
    ],
  },
  {
    number: '02',
    title: 'Architecture & Experience Design',
    durationHint: 'Phase 2',
    summary:
      'We design the system architecture, data models, security controls, and user journeys upfront so engineering proceeds with clarity rather than guesswork.',
    deliverables: [
      'System architecture & integration blueprint',
      'Interactive UI/UX flows & design system',
      'Security, data protection, and scalability plan',
    ],
  },
  {
    number: '03',
    title: 'Iterative Engineering & Quality Assurance',
    durationHint: 'Phase 3',
    summary:
      'We build in transparent, reviewable milestones—combining clean modular code, automated testing, and regular staging demos so you always see real progress.',
    deliverables: [
      'Working milestone builds in staging',
      'Automated & manual QA across devices',
      'Performance, accessibility, and security checks',
    ],
  },
  {
    number: '04',
    title: 'Deployment, Enablement & Evolution',
    durationHint: 'Phase 4',
    summary:
      'Launch is the beginning of value, not the end of responsibility. We deploy with monitoring, train your team, and hand over complete documentation.',
    deliverables: [
      'Production rollout & observability setup',
      'Technical documentation & team training',
      'Optional post-launch support & optimisation',
    ],
  },
];

export const ENGINEERING_COMMITMENTS: EngineeringCommitment[] = [
  {
    title: 'Clean Architecture & Zero Lock-In',
    description:
      'Readable, well-structured codebases with clear separation of concerns and documentation so your organisation always owns and understands its technology.',
  },
  {
    title: 'Security & Data Protection Mindset',
    description:
      'Principle of least privilege, encrypted transport, input validation, and NDPR/GDPR-conscious handling of customer and corporate data.',
  },
  {
    title: 'Radical Transparency in Delivery',
    description:
      'Honest timelines, proactive risk communication, and regular milestone demonstrations—no black-box agencies or surprise handovers.',
  },
  {
    title: 'Outcome-Driven Engineering',
    description:
      'Every technical choice is evaluated against operational reliability, maintainability, and measurable business return—not passing hype.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: 'Fixed-Scope Project Delivery',
    bestFor: 'Well-defined builds, audits, and automation pilots',
    description:
      'Clear deliverables, milestone-based sign-off, and predictable budgeting for initiatives with established requirements.',
    highlights: [
      'Defined specification & milestone schedule',
      'Dedicated engineering & QA oversight',
      'Full documentation and source handover',
    ],
  },
  {
    title: 'Dedicated Engineering & Advisory Retainer',
    bestFor: 'Evolving platforms, ongoing automation, and embedded talent',
    description:
      'Continuous monthly capacity with vetted engineers or technical specialists aligned to your internal roadmap and sprint cadence.',
    highlights: [
      'Flexible prioritisation as business needs evolve',
      'Direct integration with your internal teams',
      'Predictable monthly capacity and governance',
    ],
  },
  {
    title: 'Strategy & Enablement Engagements',
    bestFor: 'Digital roadmaps, system audits, and corporate AI/IT training',
    description:
      'High-impact, time-boxed advisory or instructor-led training cohorts that equip leadership and staff with clarity and practical capability.',
    highlights: [
      'Executive-ready recommendations & action plans',
      'Tailored on-site or live virtual training cohorts',
      'Vendor-neutral technical guidance',
    ],
  },
];
