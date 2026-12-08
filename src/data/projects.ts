export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Intelligent Systems'
  | 'Simulation'
  | 'Cybersecurity';

export type ProjectVisualTheme =
  | 'vajrastra'
  | 'ecowatch'
  | 'invsync'
  | 'precisionag'
  | 'zerotrust';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  description: string;
  problem: string;
  implementation: string;
  features: string[];
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  status: string;
  collaboration: 'Individual' | 'Team Project (HACKMITTEN 3.0 — 2nd Place)';
  visualTheme: ProjectVisualTheme;
  accent: 'blue' | 'red';
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Intelligent Systems',
  'Web Development',
  'Simulation',
  'Cybersecurity',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vajrastra',
    title: 'VajrAstra Kernel',
    subtitle: 'AI Scam Shield for Indian Digital Payments & Messaging',
    category: 'Intelligent Systems',
    tags: ['AI', 'Cybersecurity', 'Full Stack'],
    description:
      'A stateless, zero-SSRF AI scam analyzer built for Indian digital payment and messaging threats, decomposing suspicious messages into an explainable 4-step Broken Trust Chain.',
    problem:
      'Digital payment users in India face rising UPI collect scams, KYC expiry SMS, digital arrest scripts, and fake courier lures, while generic detectors only output opaque risk labels.',
    implementation:
      'Combines a deterministic rule engine (12 India-specific scam categories, lexical URL inspection via tldts without server-side fetching) with PII redaction and a bounded Google Gemini semantic layer.',
    features: [
      '4-step Broken Trust Chain decomposition (Identity, Pressure, Action, Objective)',
      'Zero-SSRF lexical URL inspection and 12 India-specific scam rule categories',
      'Automatic PII redaction (phones, emails, cards, OTPs) before Gemini analysis',
      'Instant action-aware Response Playbook and PII-redacted Incident Brief for 1930 / cybercrime.gov.in',
      'Stateless architecture with no database or message storage',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel Serverless', 'Google Gemini'],
    githubUrl: 'https://github.com/SameeraD-Upadhya/VajrAstra-Kernel',
    liveUrl: 'https://vajrastra-kernel.vercel.app/',
    status: 'Deployed & Active',
    collaboration: 'Individual',
    visualTheme: 'vajrastra',
    accent: 'red',
  },
  {
    id: 'eco-watch',
    title: 'Eco-Watch',
    subtitle: 'Civic Environmental Reporting & Municipal Analytics Platform',
    category: 'Web Development',
    tags: ['Full Stack', 'Civic Tech', 'Data Engineering'],
    description:
      'A 100% database-driven citizen environmental reporting and community monitoring platform designed for Mysuru City Corporation across 65 wards and 9 revenue zones.',
    problem:
      'Civic environmental grievances often lack structured ward-level tracking, SLA accountability, and recurrence visibility for municipal supervisors.',
    implementation:
      'Built with a React + Vite frontend, FastAPI + Pydantic v2 backend, and MongoDB aggregation pipelines powering an offline D3-Geo SVG choropleth map of Mysuru’s 65 official MCC wards.',
    features: [
      'Citizen Observation Portal with ward combobox, locality search, and duplicate corroboration',
      'Response Tracker with server-side pagination, SLA countdown badges, and finite-state audit trails',
      'Real-time MongoDB aggregation pipelines for recurrence clusters and hotspot analytics',
      '65-ward offline SVG choropleth map with proportional incident markers',
      'Zero hardcoded data architecture—all wards, categories, and reports load from MongoDB',
    ],
    techStack: ['React 18', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'MongoDB', 'D3-Geo', 'Recharts'],
    githubUrl: 'https://github.com/SameeraD-Upadhya/Eco-Watch',
    liveUrl: null,
    status: 'Completed',
    collaboration: 'Individual',
    visualTheme: 'ecowatch',
    accent: 'blue',
  },
  {
    id: 'inv-sync',
    title: 'Inv-Sync',
    subtitle: 'Fault-Tolerant Inventory-to-Search Synchronization Engine',
    category: 'Web Development',
    tags: ['Backend Engineering', 'Full Stack', 'Synchronization'],
    description:
      'A PostgreSQL-only flash-sale inventory reservation and search-synchronization platform maintaining real-time stock and pricing consistency across product variants.',
    problem:
      'High-concurrency flash sales cause overselling, stale search indexes, and race conditions when inventory mutations and search updates are not transactionally coordinated.',
    implementation:
      'Implements Engine A (transactional outbox_events + PostgreSQL job queue with FOR UPDATE SKIP LOCKED and GIN FTS) and Engine B (atomic conditional UPDATE reservations with TTL holds and idempotent APIs).',
    features: [
      'Transactional outbox pattern ensuring atomic inventory-to-search consistency',
      'PostgreSQL job queue using FOR UPDATE SKIP LOCKED, leases, retries, and dead-letter handling',
      'Atomic conditional reservation updates enforcing 0 <= reserved <= on_hand',
      'Variant-level PostgreSQL Full-Text Search with GIN index and source_version guards',
      'Verified with real PostgreSQL unit (6/6) and integration (14/14) test suites',
    ],
    techStack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL 16', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SameeraD-Upadhya/Inv-Sync',
    liveUrl: null,
    status: 'Completed & Verified',
    collaboration: 'Individual',
    visualTheme: 'invsync',
    accent: 'blue',
  },
  {
    id: 'precision-ag',
    title: 'Precision Agriculture',
    subtitle: 'Smart Drip Irrigation & Hydraulic Network Simulation',
    category: 'Simulation',
    tags: ['Simulation', 'Engineering', 'Full Stack'],
    description:
      'An interactive irrigation network design and hydraulic simulation platform for modeling pumps, valves, junctions, pipelines, and crop-field soil hydration.',
    problem:
      'Designing efficient drip irrigation layouts requires understanding pressure loss, elevation effects, and flow allocation before physical deployment.',
    implementation:
      'Built an interactive drag-and-drop canvas in React and Vite that computes hydraulic flow distribution, pressure drops, and automated soil hydration cycles in real time.',
    features: [
      'Visual drag-and-drop irrigation network designer (pumps, valves, junctions, crop fields)',
      'Real-time hydraulic simulation with pressure-loss and elevation-aware modeling',
      'Dynamic flow allocation and soil hydration cycle tracking',
      'Automated irrigation control behavior and live performance metrics',
    ],
    techStack: ['React 18', 'Vite', 'JavaScript', 'CSS3'],
    githubUrl:
      'https://github.com/SameeraD-Upadhya/Precision-Agriculture---Smart-Drip-Irrigation-Simulation',
    liveUrl: null,
    status: 'Active',
    collaboration: 'Individual',
    visualTheme: 'precisionag',
    accent: 'blue',
  },
  {
    id: 'zero-trust',
    title: 'Zero Trust Identity Protection Engine',
    subtitle: 'HACKMITTEN 3.0 — 2nd Place Team Hackathon Project',
    category: 'Cybersecurity',
    tags: ['Cybersecurity', 'Cloud Identity', 'Team Project'],
    description:
      'A collaborative 24-hour national hackathon project correlating identity-provider events with cloud activity to detect suspicious behavior and reconstruct attack chains.',
    problem:
      'Modern cloud environments suffer from fragmented identity and audit logs, making impossible travel, session hijacking, and privilege escalation hard to spot in real time.',
    implementation:
      'Built as a team during HACKMITTEN 3.0 using Python, FastAPI, and MongoDB for event correlation and risk scoring, paired with a React + TypeScript + Tailwind SOC dashboard.',
    features: [
      'Okta and AWS CloudTrail event correlation for identity threat detection',
      'Impossible travel, session anomaly, and privilege-escalation detection',
      'Attack-chain reconstruction and dynamic risk scoring',
      'mTLS-based Zero Trust verification checks and response simulations',
      'Interactive SOC dashboard for security analysts',
    ],
    techStack: ['Python', 'FastAPI', 'MongoDB', 'React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: null,
    liveUrl: null,
    status: '2nd Place — HACKMITTEN 3.0',
    collaboration: 'Team Project (HACKMITTEN 3.0 — 2nd Place)',
    visualTheme: 'zerotrust',
    accent: 'red',
  },
];
