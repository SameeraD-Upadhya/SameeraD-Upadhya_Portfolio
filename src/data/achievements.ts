export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  placement: string;
  type: 'Team Hackathon Achievement' | 'Individual';
  description: string;
  projectTitle: string;
  techStack: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  provider: string;
  category: 'AI & Machine Learning' | 'Frontend Development';
  credentialUrl: string | null;
  verifiedNote: string;
}

export interface LinkedInHighlight {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  url: string;
}

export const TIMELINE: TimelineMilestone[] = [
  {
    year: '2024',
    title: 'Foundations in Computer Science',
    subtitle: 'Maharaja Institute of Technology, Mysore',
    description:
      'Started B.E. in Computer Science & Engineering, building core programming foundations in C, C++, Java, and problem-solving.',
    highlights: ['B.E. CSE', 'Core Algorithms', 'Web Fundamentals'],
  },
  {
    year: '2025',
    title: 'Frontend Engineering & Interactive Systems',
    subtitle: 'React, TypeScript & Simulation',
    description:
      'Focused on modern frontend architecture, building interactive applications including the Smart Drip Irrigation Simulation and responsive web interfaces.',
    highlights: ['React & Vite', 'TypeScript', 'Hydraulic Simulation'],
  },
  {
    year: '2026',
    title: 'Full-Stack, AI & National Hackathons',
    subtitle: 'Production Systems & Collaborative Engineering',
    description:
      'Engineered database-driven platforms (Eco-Watch, Inv-Sync), AI security tooling (VajrAstra Kernel), and secured 2nd Place at HACKMITTEN 3.0 as part of a team.',
    highlights: ['FastAPI & PostgreSQL', 'Google Gemini', 'HACKMITTEN 3.0 (2nd Place)'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackmitten-3',
    title: 'Second Place — HACKMITTEN 3.0',
    event: '24-Hour National-Level Hackathon',
    placement: '2nd Place',
    type: 'Team Hackathon Achievement',
    description:
      'Collaborated as a team to design and build the Zero Trust Identity Protection Engine, correlating Okta and AWS CloudTrail events to detect identity threats, score risk, and reconstruct attack chains.',
    projectTitle: 'Zero Trust Identity Protection Engine',
    techStack: ['Python', 'FastAPI', 'MongoDB', 'React', 'TypeScript', 'Tailwind CSS'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'deepmind-build-slm',
    name: 'Build Your Own Small Language Model',
    provider: 'Google DeepMind',
    category: 'AI & Machine Learning',
    credentialUrl: null,
    verifiedNote: 'Listed on LinkedIn profile',
  },
  {
    id: 'deepmind-represent-data',
    name: 'Represent Your Language Data',
    provider: 'Google DeepMind',
    category: 'AI & Machine Learning',
    credentialUrl: null,
    verifiedNote: 'Listed on LinkedIn profile',
  },
  {
    id: 'deepmind-train-slm',
    name: 'Train A Small Language Model',
    provider: 'Google DeepMind',
    category: 'AI & Machine Learning',
    credentialUrl: null,
    verifiedNote: 'Listed on LinkedIn profile',
  },
  {
    id: 'meta-react-basics',
    name: 'React Basics',
    provider: 'Meta',
    category: 'Frontend Development',
    credentialUrl: null,
    verifiedNote: 'Listed on LinkedIn profile',
  },
];

export const LINKEDIN_HIGHLIGHTS: LinkedInHighlight[] = [
  {
    id: 'li-hackmitten',
    title: 'Second Place at HACKMITTEN 3.0 (Team Achievement)',
    date: '2026',
    category: 'Hackathon',
    summary:
      'Built a Zero Trust Identity Protection Engine with Okta + CloudTrail correlation, mTLS checks, and an interactive SOC dashboard during a 24-hour national hackathon.',
    url: 'https://www.linkedin.com/in/sameera-d-upadhya-806886343/',
  },
  {
    id: 'li-vajrastra',
    title: 'VajrAstra Kernel — AI Scam Shield',
    date: '2026',
    category: 'Project Launch',
    summary:
      'Shipped a stateless, zero-SSRF scam analyzer tailored for Indian digital payment and messaging threats with 4-step Broken Trust Chain decomposition.',
    url: 'https://www.linkedin.com/in/sameera-d-upadhya-806886343/',
  },
  {
    id: 'li-ecowatch',
    title: 'Eco-Watch Civic Monitoring Platform',
    date: '2026',
    category: 'Engineering',
    summary:
      'Designed a 100% database-driven environmental reporting and 65-ward choropleth analytics platform for Mysuru City Corporation.',
    url: 'https://www.linkedin.com/in/sameera-d-upadhya-806886343/',
  },
];
