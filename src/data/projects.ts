import type { ProjectEntry } from '@/types/game';

/**
 * Central data-driven Project Registry.
 * Adding a new project entry with tier: 'verified-v2' automatically spawns
 * a new exhibition pavilion in Project Headquarters (WORLD 03) and lists it
 * inside the Quick Portfolio (/portfolio).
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
      'Gemini-powered answers that link back directly to the notes and documents they draw from.',
      'Screenshot text extraction and automatic tagging to organize saved material.',
      'Reminders that resurface saved information when it becomes relevant.',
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
      'Compare evacuation routes and shelter locations on an interactive Leaflet map.',
      'Explore how simulated hazards and accessibility needs change weighted route rankings.',
      'Gemini assistance layer to help reason about evacuation trade-offs.',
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
      'Browse stays across 12 cities and book an accommodation category with transactional room assignment.',
      'Staff manage reservations, check-ins, checkouts, room readiness, and payment records for assigned cities.',
      'Firebase Auth & Firestore backed by Cloudflare Workers edge endpoints.',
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
      'Students browse campus stalls, select time-slotted pickup windows, and track orders and refunds when live checkout is configured.',
      'Vendors manage incoming shop orders in real time.',
      'Administrators review vendor applications and configure per-window pickup capacity.',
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

  // --- Legacy V1 Showcase (recovered from www.aayushtyagi.live; links pending verification) ---
  {
    id: 'expertedge',
    indexLabel: 'V1-01',
    title: 'ExpertEdge',
    category: 'Mobile & Full-Stack',
    subtitle: 'Professional Consultation Marketplace',
    summary:
      'A mobile-first marketplace concept connecting verified consultants with clients for scheduled advisory sessions, chat, and payment flows.',
    problemStatement:
      'Independent consultants and clients need streamlined discovery, scheduling, messaging, and payment rails in a mobile experience.',
    features: [
      'Multi-screen React Native interface architecture.',
      'Razorpay payment gateway integration design.',
      'Real-time chat and calendar scheduling flow.',
    ],
    contribution: 'Listed on V1 portfolio as an independent project; external repository link awaits verification.',
    techStack: ['React Native', 'Firebase', 'Razorpay', 'Node.js'],
    status: 'Prototype',
    tier: 'legacy-v1',
    images: [],
    accentColor: '#60a5fa',
    verificationNote: 'Recovered from V1 portfolio (www.aayushtyagi.live). Original buttons resolved to "#" — confirm GitHub/demo URLs before publishing.',
  },
  {
    id: 'stock-council-ai',
    indexLabel: 'V1-02',
    title: 'Stock Council AI',
    category: 'AI & ML',
    subtitle: 'Multi-Agent Investment Synthesis Concept',
    summary:
      'An equity intelligence exploration powered by the Claude API where distinct AI personas (Technical, Fundamental, Risk Assessor) run structured debates.',
    problemStatement:
      'Single-prompt analysis often collapses opposing perspectives instead of surfacing structured bull/bear and risk trade-offs.',
    features: [
      'Multi-agent persona debate orchestration concept.',
      'Market data integration architecture with Bigdata API.',
      'Debate history storage via Supabase.',
    ],
    contribution: 'Listed on V1 portfolio; external repository link awaits verification.',
    techStack: ['Claude API', 'React', 'Supabase', 'Bigdata API', 'Python'],
    status: 'Prototype',
    tier: 'legacy-v1',
    images: [],
    accentColor: '#818cf8',
    verificationNote: 'Recovered from V1 portfolio (www.aayushtyagi.live). Unverified links and stats omitted.',
  },
  {
    id: 'mindcraft-ai',
    indexLabel: 'V1-03',
    title: 'MindCraft AI',
    category: 'AI & ML',
    subtitle: 'Generative Knowledge Mapping Engine',
    summary:
      'A study accelerator powered by the Gemini API designed to transform dense documents and lecture notes into hierarchical concept maps and flashcards.',
    problemStatement:
      'Reviewing long textbooks and lecture transcripts linearly makes active recall and conceptual connections slow.',
    features: [
      'Gemini multimodal knowledge extraction workflow.',
      'Interactive hierarchical mind map canvas.',
      'Structured study deck export pipeline.',
    ],
    contribution: 'Listed on V1 portfolio; external repository link awaits verification.',
    techStack: ['Gemini API', 'React', 'Vite', 'Tailwind CSS'],
    status: 'Prototype',
    tier: 'legacy-v1',
    images: [],
    accentColor: '#22d3ee',
    verificationNote: 'Recovered from V1 portfolio (www.aayushtyagi.live). Unverified links and speed claims omitted.',
  },
  {
    id: 'personal-ai-voice-agent',
    indexLabel: 'V1-04',
    title: 'Personal AI Voice Agent',
    category: 'Voice AI & Automation',
    subtitle: 'Autonomous Call Triage Exploration',
    summary:
      'An autonomous call screening and meeting scheduling exploration built with telephony LLM services and customizable persona guardrails.',
    problemStatement:
      'Managing high-volume calls and scheduling requests manually introduces interruptions and missed follow-ups.',
    features: [
      'Voice pipeline integration via Bland.ai / Vapi.ai.',
      'Custom system persona guardrails for call routing.',
      'Node.js webhook & scheduling coordination.',
    ],
    contribution: 'Listed on V1 portfolio; external repository link awaits verification.',
    techStack: ['Bland.ai', 'Vapi.ai', 'Prompt Engineering', 'Node.js'],
    status: 'Prototype',
    tier: 'legacy-v1',
    images: [],
    accentColor: '#f59e0b',
    verificationNote: 'Recovered from V1 portfolio (www.aayushtyagi.live). Unverified latency claims and placeholder links omitted.',
  },
];

export const VERIFIED_PROJECTS = PROJECTS.filter((p) => p.tier === 'verified-v2');
export const LEGACY_V1_PROJECTS = PROJECTS.filter((p) => p.tier === 'legacy-v1');
export const PROJECT_MAP = Object.fromEntries(PROJECTS.map((p) => [p.id, p])) as Record<
  string,
  ProjectEntry
>;
