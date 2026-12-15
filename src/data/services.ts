import type { EnquiryIntentId } from '../config/company';

export type ServiceIconName =
  | 'code'
  | 'workflow'
  | 'brain'
  | 'users'
  | 'gauge'
  | 'compass'
  | 'server'
  | 'network'
  | 'wrench'
  | 'cctv';

export type ServiceDivisionId = 'digital' | 'infrastructure';

export interface ServiceDivisionMeta {
  id: ServiceDivisionId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const SERVICE_DIVISIONS: ServiceDivisionMeta[] = [
  {
    id: 'digital',
    code: 'Division 01',
    title: 'Software, Automation & AI Transformation',
    shortTitle: 'Software, Automation & AI',
    description:
      'Bespoke software engineering, intelligent workflow automation, AI workforce training, vetted engineering talent, system optimisation, and technology advisory.',
  },
  {
    id: 'infrastructure',
    code: 'Division 02',
    title: 'Hardware, Networking & Smart Infrastructure',
    shortTitle: 'Hardware, Networking & Smart Systems',
    description:
      'Enterprise computer hardware supply, structured networking & server rooms, systems deployment & IT support, and electronic security & smart office integration.',
  },
];

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  id: string;
  division: ServiceDivisionId;
  number: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconName;
  accentTag: string;
  summary: string;
  heroHeadline: string;
  heroSubheadline: string;
  proposition: string;
  defaultIntent: EnquiryIntentId;
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  problems: string[];
  solutions: ServiceDeliverable[];
  benefits: {
    title: string;
    detail: string;
  }[];
  methodology: {
    step: string;
    title: string;
    description: string;
  }[];
  capabilities: string[];
  idealClients: string[];
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'software-development',
    id: 'software-development',
    division: 'digital',
    number: '01',
    title: 'Custom Software Development',
    shortTitle: 'Software Development',
    icon: 'code',
    accentTag: 'Engineering & Platforms',
    summary:
      'Bespoke web applications, enterprise platforms, APIs, and AI-enabled business systems engineered for reliability and long-term scale.',
    heroHeadline: 'Bespoke Software Engineered Around How Your Business Actually Operates.',
    heroSubheadline:
      'We design and build resilient web platforms, enterprise systems, and API ecosystems that replace fragmented spreadsheets and rigid off-the-shelf tools.',
    proposition:
      'Off-the-shelf software forces your teams to bend their workflows around generic features. Turboworks engineers tailored, maintainable platforms—integrating clean architecture, modern interfaces, and practical AI capabilities—so your software becomes a lasting operational advantage.',
    defaultIntent: 'proposal',
    ctaLabel: 'Request a Software Proposal',
    seoTitle: 'Custom Software Development in Nigeria & Globally | Turboworks',
    seoDescription:
      'Bespoke web applications, enterprise software platforms, APIs, system integrations, and AI-enabled business tools engineered by Turboworks.',
    problems: [
      'Critical business operations trapped in disconnected spreadsheets, manual approvals, and fragile legacy tools.',
      'Off-the-shelf SaaS subscriptions that escalate in cost while still failing to match local regulatory or operational realities.',
      'Unmaintainable codebases delivered without documentation, automated testing, or clear ownership.',
      'Disconnected internal databases and third-party payment, ERP, or CRM platforms that prevent real-time visibility.',
    ],
    solutions: [
      {
        title: 'Enterprise Web & Internal Platforms',
        description:
          'Role-based operational portals, customer dashboards, and multi-tenant platforms built with modern TypeScript, React, and ASP.NET Core / Node backends.',
      },
      {
        title: 'API Architecture & System Integration',
        description:
          'Secure REST and event-driven APIs connecting payment gateways, ERPs, banking rails, identity providers, and legacy databases.',
      },
      {
        title: 'AI-Augmented Application Features',
        description:
          'Practical embedded intelligence—document extraction, semantic search, decision copilots, and anomaly alerts built directly into your workflows.',
      },
      {
        title: 'Legacy Modernisation & Re-Platforming',
        description:
          'Incremental migration of brittle legacy applications into modular, cloud-ready architectures without disrupting daily operations.',
      },
    ],
    benefits: [
      {
        title: 'Built for Ownership',
        detail: 'Clean source code, architectural documentation, and CI/CD pipelines so you never face vendor lock-in.',
      },
      {
        title: 'Faster Operational Decisions',
        detail: 'Unified data models and real-time reporting eliminate hours of manual reconciliation every week.',
      },
      {
        title: 'Security by Design',
        detail: 'Role-based access control, encrypted data flows, and NDPR/GDPR-aligned engineering practices from day one.',
      },
      {
        title: 'Scalable Foundations',
        detail: 'Modular systems designed to grow smoothly from initial launch to high-volume enterprise usage.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Domain & Workflow Discovery',
        description: 'Map operational bottlenecks, user roles, compliance boundaries, and measurable success criteria.',
      },
      {
        step: '02',
        title: 'Architecture & Interactive Prototyping',
        description: 'Define data models, API contracts, and clickable UI flows before writing production code.',
      },
      {
        step: '03',
        title: 'Iterative Engineering & QA',
        description: 'Deliver working milestones in transparent sprints with automated tests and staging reviews.',
      },
      {
        step: '04',
        title: 'Production Launch & Handover',
        description: 'Deploy with observability, runbooks, team training, and optional ongoing support.',
      },
    ],
    capabilities: [
      'React & TypeScript',
      'ASP.NET Core & C#',
      'Node.js & Python',
      'PostgreSQL & SQL Server',
      'REST & Event-Driven APIs',
      'Cloud Architecture (Azure / AWS)',
      'Applied AI & LLM Integration',
      'Automated Testing & CI/CD',
    ],
    idealClients: [
      'Enterprises replacing manual or legacy operational software with unified internal platforms.',
      'Growing SMEs needing customer portals, inventory/finance tools, or multi-branch systems.',
      'Startups building a credible, investor-ready v1 platform on a clean technical foundation.',
      'Institutions digitising service delivery, reporting, and citizen or member workflows.',
    ],
    faqs: [
      {
        question: 'Do we own the source code and intellectual property?',
        answer:
          'Yes. Upon agreed milestone completion, full ownership of the custom codebase, documentation, and deployment artefacts belongs to your organisation.',
      },
      {
        question: 'Can you integrate with our existing ERP, accounting, or payment systems?',
        answer:
          'Yes. Most engagements involve integrating with existing accounting, payment, identity, or ERP platforms via APIs or secure middleware rather than forcing a rip-and-replace.',
      },
      {
        question: 'How do you handle ongoing maintenance after launch?',
        answer:
          'We provide clean handover documentation for your internal team or offer structured post-launch support and evolution retainers depending on your needs.',
      },
    ],
  },
  {
    slug: 'business-process-automation',
    id: 'business-process-automation',
    division: 'digital',
    number: '02',
    title: 'Business Process Automation',
    shortTitle: 'Process Automation',
    icon: 'workflow',
    accentTag: 'Workflow & AI Automation',
    summary:
      'Eliminate repetitive manual work, connect disparate systems, and deploy intelligent AI-assisted workflows that run reliably around the clock.',
    heroHeadline: 'Replace Manual Bottlenecks with Reliable, Automated Operations.',
    heroSubheadline:
      'We audit high-friction operational workflows and implement end-to-end automation—combining API orchestration, rule engines, and practical AI—to save time and reduce human error.',
    proposition:
      'When skilled teams spend hours copying data between emails, PDFs, spreadsheets, and ERPs, growth stalls and error rates climb. Turboworks designs transparent, auditable automations that connect your tools and free your staff for high-value work.',
    defaultIntent: 'automation',
    ctaLabel: 'Discuss an Automation Project',
    seoTitle: 'Business Process & AI Workflow Automation | Turboworks',
    seoDescription:
      'Eliminate repetitive manual tasks, integrate business systems, and deploy AI-powered workflow automation with Turboworks.',
    problems: [
      'Teams spending hours every day re-keying invoices, onboarding forms, or customer requests across multiple tools.',
      'Approval bottlenecks stuck in email threads with zero visibility into turnaround times or status.',
      'Costly reconciliation mistakes caused by manual copy-pasting between finance, operations, and CRM systems.',
      'Inability to scale transaction volume without linearly hiring more back-office staff.',
    ],
    solutions: [
      {
        title: 'Cross-System Workflow Orchestration',
        description:
          'Automated data pipelines syncing CRM, ERP, billing, email, and internal databases with retry logic and audit trails.',
      },
      {
        title: 'Intelligent Document & Data Processing',
        description:
          'AI-assisted extraction and validation for invoices, purchase orders, KYC forms, and operational reports with human-in-the-loop review.',
      },
      {
        title: 'Approval & Notification Engines',
        description:
          'Structured multi-level approval flows for procurement, expense requests, HR onboarding, and client escalations.',
      },
      {
        title: 'Automated Reporting & Executive Alerts',
        description:
          'Scheduled KPI digests, exception monitoring, and real-time operational notifications delivered directly to decision-makers.',
      },
    ],
    benefits: [
      {
        title: 'Reclaimed Team Capacity',
        detail: 'Shift staff away from repetitive clerical tasks toward customer service, sales, and strategic analysis.',
      },
      {
        title: 'Consistent Accuracy',
        detail: 'Deterministic validation rules and audit logs drastically reduce data-entry and billing errors.',
      },
      {
        title: 'Faster Turnaround Times',
        detail: 'Processes that previously took days of email follow-ups complete in minutes with clear SLA tracking.',
      },
      {
        title: 'Controlled Human Oversight',
        detail: 'Critical approvals and exceptions always route to authorised managers rather than operating as a black box.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Workflow Audit & ROI Mapping',
        description: 'Identify the highest-friction manual processes and estimate time and error-reduction impact.',
      },
      {
        step: '02',
        title: 'Process Redesign',
        description: 'Simplify broken steps before automating—never automate unnecessary complexity.',
      },
      {
        step: '03',
        title: 'Automation Build & Guardrails',
        description: 'Implement integrations, error handling, alerting, and human-in-the-loop checkpoints.',
      },
      {
        step: '04',
        title: 'Rollout & Monitoring',
        description: 'Train operational owners and monitor execution health as volume grows.',
      },
    ],
    capabilities: [
      'API & Webhook Orchestration',
      'Intelligent Document Processing',
      'AI Workflow Agents (Guardrailed)',
      'ERP / CRM / Accounting Sync',
      'Approval & Ticketing Pipelines',
      'Scheduled Data & KPI Reporting',
      'Audit Logging & Exception Alerts',
    ],
    idealClients: [
      'Finance, operations, and procurement teams burdened by manual reconciliations and approvals.',
      'Logistics, distribution, and retail businesses managing high order and inventory volumes.',
      'Professional services firms automating client onboarding, compliance checks, and billing.',
      'Organisations looking for practical, high-ROI entry points into AI adoption.',
    ],
    faqs: [
      {
        question: 'Do we need to replace our existing software to automate our workflows?',
        answer:
          'Usually not. We prioritise connecting the tools you already rely on—email, spreadsheets, ERP, CRM, and databases—so you get immediate value without disruptive migrations.',
      },
      {
        question: 'How do you prevent AI or automation errors in sensitive processes?',
        answer:
          'We combine deterministic validation rules with human-in-the-loop approval thresholds and complete audit logs so exceptions are flagged rather than silently processed.',
      },
    ],
  },
  {
    slug: 'ai-and-it-training',
    id: 'ai-and-it-training',
    division: 'digital',
    number: '03',
    title: 'IT & Artificial Intelligence Training',
    shortTitle: 'IT & AI Training',
    icon: 'brain',
    accentTag: 'Capability & AI Enablement',
    summary:
      'Practical, hands-on corporate IT and AI adoption programmes that turn modern technology into everyday productivity across your workforce.',
    heroHeadline: 'Equip Your Workforce to Use Modern Technology & AI Safely and Effectively.',
    heroSubheadline:
      'We deliver structured, hands-on training programmes—from executive AI literacy and workplace productivity to technical engineering upskilling—tailored to real business workflows.',
    proposition:
      'Technology investments underperform when teams lack the confidence or practical skills to adopt them. Turboworks moves beyond abstract theory, delivering role-specific IT and AI workshops grounded in the actual documents, data, and challenges your teams handle every day.',
    defaultIntent: 'training',
    ctaLabel: 'Request a Training Curriculum',
    seoTitle: 'Corporate IT & Artificial Intelligence Training in Nigeria | Turboworks',
    seoDescription:
      'Practical corporate IT training, AI adoption workshops, executive briefings, and technical upskilling programmes delivered by Turboworks.',
    problems: [
      'Employees using consumer AI tools informally without governance, exposing sensitive company data.',
      'Leadership teams struggling to separate genuine AI business opportunities from hype.',
      'Technical and non-technical teams falling behind modern software, data, and cloud practices.',
      'Generic online courses with low completion rates and little translation into day-to-day job performance.',
    ],
    solutions: [
      {
        title: 'Executive AI Strategy & Governance Briefings',
        description:
          'Focused sessions for directors and department heads on AI use-case evaluation, risk, NDPR/data privacy, and adoption roadmaps.',
      },
      {
        title: 'Workplace AI & Productivity Bootcamps',
        description:
          'Hands-on workshops teaching operations, finance, HR, and commercial teams how to use AI tools responsibly for analysis, drafting, and automation.',
      },
      {
        title: 'Software Engineering & Modern IT Upskilling',
        description:
          'Applied technical tracks covering modern web development, APIs, cloud fundamentals, cybersecurity hygiene, and AI-assisted engineering.',
      },
      {
        title: 'Custom Departmental Enablement Programmes',
        description:
          'Bespoke multi-week curricula built around your organisation’s specific software stack, policies, and operational goals.',
      },
    ],
    benefits: [
      {
        title: 'Immediate Workplace Application',
        detail: 'Participants leave with reusable playbooks, prompt frameworks, and templates tailored to their exact roles.',
      },
      {
        title: 'Responsible AI Adoption',
        detail: 'Clear data-hygiene and verification standards reduce leakage and hallucination risks.',
      },
      {
        title: 'Higher Retention & Engagement',
        detail: 'Interactive, instructor-led cohorts (on-site or live virtual) outperform passive video libraries.',
      },
      {
        title: 'Measurable Skill Progression',
        detail: 'Pre- and post-programme assessments give HR and leadership clear visibility into capability gains.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Skills & Role Assessment',
        description: 'Evaluate current digital maturity, department workflows, and leadership objectives.',
      },
      {
        step: '02',
        title: 'Curriculum Customisation',
        description: 'Design practical exercises using realistic scenarios relevant to your industry.',
      },
      {
        step: '03',
        title: 'Interactive Delivery',
        description: 'Run live hands-on workshops (in-person in Lagos/Nigeria or remotely for distributed teams).',
      },
      {
        step: '04',
        title: 'Post-Training Reinforcement',
        description: 'Provide reference playbooks, office-hour Q&As, and an internal adoption checklist.',
      },
    ],
    capabilities: [
      'Executive AI Readiness',
      'Practical Workplace AI',
      'AI Governance & Data Safety',
      'Modern Software Engineering',
      'Data Literacy & Analytics',
      'Cloud & DevOps Foundations',
      'Cybersecurity Awareness',
    ],
    idealClients: [
      'Corporate organisations preparing their workforce for structured AI adoption.',
      'HR and L&D leaders seeking high-impact, instructor-led technical programmes.',
      'Public-sector institutions modernising digital literacy across departments.',
      'Professionals and teams looking to bridge practical IT and AI capability gaps.',
    ],
    faqs: [
      {
        question: 'Can training be delivered both on-site and remotely?',
        answer:
          'Yes. We deliver in-person workshops for teams in Lagos and across Nigeria, as well as live instructor-led virtual cohorts for distributed and international teams.',
      },
      {
        question: 'Do participants need a technical background for AI training?',
        answer:
          'Not for our executive and business-team tracks. We tailor every cohort to the audience—from non-technical managers to experienced software engineers.',
      },
    ],
  },
  {
    slug: 'technical-staff-outsourcing',
    id: 'technical-staff-outsourcing',
    division: 'digital',
    number: '04',
    title: 'Technical Staff Outsourcing',
    shortTitle: 'Staff Outsourcing',
    icon: 'users',
    accentTag: 'Dedicated Engineering Talent',
    summary:
      'Access vetted software engineers, automation specialists, QA analysts, and technical professionals who integrate smoothly into your delivery teams.',
    heroHeadline: 'Scale Your Engineering Capacity Without the Delays of Traditional Hiring.',
    heroSubheadline:
      'We provide thoroughly vetted technical specialists and dedicated delivery pods that embed seamlessly into your workflows, standards, and timelines.',
    proposition:
      'Recruiting, vetting, and retaining skilled technology talent is slow and expensive—especially when critical initiatives cannot wait. Turboworks matches you with dependable engineers and IT specialists backed by structured onboarding and technical oversight.',
    defaultIntent: 'talent',
    ctaLabel: 'Discuss Talent Requirements',
    seoTitle: 'Technical Staff Outsourcing & Dedicated Developers | Turboworks',
    seoDescription:
      'Hire vetted software developers, QA engineers, data specialists, and dedicated technical teams through Turboworks staff outsourcing.',
    problems: [
      'Months-long hiring cycles delaying critical product launches and internal digital initiatives.',
      'High recruitment risk when non-technical teams struggle to evaluate engineering depth.',
      'Temporary project surges that require senior expertise without permanent full-time payroll overhead.',
      'Remote contractors who lack accountability, communication discipline, or alignment with team standards.',
    ],
    solutions: [
      {
        title: 'Embedded Staff Augmentation',
        description:
          'Individual frontend, backend, full-stack, QA, or DevOps specialists working directly alongside your internal engineering team.',
      },
      {
        title: 'Dedicated Delivery Pods',
        description:
          'Cross-functional mini-teams (engineering + QA + technical lead) aligned to deliver a defined roadmap or product stream.',
      },
      {
        title: 'Specialist Advisory & Interim Roles',
        description:
          'Targeted access to solution architects, automation engineers, or technical project managers during pivotal transitions.',
      },
      {
        title: 'Structured Onboarding & Performance Governance',
        description:
          'Clear KPIs, sprint cadence alignment, regular check-ins, and continuity planning managed by Turboworks.',
      },
    ],
    benefits: [
      {
        title: 'Faster Time-to-Impact',
        detail: 'Move from role definition to productive team contribution in weeks rather than quarters.',
      },
      {
        title: 'Rigorous Technical Vetting',
        detail: 'Candidates are evaluated on real-world architecture, code quality, problem-solving, and communication.',
      },
      {
        title: 'Flexible Scaling',
        detail: 'Expand or adjust team composition cleanly as project phases evolve.',
      },
      {
        title: 'Time-Zone & Culture Alignment',
        detail: 'WAT (UTC+1) overlap works seamlessly with West Africa, Europe, the UK, and North American mornings.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Role & Stack Calibration',
        description: 'Define technical stack, seniority, collaboration cadence, and domain expectations.',
      },
      {
        step: '02',
        title: 'Technical Screening & Shortlisting',
        description: 'Present a concise shortlist of thoroughly assessed candidates matched to your brief.',
      },
      {
        step: '03',
        title: 'Client Interviews & Selection',
        description: 'You meet and approve every specialist before onboarding begins.',
      },
      {
        step: '04',
        title: 'Integrated Onboarding & Support',
        description: 'Ensure smooth tool access, delivery alignment, and ongoing engagement reviews.',
      },
    ],
    capabilities: [
      'Frontend & React/TypeScript Engineers',
      'Backend (.NET / Node / Python) Engineers',
      'Full-Stack Developers',
      'QA & Test Automation Engineers',
      'Cloud & DevOps Specialists',
      'Data & Automation Analysts',
      'Technical Project Managers',
    ],
    idealClients: [
      'Enterprises accelerating internal digital transformation backlogs.',
      'Technology companies and startups scaling product engineering capacity cost-effectively.',
      'International organisations seeking high-calibre engineering talent in the WAT/CET time zone.',
      'Businesses needing specialist skills for defined modernisation or integration initiatives.',
    ],
    faqs: [
      {
        question: 'Do we interview and approve the specialists before they join?',
        answer:
          'Always. We handle sourcing and rigorous technical pre-screening, and you make the final selection after interviewing shortlisted candidates.',
      },
      {
        question: 'How do outsourced specialists work with our internal team?',
        answer:
          'They join your existing communication channels, repositories, and sprint ceremonies—operating as integrated members of your team under NDA and your security policies.',
      },
    ],
  },
  {
    slug: 'system-optimisation',
    id: 'system-optimisation',
    division: 'digital',
    number: '05',
    title: 'System Optimisation & Performance Engineering',
    shortTitle: 'System Optimisation',
    icon: 'gauge',
    accentTag: 'Performance & Reliability',
    summary:
      'Diagnose bottlenecks, harden security, cut infrastructure waste, and elevate the speed and reliability of your existing software systems.',
    heroHeadline: 'Make Your Existing Systems Faster, Safer, and Built to Handle Peak Demand.',
    heroSubheadline:
      'We audit slow, fragile, or costly applications—identifying root causes across code, databases, and cloud infrastructure—and engineer measurable performance and reliability gains.',
    proposition:
      'Slow applications lose customers, frustrate staff, and silently inflate cloud bills. Before assuming you need a full rewrite, Turboworks conducts deep technical diagnostics to stabilise, accelerate, and secure the systems your business already depends on.',
    defaultIntent: 'consultation',
    ctaLabel: 'Book a System Audit',
    seoTitle: 'System Optimisation & Performance Engineering | Turboworks',
    seoDescription:
      'Improve application speed, database scalability, system reliability, security posture, and cloud efficiency with Turboworks.',
    problems: [
      'Customer-facing apps or internal portals that crawl or time out during peak business hours.',
      'Recurring downtime, unexplained crashes, and firefighting cycles with no clear observability.',
      'Escalating cloud or hosting costs driven by inefficient queries and unoptimised architecture.',
      'Security vulnerabilities, outdated dependencies, and weak access controls creating operational risk.',
    ],
    solutions: [
      {
        title: 'End-to-End Performance Audits',
        description:
          'Deep profiling across frontend rendering, API latency, database query plans, caching layers, and network bottlenecks.',
      },
      {
        title: 'Database & Query Optimisation',
        description:
          'Indexing strategy, schema tuning, query refactoring, and read/write scaling to eliminate data-layer slowdowns.',
      },
      {
        title: 'Reliability, Observability & Security Hardening',
        description:
          'Structured logging, health monitoring, automated backups, dependency patching, and OWASP-aligned security reviews.',
      },
      {
        title: 'Cloud Efficiency & Cost Right-Sizing',
        description:
          'Eliminate over-provisioned compute and storage waste while improving resilience and deployment predictability.',
      },
    ],
    benefits: [
      {
        title: 'Improved User & Customer Experience',
        detail: 'Faster page loads and responsive workflows directly improve conversion and staff productivity.',
      },
      {
        title: 'Reduced Downtime Risk',
        detail: 'Proactive monitoring and resilient architecture prevent costly service interruptions.',
      },
      {
        title: 'Lower Infrastructure Waste',
        detail: 'Efficient code and right-sized cloud resources often pay for the optimisation engagement itself.',
      },
      {
        title: 'Extended Asset Lifespan',
        detail: 'Targeted refactoring unlocks years of additional value without an unnecessary full rebuild.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Baseline Profiling & Diagnostics',
        description: 'Measure real latency, error rates, resource utilisation, and security posture.',
      },
      {
        step: '02',
        title: 'Prioritised Remediation Plan',
        description: 'Rank fixes by business impact, risk reduction, and engineering effort.',
      },
      {
        step: '03',
        title: 'Targeted Optimisation & Hardening',
        description: 'Execute code, database, caching, and infrastructure improvements safely with regression checks.',
      },
      {
        step: '04',
        title: 'Benchmark Verification & Monitoring',
        description: 'Validate before/after metrics and leave dashboards in place to sustain gains.',
      },
    ],
    capabilities: [
      'Application & Frontend Profiling',
      'SQL / Database Tuning',
      'Caching & Queue Architecture',
      'Security & OWASP Hardening',
      'Observability & Alerting',
      'Load & Stress Testing',
      'Cloud Cost Optimisation',
    ],
    idealClients: [
      'Organisations experiencing slowdowns, timeouts, or reliability incidents in production.',
      'Growing platforms preparing for higher transaction volumes or regional expansion.',
      'Enterprises facing rising cloud infrastructure bills without clear visibility into drivers.',
      'Leadership teams wanting an independent technical health check before major investments.',
    ],
    faqs: [
      {
        question: 'Can you audit a system built by another vendor or previous team?',
        answer:
          'Yes. Independent technical audits and rescue optimisations are a core part of this practice—we deliver an objective findings report and a pragmatic action plan.',
      },
      {
        question: 'Will optimisation require taking our systems offline?',
        answer:
          'We design improvements for minimal or zero downtime, validating changes in staging environments before rolling them out incrementally to production.',
      },
    ],
  },
  {
    slug: 'technology-strategy',
    id: 'technology-strategy',
    division: 'digital',
    number: '06',
    title: 'Technology Strategy & Business Development',
    shortTitle: 'Technology Strategy',
    icon: 'compass',
    accentTag: 'Advisory & Transformation',
    summary:
      'Align technology investments with commercial growth—through digital transformation roadmaps, architecture advisory, and vendor evaluation.',
    heroHeadline: 'Turn Technology Decisions into Clear Commercial Advantage.',
    heroSubheadline:
      'We partner with founders, executives, and transformation leaders to build realistic digital roadmaps, evaluate build-vs-buy choices, and align systems with revenue and growth goals.',
    proposition:
      'Buying tools without a cohesive strategy leads to disconnected systems and wasted budgets. Turboworks bridges the gap between boardroom objectives and engineering reality—giving leadership clear, vendor-neutral guidance on what to build, buy, automate, and prioritise.',
    defaultIntent: 'consultation',
    ctaLabel: 'Book a Strategy Consultation',
    seoTitle: 'Technology Strategy & Digital Transformation Consulting | Turboworks',
    seoDescription:
      'Digital transformation roadmaps, build-vs-buy advisory, technology due diligence, and growth-aligned IT consulting by Turboworks.',
    problems: [
      'Fragmented technology spending across departments with no unified architecture or measurable ROI.',
      'Uncertainty around where AI, automation, or custom software actually make commercial sense.',
      'High-stakes build-vs-buy and vendor selection decisions made without independent technical guidance.',
      'Digital initiatives that stall between strategy decks and real operational execution.',
    ],
    solutions: [
      {
        title: 'Digital Transformation Roadmaps',
        description:
          'Phased 6-to-24-month execution plans linking business priorities, budget realities, and measurable milestones.',
      },
      {
        title: 'Build-vs-Buy & Vendor Evaluation',
        description:
          'Objective technical and total-cost-of-ownership assessments so you choose the right platforms and partners.',
      },
      {
        title: 'AI & Modernisation Readiness Assessments',
        description:
          'Practical evaluation of your data maturity, workflow candidates, and governance prerequisites before committing capital.',
      },
      {
        title: 'Product & Commercial Technology Advisory',
        description:
          'Helping leadership shape digital products, new revenue channels, and technical partnerships for market expansion.',
      },
    ],
    benefits: [
      {
        title: 'Smarter Capital Allocation',
        detail: 'Focus budgets on initiatives with clear operational and revenue returns.',
      },
      {
        title: 'Vendor-Neutral Objectivity',
        detail: 'Recommendations grounded in your business context—not software commissions.',
      },
      {
        title: 'Executive-to-Engineering Clarity',
        detail: 'Concrete specifications and phased roadmaps that technical teams can actually execute.',
      },
      {
        title: 'De-Risked Transformation',
        detail: 'Identify architectural, regulatory, and adoption risks before committing to multi-month builds.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Commercial & Operational Discovery',
        description: 'Align on growth targets, operational constraints, competitive pressures, and current capabilities.',
      },
      {
        step: '02',
        title: 'Current-State Systems Assessment',
        description: 'Review existing platforms, data flows, team structure, and recurring friction points.',
      },
      {
        step: '03',
        title: 'Target Architecture & Roadmap',
        description: 'Deliver a sequenced plan with quick wins, foundational upgrades, and clear ownership.',
      },
      {
        step: '04',
        title: 'Execution Governance',
        description: 'Stay available as an advisory partner—or transition seamlessly into delivery with Turboworks.',
      },
    ],
    capabilities: [
      'Digital Transformation Strategy',
      'Enterprise & Solution Architecture',
      'Build-vs-Buy Analysis',
      'AI Adoption Roadmaps',
      'Technical Due Diligence',
      'Product Discovery & Scoping',
      'IT Governance & Vendor Advisory',
    ],
    idealClients: [
      'CEOs, COOs, and Managing Directors planning digital modernisation or market expansion.',
      'Growing businesses outgrowing their initial tools and needing a scalable systems blueprint.',
      'Founders shaping a digital product strategy before committing engineering capital.',
      'Institutions aligning multi-department technology upgrades with long-term service goals.',
    ],
    faqs: [
      {
        question: 'Can we engage Turboworks for strategy alone without committing to a development build?',
        answer:
          'Yes. Our advisory engagements stand on their own—you receive actionable roadmaps and specifications you can execute internally, with another vendor, or with Turboworks.',
      },
      {
        question: 'How long does a typical technology strategy engagement take?',
        answer:
          'Focused assessments and roadmaps typically run 2 to 6 weeks depending on organisational complexity and the number of systems involved.',
      },
    ],
  },
  {
    slug: 'hardware-supply',
    id: 'hardware-supply',
    division: 'infrastructure',
    number: '07',
    title: 'Computer Hardware & Enterprise Equipment Supply',
    shortTitle: 'Hardware & Equipment Supply',
    icon: 'server',
    accentTag: 'Procurement & Enterprise Hardware',
    summary:
      'Reliable procurement and supply of business laptops, desktops, servers, storage, printers, UPS power protection, and genuine IT accessories.',
    heroHeadline: 'Dependable Enterprise Hardware Sourced, Verified, and Ready for Work.',
    heroSubheadline:
      'We supply business-grade computers, servers, backup storage, peripherals, and power protection—backed by honest sizing advice and genuine OEM warranty support.',
    proposition:
      'Poorly specified or grey-market IT equipment leads to frequent downtime, wasted budgets, and compatibility headaches. Turboworks handles end-to-end hardware specification, procurement, delivery, and lifecycle planning so your teams receive reliable equipment matched to their real workloads.',
    defaultIntent: 'hardware',
    ctaLabel: 'Request a Hardware Quote',
    seoTitle: 'Enterprise Computer Hardware & IT Equipment Supply in Nigeria | Turboworks',
    seoDescription:
      'Business laptops, desktops, enterprise servers, storage, printers, UPS power protection, and IT hardware procurement across Nigeria and West Africa.',
    problems: [
      'Counterfeit, refurbished-as-new, or incompatible hardware sourced from unverified vendors.',
      'Under-specified computers and servers that bottleneck staff productivity within months.',
      'Frequent power fluctuations damaging unprotected workstations, switches, and storage.',
      'Fragmented purchasing across multiple suppliers with no unified warranty or asset tracking.',
    ],
    solutions: [
      {
        title: 'Business Workstations, Desktops & Laptops',
        description:
          'Role-matched corporate laptops, engineering workstations, and office desktops sourced to consistent enterprise standards.',
      },
      {
        title: 'Servers, Storage & Backup Equipment',
        description:
          'Rack and tower servers, NAS/SAN storage arrays, and automated local/hybrid backup appliances sized for growth.',
      },
      {
        title: 'Printers, Scanners & Office Peripherals',
        description:
          'High-duty enterprise multifunction printers, document scanners, monitors, docking stations, and genuine consumables.',
      },
      {
        title: 'UPS, Power Protection & Accessories',
        description:
          'Online and line-interactive UPS systems, surge protection, rack PDUs, and power resilience accessories built for local grid realities.',
      },
    ],
    benefits: [
      {
        title: 'Right-Sized Specifications',
        detail: 'We match hardware specs to actual departmental workloads so you neither overpay nor under-provision.',
      },
      {
        title: 'Verified Genuine Supply',
        detail: 'Transparent sourcing with verifiable serial numbers and clear manufacturer warranty coverage.',
      },
      {
        title: 'Turnkey Procurement to Desk',
        detail: 'Combine hardware supply seamlessly with our imaging, networking, and installation teams.',
      },
      {
        title: 'Power-Resilient Planning',
        detail: 'Every workstation and server deployment accounts for UPS protection and power continuity.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Workload & Inventory Audit',
        description: 'Assess staff roles, software requirements, and existing hardware lifecycle.',
      },
      {
        step: '02',
        title: 'Specification & Transparent Quoting',
        description: 'Present clear bill-of-materials options balancing performance, durability, and budget.',
      },
      {
        step: '03',
        title: 'Sourcing & Pre-Delivery Inspection',
        description: 'Verify hardware authenticity, serial logs, and optional pre-staging before dispatch.',
      },
      {
        step: '04',
        title: 'Delivery, Handover & Support',
        description: 'Deliver on schedule with warranty documentation and optional full on-site deployment.',
      },
    ],
    capabilities: [
      'Corporate Laptops & Desktops',
      'Rack & Tower Servers',
      'NAS / SAN & Backup Storage',
      'Enterprise Printers & Scanners',
      'UPS & Power Protection',
      'Workstation Peripherals',
      'Bulk Institutional Procurement',
    ],
    idealClients: [
      'Corporate offices equipping new branches, departments, or hybrid teams.',
      'Schools, hospitals, and public institutions executing bulk IT procurement tenders.',
      'Growing SMEs standardising staff workstations and server room power protection.',
      'Organisations seeking one accountable vendor for both hardware supply and installation.',
    ],
    faqs: [
      {
        question: 'Can you supply hardware alongside installation and software setup?',
        answer:
          'Yes. Most clients pair hardware procurement with our Systems Installation & Support team so devices arrive pre-configured, networked, and ready for immediate use.',
      },
      {
        question: 'Do you handle both small office orders and bulk institutional procurement?',
        answer:
          'Yes. We support everything from targeted executive/server upgrades to multi-department corporate and institutional hardware rollouts.',
      },
    ],
  },
  {
    slug: 'networking-infrastructure',
    id: 'networking-infrastructure',
    division: 'infrastructure',
    number: '08',
    title: 'Networking & IT Infrastructure',
    shortTitle: 'Networking & Infrastructure',
    icon: 'network',
    accentTag: 'Connectivity & Server Rooms',
    summary:
      'Enterprise LAN, WAN, and Wi-Fi networks, structured cabling, fibre optics, firewalls, and clean server room / data centre infrastructure.',
    heroHeadline: 'Fast, Secure, Structured Networks Built for Uninterrupted Operations.',
    heroSubheadline:
      'We design, cable, configure, and maintain enterprise LAN/WAN/Wi-Fi networks, firewalls, fibre backbones, and organised server rooms that eliminate dead zones and downtime.',
    proposition:
      'Every cloud app, VoIP call, ERP transaction, and security camera depends on the physical network underneath it. Turboworks engineers clean, documented, high-availability network infrastructure—from structured cabling and enterprise Wi-Fi to perimeter security and server racks.',
    defaultIntent: 'infrastructure',
    ctaLabel: 'Book a Network Site Assessment',
    seoTitle: 'Enterprise Networking, Structured Cabling & Server Room Infrastructure | Turboworks',
    seoDescription:
      'LAN, WAN, enterprise Wi-Fi, routers, switches, firewalls, structured cabling, fibre optics, and server room installation in Nigeria by Turboworks.',
    problems: [
      'Unreliable Wi-Fi dead zones, dropped video calls, and slow internal file transfers.',
      'Tangled, unlabelled cabling closets where troubleshooting a single fault takes hours.',
      'Flat, unsegmented networks exposing corporate finance systems to guest or IoT devices.',
      'Overheating or poorly organised server rooms lacking proper airflow, racks, and UPS backup.',
    ],
    solutions: [
      {
        title: 'LAN, WAN & Enterprise Wi-Fi Design',
        description:
          'High-density wireless coverage, VLAN segmentation, multi-ISP failover, and seamless roaming across offices and campuses.',
      },
      {
        title: 'Routers, Switches & Next-Gen Firewalls',
        description:
          'Managed switching, perimeter firewall hardening, secure site-to-site VPNs, and remote-work access controls.',
      },
      {
        title: 'Structured Cabling & Fibre Optics',
        description:
          'Neat, standards-compliant Cat6/Cat6A cabling, patch panels, fibre optic backbones, cable labelling, and certification testing.',
      },
      {
        title: 'Server Rooms & Data Centre Infrastructure',
        description:
          'Network cabinet & server rack dressing, power distribution, environmental planning, and clean physical documentation.',
      },
    ],
    benefits: [
      {
        title: 'Predictable Connectivity',
        detail: 'Engineered coverage and multi-link failover keep teams online during critical operations.',
      },
      {
        title: 'Stronger Network Security',
        detail: 'Segmented VLANs (corporate, guest, CCTV, servers) and firewall rules contain threats cleanly.',
      },
      {
        title: 'Clean, Maintainable Documentation',
        detail: 'Every port, patch panel, and network diagram is labelled and handed over for effortless upkeep.',
      },
      {
        title: 'Built for Future Expansion',
        detail: 'Structured cabling and modular switching scale smoothly as headcount and bandwidth grow.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Physical Site Survey & RF Mapping',
        description: 'Inspect floor plans, cabling pathways, power availability, and wireless interference.',
      },
      {
        step: '02',
        title: 'Topology & Bill of Materials Design',
        description: 'Architect logical VLANs, redundancy, firewall policies, and cabling layouts.',
      },
      {
        step: '03',
        title: 'Structured Installation & Configuration',
        description: 'Execute neat cabling, rack dressing, switch/firewall setup, and fibre termination.',
      },
      {
        step: '04',
        title: 'Testing, Labelling & Handover',
        description: 'Validate throughput, failover, and port mapping with full as-built documentation.',
      },
    ],
    capabilities: [
      'LAN / WAN Architecture',
      'Enterprise Wi-Fi & Roaming',
      'Routers, Switches & VLANs',
      'Firewalls & Site-to-Site VPN',
      'Cat6 / Cat6A Structured Cabling',
      'Fibre Optic Backbones',
      'Server Room & Rack Buildouts',
    ],
    idealClients: [
      'Organisations moving into new office spaces or expanding across multiple floors/branches.',
      'Enterprises replacing unstable consumer routers with secure managed network infrastructure.',
      'Hotels, schools, hospitals, and commercial complexes requiring reliable high-density Wi-Fi.',
      'Businesses upgrading messy server closets into clean, resilient server rooms.',
    ],
    faqs: [
      {
        question: 'Can you clean up and document an existing messy network without full downtime?',
        answer:
          'Yes. We schedule rack re-dressing, switch migrations, and firewall cutovers during agreed off-peak or weekend maintenance windows to minimise operational disruption.',
      },
      {
        question: 'Do you provide ongoing network monitoring and maintenance after installation?',
        answer:
          'Yes. We offer optional managed maintenance agreements covering firmware updates, health checks, and rapid fault resolution.',
      },
    ],
  },
  {
    slug: 'systems-installation-support',
    id: 'systems-installation-support',
    division: 'infrastructure',
    number: '09',
    title: 'Systems Installation, Deployment & IT Support',
    shortTitle: 'Systems Installation & Support',
    icon: 'wrench',
    accentTag: 'Deployment & Managed IT',
    summary:
      'End-to-end workstation and server deployment, operating system & application rollout, hardware maintenance, and dependable ongoing IT support.',
    heroHeadline: 'Smooth System Rollouts and Responsive IT Support That Keep Teams Productive.',
    heroSubheadline:
      'We handle computer deployment, server installation and administration, OS and software rollouts, hardware maintenance, and structured technical support.',
    proposition:
      'Buying hardware and software is only half the job—poorly configured machines, inconsistent security settings, and slow IT troubleshooting drain hours across your entire organisation. Turboworks provides disciplined deployment and responsive managed IT support.',
    defaultIntent: 'infrastructure',
    ctaLabel: 'Discuss IT Support & Deployment',
    seoTitle: 'IT Systems Installation, Server Deployment & Technical Support | Turboworks',
    seoDescription:
      'Computer deployment, server installation and administration, OS & application rollout, hardware repair, and managed IT support services by Turboworks.',
    problems: [
      'New staff waiting days for laptops, email accounts, printers, and business apps to be configured.',
      'Inconsistent workstation security, missing backups, and unpatched operating systems.',
      'Servers running without proactive administration, monitoring, or disaster-recovery discipline.',
      'Operational slowdowns caused by reactive, ad-hoc IT repairs with no clear accountability.',
    ],
    solutions: [
      {
        title: 'Workstation Deployment & Standardisation',
        description:
          'Standardised imaging, user account setup, printer mapping, endpoint protection, and productivity suite configuration.',
      },
      {
        title: 'Server Installation & Administration',
        description:
          'Windows Server and Linux setup, Active Directory / identity management, file shares, virtualisation, and backup scheduling.',
      },
      {
        title: 'OS & Business Application Rollout',
        description:
          'Coordinated deployment of operating systems, Microsoft 365 / Google Workspace, ERP clients, and line-of-business software.',
      },
      {
        title: 'Hardware Maintenance & Managed IT Support',
        description:
          'Preventive maintenance, diagnostics, component repairs, and responsive remote/on-site helpdesk support.',
      },
    ],
    benefits: [
      {
        title: 'Day-One Staff Readiness',
        detail: 'Standardised device provisioning gets new hires and departments productive immediately.',
      },
      {
        title: 'Fewer Recurring Outages',
        detail: 'Proactive patching, backup checks, and preventive hardware maintenance catch faults early.',
      },
      {
        title: 'Predictable IT Operations',
        detail: 'Structured ticketing, clear escalation paths, and documented asset inventories.',
      },
      {
        title: 'Unified Software & Hardware Support',
        detail: 'No finger-pointing between hardware vendors and software teams—one partner resolves the issue.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Environment & Asset Baseline',
        description: 'Document existing devices, servers, licences, user roles, and recurring support issues.',
      },
      {
        step: '02',
        title: 'Standardisation & Rollout Plan',
        description: 'Define security baselines, backup schedules, and phased deployment windows.',
      },
      {
        step: '03',
        title: 'Hands-On Deployment & Configuration',
        description: 'Install, configure, test, and verify every workstation, server, and peripheral.',
      },
      {
        step: '04',
        title: 'Ongoing Support & Preventive Care',
        description: 'Provide remote/on-site support, routine health checks, and clear reporting.',
      },
    ],
    capabilities: [
      'Workstation & Laptop Provisioning',
      'Windows & Linux Server Admin',
      'Active Directory & Identity Setup',
      'OS & Enterprise App Rollout',
      'Backup & Recovery Configuration',
      'Hardware Diagnostics & Maintenance',
      'Remote & On-Site IT Support',
    ],
    idealClients: [
      'Growing SMEs without a full internal IT operations department.',
      'Enterprises rolling out new branches, computer labs, or company-wide device refreshes.',
      'Organisations needing dependable server administration and backup governance.',
      'Teams seeking outsourced technical support backed by clear service standards.',
    ],
    faqs: [
      {
        question: 'Can you provide ongoing monthly IT support for our office?',
        answer:
          'Yes. We offer structured monthly IT support retainers combining remote helpdesk assistance, scheduled on-site maintenance visits, and server/backup health checks.',
      },
      {
        question: 'Can you support equipment we purchased previously from another vendor?',
        answer:
          'Yes. Following an initial environment audit, we can maintain, standardise, and support your existing computers, servers, and peripherals.',
      },
    ],
  },
  {
    slug: 'electronic-smart-systems',
    id: 'electronic-smart-systems',
    division: 'infrastructure',
    number: '10',
    title: 'Electronic Security & Smart Systems',
    shortTitle: 'Electronic & Smart Systems',
    icon: 'cctv',
    accentTag: 'Security & Smart Facilities',
    summary:
      'IP CCTV surveillance, biometric & card access control, smart office technologies, electronic security infrastructure, and full commissioning.',
    heroHeadline: 'Intelligent Security and Smart Office Infrastructure Engineered for Control.',
    heroSubheadline:
      'We design, supply, install, and commission IP video surveillance, biometric access control, and smart building systems—seamlessly integrated with your corporate network.',
    proposition:
      'Modern physical security and smart workplace systems are networked IT systems. Treating them as isolated electrical add-ons creates blind spots and security vulnerabilities. Turboworks engineers reliable, integrated electronic security and smart office infrastructure with clean commissioning and training.',
    defaultIntent: 'infrastructure',
    ctaLabel: 'Book a Security & Smart Systems Audit',
    seoTitle: 'Office CCTV, Biometric Access Control & Smart Building Systems | Turboworks',
    seoDescription:
      'IP CCTV video surveillance, biometric access control, smart office automation, electronic security infrastructure, and commissioning by Turboworks.',
    problems: [
      'Low-resolution or poorly positioned cameras that fail to capture clear evidence when incidents occur.',
      'Uncontrolled entry to server rooms, finance offices, warehouses, and restricted workspaces.',
      'Security systems disconnected from backup power, leaving facilities blind during outages.',
      'Clunky multi-app installations delivered without user training, mobile viewing, or maintenance support.',
    ],
    solutions: [
      {
        title: 'IP CCTV & Video Surveillance Systems',
        description:
          'High-definition indoor/outdoor IP cameras, NVR storage sizing, remote authorised viewing, and night-vision coverage.',
      },
      {
        title: 'Biometric & Access Control Systems',
        description:
          'Fingerprint, facial, RFID card, and PIN door access controllers—plus time-and-attendance integration for staff.',
      },
      {
        title: 'Smart Office & Building Technologies',
        description:
          'Conference room AV, smart lighting/climate controls, intercoms, and connected workplace automation.',
      },
      {
        title: 'Electronic Security Integration & Commissioning',
        description:
          'Dedicated security VLAN isolation, UPS backup integration, rigorous acceptance testing, and operator handover.',
      },
    ],
    benefits: [
      {
        title: '24/7 Visibility & Accountability',
        detail: 'Crystal-clear coverage and access logs across offices, warehouses, and sensitive rooms.',
      },
      {
        title: 'Network-Safe Security Architecture',
        detail: 'Cameras and controllers run on isolated VLANs so IoT devices never expose corporate data.',
      },
      {
        title: 'Power-Backed Continuity',
        detail: 'Integrated UPS and PoE switch backup keep surveillance and door controls active during outages.',
      },
      {
        title: 'Complete Commissioning & Training',
        detail: 'Your security and admin teams are trained on playback, user enrolment, and routine checks.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Site Risk & Coverage Assessment',
        description: 'Map entry points, blind spots, lighting conditions, retention periods, and access zones.',
      },
      {
        step: '02',
        title: 'System & Storage Architecture',
        description: 'Specify camera optics, PoE switching, NVR retention capacity, and power backup.',
      },
      {
        step: '03',
        title: 'Clean Installation & Integration',
        description: 'Mount devices cleanly, route concealed cabling, configure controllers, and isolate network traffic.',
      },
      {
        step: '04',
        title: 'Commissioning & Operator Handover',
        description: 'Verify recording, alerts, mobile access, and train staff with clear operating guides.',
      },
    ],
    capabilities: [
      'HD & 4K IP CCTV Systems',
      'NVR & Redundant Video Storage',
      'Biometric & RFID Access Control',
      'Time & Attendance Integration',
      'Smart Conference & Office Tech',
      'Intercoms & Perimeter Security',
      'PoE & UPS Security Backup',
    ],
    idealClients: [
      'Corporate offices securing server rooms, executive floors, and staff entry points.',
      'Warehouses, retail outlets, and logistics hubs requiring reliable 24/7 monitoring.',
      'Schools, clinics, estates, and institutions modernising physical access and surveillance.',
      'Businesses building out smart, connected office facilities from scratch.',
    ],
    faqs: [
      {
        question: 'Can we view our CCTV cameras securely from mobile devices or off-site?',
        answer:
          'Yes. We configure encrypted remote viewing for authorised managers while keeping your surveillance network segmented from sensitive internal business data.',
      },
      {
        question: 'Can biometric access control integrate with HR time-and-attendance reporting?',
        answer:
          'Yes. We can deploy access controllers that export structured attendance logs—or integrate directly with your HR/payroll platform via our software engineering practice.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServicesByDivision(division: ServiceDivisionId): ServiceItem[] {
  return SERVICES.filter((service) => service.division === division);
}
