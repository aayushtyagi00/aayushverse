import type { EducationEntry } from '@/types/game';

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'lpu-btech',
    period: '2026 – 2030 (expected)',
    location: 'Punjab, India',
    title: 'B.Tech in Computer Science (AI & ML)',
    institution: 'Lovely Professional University',
    summary:
      'Pursuing Computer Science with an AI & ML specialization while building full-stack software products and Gemini-powered applications.',
    highlights: [
      'Shipped Memory AI, ResQRoute, Aurel Hotels, and CampusBite.',
      'Completed Google AI Essentials, Google Prompting Essentials, Career Essentials in Generative AI, and Ethics in the Age of Generative AI.',
      'Participated in Code Heist, a two-day hackathon organized by THRYVE at LPU (Sep 2026).',
    ],
    tags: ['TypeScript', 'JavaScript', 'Python', 'React', 'Node.js', 'AI & ML'],
    sourceNote: 'Verified from attached resume PDF.',
  },
  {
    id: 'lkps-xii',
    period: 'Class XII',
    location: 'India',
    title: 'Class XII — Physics, Chemistry and Mathematics',
    institution: 'Lord Krishna Public School',
    summary: 'Senior secondary foundation in Physics, Chemistry, and Mathematics. Percentage: 67%.',
    highlights: ['Physics, Chemistry and Mathematics (PCM)', 'Percentage: 67%'],
    tags: ['Physics', 'Chemistry', 'Mathematics'],
    sourceNote: 'Verified from attached resume PDF.',
  },
  {
    id: 'lkps-x',
    period: 'Class X',
    location: 'India',
    title: 'Class X — Secondary Education',
    institution: 'Lord Krishna Public School',
    summary: 'Completed secondary education. Percentage: 85%.',
    highlights: ['Percentage: 85%'],
    tags: ['Foundation'],
    sourceNote: 'Verified from attached resume PDF.',
  },
];
