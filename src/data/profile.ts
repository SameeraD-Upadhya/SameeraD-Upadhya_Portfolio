export const PROFILE = {
  firstName: 'Sameera',
  lastName: 'D. Upadhya',
  fullName: 'Sameera D. Upadhya',
  initials: 'SD',
  location: 'Mysuru, Karnataka, India',
  education: {
    degree: 'B.E. in Computer Science & Engineering',
    institution: 'Maharaja Institute of Technology, Mysore',
    period: '2024 – Present',
  },
  tagline: 'Building ideas into intelligent, real-world experiences.',
  heroHeadline: 'Building real-world software. Exploring intelligent systems.',
  heroDescription:
    'Computer Science & Engineering undergraduate passionate about engineering interactive applications, intelligent systems, and meaningful software experiences.',
  aboutSummary: [
    'I am a Computer Science & Engineering undergraduate at Maharaja Institute of Technology, Mysore, focused on turning ideas into practical, well-engineered software.',
    'My work spans full-stack web applications, database-driven civic platforms, transactional backend systems, and applied AI tools. I learn best by building—shipping real projects, collaborating in 24-hour hackathons, and exploring how systems behave under real-world constraints.',
  ],
  enjoyBuilding: [
    {
      title: 'Interactive Applications',
      description: 'Responsive, fluid interfaces with intentional motion and strong visual hierarchy.',
    },
    {
      title: 'Intelligent Software',
      description: 'Applied AI systems combining deterministic rules with semantic language models.',
    },
    {
      title: 'Database-Driven Systems',
      description: 'Transactional backends, aggregation pipelines, and concurrency-safe data flows.',
    },
    {
      title: 'User-Focused Web Experiences',
      description: 'Accessible, fast, and thoughtfully structured products built for real people.',
    },
  ],
  // Centralized profile image configuration
  profileImage: {
    src: '/profile.png',
    alt: 'Portrait of Sameera D. Upadhya',
    fallbackInitials: 'SD',
  },
  contact: {
    email: 'Sameeradupadhya05@gmail.com',
    github: 'https://github.com/SameeraD-Upadhya',
    linkedin: 'https://www.linkedin.com/in/sameera-d-upadhya-806886343/',
  },
  resume: {
    // Configurable historical resume target (set to null if not hosted)
    url: null as string | null,
    label: 'Historical Resume (6–7 months old)',
  },
};
