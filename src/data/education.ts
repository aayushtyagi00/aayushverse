import type { EducationEntry } from '@/types/game';

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'lpu-btech',
    period: '2026 — Present',
    location: 'Phagwara, Punjab, India',
    title: 'BTech in Computer Science (AI & ML)',
    institution: 'Lovely Professional University',
    summary:
      'Specializing in AI & Machine Learning while building full-stack software products and autonomous agent prototypes.',
    highlights: [
      'Core coursework areas noted: Data Structures, Neural Networks, and Distributed Systems.',
      'Built and deployed full-stack apps and generative AI prototypes alongside academics.',
      'Participated in Code Heist, a two-day hackathon organized by THRYVE at LPU (Sep 2026).',
    ],
    tags: ['Python', 'C++', 'TypeScript', 'React', 'AI & ML'],
    sourceNote: 'Degree & university verified on V2; dates & coursework recovered from V1 (confirm).',
  },
  {
    id: 'independent-dev',
    period: '2025 — 2026',
    location: 'Remote',
    title: 'Independent Full-Stack & AI Builder',
    institution: 'Self-Directed Projects',
    summary:
      'Learning by shipping end-to-end applications across React, Next.js, Firebase, Supabase, Cloudflare Workers, Claude API, and Gemini API.',
    highlights: [
      'Published Aurel Hotels (live demo & GitHub) and CampusBite (live demo & GitHub).',
      'Explored grounded knowledge tools (Memory AI) and hazard-aware routing (ResQRoute).',
    ],
    tags: ['Next.js', 'Supabase', 'Firebase', 'Gemini API', 'Claude API'],
    sourceNote: 'Recovered from V1 timeline; worded neutrally without unverified titles or stats.',
  },
  {
    id: 'higher-secondary',
    period: '2024 — 2026',
    location: 'India',
    title: 'Higher Secondary Education',
    institution: 'Senior Secondary School (Name to confirm)',
    summary:
      'Physics, Chemistry, and Advanced Mathematics foundations supporting linear algebra, calculus, and computational problem solving.',
    highlights: [
      'Early programming fundamentals in C++ and Python.',
      'Mathematics and Physics Olympiad participation noted on V1 (confirm certificates).',
    ],
    tags: ['Mathematics', 'Physics', 'C++', 'Python'],
    sourceNote: 'Recovered from V1 only — school name and exact board dates pending confirmation.',
  },
];
