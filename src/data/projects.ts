import type { ProjectEntry } from '@/types/game';

/**
 * Central data-driven Project Registry.
 * Strictly synced with https://new.aayushtyagi.live/ (04 verified projects).
 * Adding a new project entry automatically spawns a new exhibition pavilion
 * in Project Headquarters (WORLD 03).
 */
export const PROJECTS: ProjectEntry[] = [
  {
    id: 'memory-ai',
    indexLabel: '01',
    title: 'Memory AI',
    category: 'AI & ML',
    subtitle: 'Your Searchable Second Brain',
    summary:
      'A searchable second brain for notes, documents, and screenshots. Gemini-powered answers cite source memories, while vision extraction, auto-tagging, and reminders help turn scattered information into useful knowledge.',
    problemStatement:
      'Personal notes, documents, and screenshots end up scattered across tools without context or traceable answers when you need them.',
    features: [
      'Answers link back to the notes and documents they draw from.',
      'Screenshot text extraction and automatic tagging help organize saved material.',
      'Reminders bring saved information back when it is needed.',
    ],
    contribution:
      'Solo design and full-stack prototype integrating React, TypeScript, Gemini API, and Supabase.',
    techStack: ['React', 'TypeScript', 'Gemini API', 'Supabase'],
    status: 'Completed',
    tier: 'verified-v2',
    githubUrl: 'https://github.com/aayushtyagi00/memory-ai',
    images: [],
    accentColor: '#a78bfa',
    hasInteractiveDemo: 'memory-citations',
  },
  {
    id: 'resqroute',
    indexLabel: '02',
    title: 'ResQRoute',
    category: 'Full-Stack',
    subtitle: 'Emergency Evacuation Planning Prototype',
    summary:
      'An emergency evacuation planning prototype combining interactive maps, weighted route comparisons, and Gemini assistance. Explore how hazards, accessibility needs, and simulated sensor conditions affect evacuation decisions.',
    problemStatement:
      'Static shortest-path maps ignore active hazards, accessibility constraints, and dynamic conditions during emergency evacuations.',
    features: [
      'Compare evacuation routes and shelter locations on an interactive map.',
      'Explore how simulated hazards and accessibility needs change route rankings.',
    ],
    contribution:
      'End-to-end prototype combining React, Leaflet, Express backend routing logic, and Gemini API.',
    techStack: ['React', 'Leaflet', 'Express', 'Gemini API'],
    status: 'Prototype',
    tier: 'verified-v2',
    githubUrl: 'https://github.com/aayushtyagi00/resqroute-emergency-escape-planner',
    images: [],
    accentColor: '#38bdf8',
    hasInteractiveDemo: 'resqroute-map',
  },
  {
    id: 'aurel-hotels',
    indexLabel: '03',
    title: 'Aurel Hotels',
    category: 'Full-Stack',
    subtitle: 'Hotel Booking & Operations Platform',
    summary:
      'A hotel booking and operations platform that connects the guest’s room search and reservation with the staff’s day-to-day work.',
    problemStatement:
      'Guest booking flows and internal staff operations (room readiness, check-ins, checkouts, payments) often drift out of sync.',
    features: [
      'Browse stays across 12 cities and book an accommodation category. The backend assigns an available room in a transaction.',
      'Staff manage reservations, check-ins, checkouts, room readiness, and payment records for their assigned cities.',
    ],
    contribution:
      'Designed and built the unified guest booking UI, transactional assignment flow, and staff city-operations dashboard.',
    techStack: ['React', 'Firebase Auth', 'Firestore', 'Cloudflare Workers'],
    status: 'Completed',
    tier: 'verified-v2',
    githubUrl: 'https://github.com/aayushtyagi00/Aurel-Hotels-project',
    liveDemoUrl: 'https://aurel-hotels.web.app/',
    images: [
      {
        src: '/assets/projects/aurel-main.webp',
        alt: 'Pool featured on Aurel Hotels',
      },
      {
        src: '/assets/projects/aurel-room.webp',
        alt: 'Classic guest room featured on Aurel Hotels',
      },
    ],
    accentColor: '#d4b072',
  },
  {
    id: 'campusbite',
    indexLabel: '04',
    title: 'CampusBite',
    category: 'Full-Stack',
    subtitle: 'Scheduled Food Ordering for LPU',
    summary:
      'A food ordering and scheduled pickup platform for Lovely Professional University. Students can browse campus stalls and choose a pickup window.',
    problemStatement:
      'Peak-hour campus food queues slow down students and overwhelm stalls without coordinated pickup slot capacities.',
    features: [
      'Students can track orders and refunds when live checkout is configured.',
      'Vendors manage shop orders, while administrators review applications and set pickup capacity.',
    ],
    contribution:
      'Built the Next.js full-stack application with Supabase data workflows, Razorpay checkout integration, and Tailwind CSS UI.',
    techStack: ['Next.js', 'Supabase', 'Razorpay', 'Tailwind CSS'],
    status: 'Completed',
    tier: 'verified-v2',
    githubUrl: 'https://github.com/aayushtyagi00/Campusbite',
    liveDemoUrl: 'https://campusbite-lpu.vercel.app/',
    images: [],
    accentColor: '#d5f76a',
    hasInteractiveDemo: 'campusbite-slots',
  },
];

export const VERIFIED_PROJECTS = PROJECTS;
export const PROJECT_MAP = Object.fromEntries(PROJECTS.map((p) => [p.id, p])) as Record<
  string,
  ProjectEntry
>;
