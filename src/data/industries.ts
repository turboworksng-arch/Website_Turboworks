export interface IndustryItem {
  id: string;
  name: string;
  tag: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  relevantServices: string[];
}

export interface SolutionBlueprint {
  id: string;
  category: string;
  title: string;
  challenge: string;
  architecture: string;
  targetOutcome: string;
  serviceSlug: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'financial-services',
    name: 'Financial Services & Fintech',
    tag: 'Regulated & High-Volume',
    summary:
      'Secure customer platforms, automated reconciliation workflows, compliance-ready reporting, and resilient API integrations for financial institutions and fintechs.',
    challenges: [
      'Manual transaction reconciliation across payment gateways and core ledgers',
      'Strict uptime, auditability, and NDPR data-protection requirements',
      'Legacy reporting bottlenecks slowing risk and compliance visibility',
    ],
    solutions: [
      'Automated reconciliation and exception-handling pipelines',
      'High-availability API middleware and customer portals',
      'Performance engineering and security hardening for core apps',
    ],
    relevantServices: ['software-development', 'business-process-automation', 'system-optimisation'],
  },
  {
    id: 'enterprise-operations',
    name: 'Enterprise & Corporate Operations',
    tag: 'Multi-Department Scale',
    summary:
      'Connecting ERP, finance, procurement, and HR operations—paired with executive AI readiness and practical workforce upskilling.',
    challenges: [
      'Siloed departmental tools creating duplicate data entry and slow approvals',
      'Rising software licensing costs with poor cross-system visibility',
      'Workforce uncertainty around adopting AI safely and productively',
    ],
    solutions: [
      'Unified internal portals and multi-level approval workflows',
      'Cross-system API integrations and executive KPI dashboards',
      'Structured corporate AI & IT training cohorts',
    ],
    relevantServices: ['business-process-automation', 'ai-and-it-training', 'technology-strategy'],
  },
  {
    id: 'logistics-commerce',
    name: 'Logistics, Supply Chain & Commerce',
    tag: 'Real-Time Coordination',
    summary:
      'Real-time inventory visibility, dispatch coordination, automated order processing, and scalable commerce platforms built for operational reliability.',
    challenges: [
      'Delayed stock and dispatch updates across branches and warehouses',
      'Manual invoice, waybill, and supplier reconciliation errors',
      'Performance degradation during seasonal demand spikes',
    ],
    solutions: [
      'Custom operations and inventory tracking platforms',
      'Automated document extraction and order-to-cash workflows',
      'Database and infrastructure scaling for peak throughput',
    ],
    relevantServices: ['software-development', 'business-process-automation', 'system-optimisation'],
  },
  {
    id: 'public-sector',
    name: 'Public Sector & Institutions',
    tag: 'Service Modernisation',
    summary:
      'Transparent digital service portals, document digitisation, governance-ready architectures, and institutional digital literacy programmes.',
    challenges: [
      'Paper-heavy service requests with slow citizen or member turnaround',
      'Fragmented departmental records limiting oversight and reporting',
      'Need for durable, well-documented systems with local technical support',
    ],
    solutions: [
      'Accessible digital service delivery and case-management portals',
      'Digital transformation roadmaps and vendor-neutral advisory',
      'Departmental IT and AI literacy training programmes',
    ],
    relevantServices: ['software-development', 'technology-strategy', 'ai-and-it-training'],
  },
  {
    id: 'healthcare-education',
    name: 'Healthcare & Education',
    tag: 'People-Centred Systems',
    summary:
      'Reliable scheduling, records management, administrative automation, and modern digital learning environments designed for usability and privacy.',
    challenges: [
      'Administrative overload pulling staff away from patients or learners',
      'Disconnected billing, records, and scheduling software',
      'Strict privacy expectations for sensitive personal records',
    ],
    solutions: [
      'Streamlined intake, scheduling, and portal applications',
      'Automated billing, notifications, and administrative workflows',
      'Privacy-conscious system architecture and role-based access control',
    ],
    relevantServices: ['software-development', 'business-process-automation', 'ai-and-it-training'],
  },
  {
    id: 'startups-growth',
    name: 'High-Growth Startups & SMEs',
    tag: 'Speed with Foundation',
    summary:
      'Investor-ready MVP engineering, dedicated technical talent, and pragmatic architecture guidance that scales without costly rewrites.',
    challenges: [
      'Pressure to ship quickly without accumulating crippling technical debt',
      'Difficulty sourcing and vetting reliable senior engineers quickly',
      'Uncertainty around cloud architecture and AI feature prioritisation',
    ],
    solutions: [
      'Clean-architecture v1 platform builds ready for rapid iteration',
      'Embedded engineers and dedicated delivery pods via staff outsourcing',
      'CTO-level technology strategy and product scoping',
    ],
    relevantServices: ['software-development', 'technical-staff-outsourcing', 'technology-strategy'],
  },
];

export const SOLUTION_BLUEPRINTS: SolutionBlueprint[] = [
  {
    id: 'finance-ops-automation',
    category: 'Reference Blueprint · Process Automation',
    title: 'Automated Multi-Branch Invoice & Reconciliation Pipeline',
    challenge:
      'Multi-branch enterprises often lose dozens of hours weekly reconciling PDF supplier invoices, bank alerts, and ERP ledger entries manually.',
    architecture:
      'Event-driven ingestion API + AI-assisted document extraction + deterministic validation rules + human-in-the-loop exception queue synced to the core ERP.',
    targetOutcome:
      'Faster close cycles, full audit trail per transaction, and finance teams focused on exceptions rather than data entry.',
    serviceSlug: 'business-process-automation',
  },
  {
    id: 'unified-ops-portal',
    category: 'Reference Blueprint · Custom Software',
    title: 'Unified Enterprise Operations & Client Service Platform',
    challenge:
      'Growing service organisations outgrow shared spreadsheets and email approvals, leading to missed SLAs and zero management visibility.',
    architecture:
      'React + TypeScript frontend paired with a modular ASP.NET Core REST API, role-based access control, real-time status tracking, and automated SLA notifications.',
    targetOutcome:
      'Single source of truth across departments, clear accountability, and clean code ownership ready for long-term expansion.',
    serviceSlug: 'software-development',
  },
  {
    id: 'ai-workforce-enablement',
    category: 'Reference Blueprint · IT & AI Training',
    title: 'Role-Based Corporate AI Adoption & Governance Programme',
    challenge:
      'Teams experiment with public AI tools inconsistently while leadership lacks clear data-protection guardrails or measurable productivity standards.',
    architecture:
      'Executive governance workshop + departmental hands-on labs (Finance, Operations, Commercial, Engineering) + internal AI usage playbook.',
    targetOutcome:
      'Confident, responsible AI adoption aligned with organisational security policies and daily operational workflows.',
    serviceSlug: 'ai-and-it-training',
  },
];
