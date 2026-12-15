import type { EnquiryIntentId } from '../config/company';

export type ServiceIconName =
  | 'code'
  | 'workflow'
  | 'brain'
  | 'users'
  | 'gauge'
  | 'compass';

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
      'Off-the-shelf software forces your teams to bend their workflows around generic features. Turboworks engineers tailored, maintainable platformsâ€”integrating clean architecture, modern interfaces, and practical AI capabilitiesâ€”so your software becomes a lasting operational advantage.',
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
          'Practical embedded intelligenceâ€”document extraction, semantic search, decision copilots, and anomaly alerts built directly into your workflows.',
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
    number: '02',
    title: 'Business Process Automation',
    shortTitle: 'Process Automation',
    icon: 'workflow',
    accentTag: 'Workflow & AI Automation',
    summary:
      'Eliminate repetitive manual work, connect disparate systems, and deploy intelligent AI-assisted workflows that run reliably around the clock.',
    heroHeadline: 'Replace Manual Bottlenecks with Reliable, Automated Operations.',
    heroSubheadline:
      'We audit high-friction operational workflows and implement end-to-end automationâ€”combining API orchestration, rule engines, and practical AIâ€”to save time and reduce human error.',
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
        description: 'Simplify broken steps before automatingâ€”never automate unnecessary complexity.',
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
          'Usually not. We prioritise connecting the tools you already rely onâ€”email, spreadsheets, ERP, CRM, and databasesâ€”so you get immediate value without disruptive migrations.',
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
    number: '03',
    title: 'IT & Artificial Intelligence Training',
    shortTitle: 'IT & AI Training',
    icon: 'brain',
    accentTag: 'Capability & AI Enablement',
    summary:
      'Practical, hands-on corporate IT and AI adoption programmes that turn modern technology into everyday productivity across your workforce.',
    heroHeadline: 'Equip Your Workforce to Use Modern Technology & AI Safely and Effectively.',
    heroSubheadline:
      'We deliver structured, hands-on training programmesâ€”from executive AI literacy and workplace productivity to technical engineering upskillingâ€”tailored to real business workflows.',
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
          'Bespoke multi-week curricula built around your organisationâ€™s specific software stack, policies, and operational goals.',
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
          'Not for our executive and business-team tracks. We tailor every cohort to the audienceâ€”from non-technical managers to experienced software engineers.',
      },
    ],
  },
  {
    slug: 'technical-staff-outsourcing',
    id: 'technical-staff-outsourcing',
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
      'Recruiting, vetting, and retaining skilled technology talent is slow and expensiveâ€”especially when critical initiatives cannot wait. Turboworks matches you with dependable engineers and IT specialists backed by structured onboarding and technical oversight.',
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
          'They join your existing communication channels, repositories, and sprint ceremoniesâ€”operating as integrated members of your team under NDA and your security policies.',
      },
    ],
  },
  {
    slug: 'system-optimisation',
    id: 'system-optimisation',
    number: '05',
    title: 'System Optimisation & Performance Engineering',
    shortTitle: 'System Optimisation',
    icon: 'gauge',
    accentTag: 'Performance & Reliability',
    summary:
      'Diagnose bottlenecks, harden security, cut infrastructure waste, and elevate the speed and reliability of your existing software systems.',
    heroHeadline: 'Make Your Existing Systems Faster, Safer, and Built to Handle Peak Demand.',
    heroSubheadline:
      'We audit slow, fragile, or costly applicationsâ€”identifying root causes across code, databases, and cloud infrastructureâ€”and engineer measurable performance and reliability gains.',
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
          'Yes. Independent technical audits and rescue optimisations are a core part of this practiceâ€”we deliver an objective findings report and a pragmatic action plan.',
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
    number: '06',
    title: 'Technology Strategy & Business Development',
    shortTitle: 'Technology Strategy',
    icon: 'compass',
    accentTag: 'Advisory & Transformation',
    summary:
      'Align technology investments with commercial growthâ€”through digital transformation roadmaps, architecture advisory, and vendor evaluation.',
    heroHeadline: 'Turn Technology Decisions into Clear Commercial Advantage.',
    heroSubheadline:
      'We partner with founders, executives, and transformation leaders to build realistic digital roadmaps, evaluate build-vs-buy choices, and align systems with revenue and growth goals.',
    proposition:
      'Buying tools without a cohesive strategy leads to disconnected systems and wasted budgets. Turboworks bridges the gap between boardroom objectives and engineering realityâ€”giving leadership clear, vendor-neutral guidance on what to build, buy, automate, and prioritise.',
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
        detail: 'Recommendations grounded in your business contextâ€”not software commissions.',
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
        description: 'Stay available as an advisory partnerâ€”or transition seamlessly into delivery with Turboworks.',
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
          'Yes. Our advisory engagements stand on their ownâ€”you receive actionable roadmaps and specifications you can execute internally, with another vendor, or with Turboworks.',
      },
      {
        question: 'How long does a typical technology strategy engagement take?',
        answer:
          'Focused assessments and roadmaps typically run 2 to 6 weeks depending on organisational complexity and the number of systems involved.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
