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
      'Secure customer platforms, automated reconciliation workflows, hardened networks, and resilient API integrations for financial institutions and fintechs.',
    challenges: [
      'Manual transaction reconciliation across payment gateways and core ledgers',
      'Strict uptime, physical access control, and NDPR data-protection requirements',
      'Legacy reporting bottlenecks slowing risk and compliance visibility',
    ],
    solutions: [
      'Automated reconciliation and exception-handling pipelines',
      'Segmented branch networks, biometric access control, and UPS-backed server rooms',
      'Performance engineering and security hardening for core apps',
    ],
    relevantServices: [
      'software-development',
      'business-process-automation',
      'networking-infrastructure',
      'system-optimisation',
    ],
  },
  {
    id: 'enterprise-operations',
    name: 'Enterprise & Corporate Operations',
    tag: 'Multi-Department Scale',
    summary:
      'Turnkey office IT infrastructure, enterprise hardware, ERP/workflow automation, executive AI readiness, and practical workforce upskilling.',
    challenges: [
      'Siloed departmental tools creating duplicate data entry and slow approvals',
      'Coordinating separate vendors for laptops, structured cabling, CCTV, and software',
      'Workforce uncertainty around adopting AI safely and productively',
    ],
    solutions: [
      'Turnkey hardware supply, structured networking, and smart office security',
      'Unified internal portals, API integrations, and approval automation',
      'Structured corporate AI & IT training cohorts plus managed IT support',
    ],
    relevantServices: [
      'hardware-supply',
      'networking-infrastructure',
      'business-process-automation',
      'ai-and-it-training',
    ],
  },
  {
    id: 'logistics-commerce',
    name: 'Logistics, Supply Chain & Commerce',
    tag: 'Real-Time Coordination',
    summary:
      'Real-time inventory platforms, warehouse CCTV & access control, reliable branch connectivity, and automated order-to-cash operations.',
    challenges: [
      'Delayed stock and dispatch updates across branches and warehouses',
      'Manual invoice, waybill, and supplier reconciliation errors',
      'Unmonitored warehouse entry points and unstable multi-site Wi-Fi',
    ],
    solutions: [
      'Custom operations and inventory tracking platforms',
      'Warehouse IP CCTV surveillance, biometric access, and ruggedised Wi-Fi',
      'Automated document extraction and order-to-cash workflows',
    ],
    relevantServices: [
      'software-development',
      'electronic-smart-systems',
      'business-process-automation',
      'systems-installation-support',
    ],
  },
  {
    id: 'public-sector',
    name: 'Public Sector & Institutions',
    tag: 'Service Modernisation',
    summary:
      'Bulk hardware procurement, institutional networking, transparent digital service portals, and departmental digital literacy programmes.',
    challenges: [
      'Paper-heavy service requests with slow citizen or member turnaround',
      'Fragmented departmental IT procurement and under-maintained office hardware',
      'Need for durable, well-documented systems with dependable local support',
    ],
    solutions: [
      'Accessible digital service delivery and case-management portals',
      'Turnkey workstation supply, server rooms, and structured cabling',
      'Departmental IT and AI literacy training programmes',
    ],
    relevantServices: [
      'hardware-supply',
      'systems-installation-support',
      'software-development',
      'technology-strategy',
    ],
  },
  {
    id: 'healthcare-education',
    name: 'Healthcare & Education',
    tag: 'People-Centred Systems',
    summary:
      'Campus Wi-Fi, computer labs, security & access control, scheduling/records software, and administrative automation built for usability and privacy.',
    challenges: [
      'Administrative overload pulling staff away from patients or learners',
      'Unreliable campus or clinic networks and poorly maintained computer labs',
      'Strict privacy and physical security expectations for facilities and records',
    ],
    solutions: [
      'Campus-wide Wi-Fi, computer lab deployment, and managed IT support',
      'IP CCTV surveillance and controlled access for sensitive zones',
      'Streamlined portals, billing automation, and AI/IT training',
    ],
    relevantServices: [
      'networking-infrastructure',
      'electronic-smart-systems',
      'software-development',
      'ai-and-it-training',
    ],
  },
  {
    id: 'startups-growth',
    name: 'High-Growth Startups & SMEs',
    tag: 'Speed with Foundation',
    summary:
      'Office IT launch kits, investor-ready MVP engineering, dedicated technical talent, and pragmatic architecture guidance that scales cleanly.',
    challenges: [
      'Pressure to ship quickly without accumulating crippling technical debt',
      'Difficulty sourcing and vetting reliable senior engineers quickly',
      'Setting up a reliable office network, workstations, and security from scratch',
    ],
    solutions: [
      'Clean-architecture v1 platform builds ready for rapid iteration',
      'Embedded engineers and dedicated delivery pods via staff outsourcing',
      'Turnkey office hardware, Wi-Fi, and smart security setup',
    ],
    relevantServices: [
      'software-development',
      'technical-staff-outsourcing',
      'hardware-supply',
      'technology-strategy',
    ],
  },
];

/**
 * Reference Architecture Blueprints — honest, concrete demonstrations of how
 * Turboworks solves real business problems without fabricating client claims.
 */
export const SOLUTION_BLUEPRINTS: SolutionBlueprint[] = [
  {
    id: 'turnkey-office-infrastructure',
    category: 'Reference Blueprint · Turnkey Infrastructure',
    title: 'Multi-Floor Office Networking, Hardware & Smart Security Rollout',
    challenge:
      'New corporate offices and expanding branches often coordinate 4+ separate contractors for laptops, cabling, Wi-Fi, CCTV, and access control—resulting in delays and finger-pointing.',
    architecture:
      'Structured Cat6A/fibre backbone + segmented enterprise Wi-Fi & firewall + UPS-backed server rack + PoE IP CCTV & biometric access control + pre-configured staff workstations.',
    targetOutcome:
      'Single-partner accountability from site survey to commissioning, clean as-built documentation, and day-one operational readiness.',
    serviceSlug: 'networking-infrastructure',
  },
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
