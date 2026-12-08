export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Languages'
  | 'AI & Systems';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  projects: string[]; // IDs matching projects.ts
  note: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Frontend',
  'Backend',
  'Databases',
  'Languages',
  'AI & Systems',
];

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    projects: ['vajrastra', 'eco-watch', 'precision-ag', 'zero-trust'],
    note: 'Component architecture, hooks, and interactive UIs',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    projects: ['vajrastra', 'inv-sync', 'zero-trust'],
    note: 'Type-safe frontend and full-stack applications',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    projects: ['inv-sync'],
    note: 'App Router full-stack architecture and API routes',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Frontend',
    projects: ['vajrastra', 'eco-watch', 'precision-ag', 'zero-trust'],
    note: 'Fast modern bundling and dev tooling',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    projects: ['vajrastra', 'eco-watch', 'zero-trust'],
    note: 'Utility-first design systems and responsive layouts',
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    category: 'Frontend',
    projects: ['eco-watch'],
    note: 'Declarative UI transitions and micro-interactions',
  },

  // Backend
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    projects: ['eco-watch', 'zero-trust'],
    note: 'API services, data processing, and security correlation',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend',
    projects: ['eco-watch', 'zero-trust'],
    note: 'High-performance async REST APIs with Pydantic',
  },
  {
    id: 'nodejs',
    name: 'Node.js Serverless',
    category: 'Backend',
    projects: ['vajrastra'],
    note: 'Stateless serverless functions and API handlers',
  },
  {
    id: 'drizzle',
    name: 'Drizzle ORM',
    category: 'Backend',
    projects: ['inv-sync'],
    note: 'Type-safe SQL queries and transactional outbox patterns',
  },

  // Databases
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Databases',
    projects: ['inv-sync'],
    note: 'Row-level locking, FTS GIN indexes, and ACID transactions',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    projects: ['eco-watch', 'zero-trust'],
    note: 'Aggregation pipelines and document-oriented storage',
  },

  // Languages
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    projects: ['eco-watch', 'precision-ag'],
    note: 'Interactive web logic and simulation engines',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Languages',
    projects: ['inv-sync'],
    note: 'Relational modeling and concurrent query optimization',
  },
  {
    id: 'c-cpp',
    name: 'C / C++',
    category: 'Languages',
    projects: [],
    note: 'Core computer science fundamentals and algorithms',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    projects: [],
    note: 'Object-oriented programming and data structures',
  },

  // AI & Systems
  {
    id: 'gemini',
    name: 'Google Gemini API',
    category: 'AI & Systems',
    projects: ['vajrastra'],
    note: 'Bounded semantic analysis with PII redaction',
  },
  {
    id: 'd3-geo',
    name: 'D3-Geo & Recharts',
    category: 'AI & Systems',
    projects: ['eco-watch'],
    note: 'Offline SVG choropleth mapping and civic analytics',
  },
  {
    id: 'hydraulic-sim',
    name: 'Hydraulic Simulation',
    category: 'AI & Systems',
    projects: ['precision-ag'],
    note: 'Flow allocation, pressure-loss, and elevation modeling',
  },
];
