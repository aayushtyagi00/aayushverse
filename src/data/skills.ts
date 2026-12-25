import type { SkillLab } from '@/types/game';

/**
 * Developer City Labs — strictly populated from verified V2 portfolio content
 * (and clearly marked V1 supplemental items). NO Java and NO fabricated percentages.
 */
export const SKILL_LABS: SkillLab[] = [
  {
    id: 'frontend',
    buildingName: 'Frontend Development Lab',
    code: 'LAB 01 / UI & INTERACTION',
    tagline: 'Thoughtful interfaces and responsive client architectures.',
    description:
      'Focused on building modern web and mobile user experiences with strong typing, reusable component systems, and fluid motion.',
    accentColor: '#38bdf8',
    position: [-14, 0, -6],
    skills: [
      { name: 'React', role: 'Component UI library', source: 'V2' },
      { name: 'TypeScript', role: 'Typed JavaScript systems', source: 'V2' },
      { name: 'Next.js', role: 'Full-stack React framework (CampusBite)', source: 'V2 Project' },
      { name: 'React Native', role: 'Cross-platform mobile apps', source: 'V2' },
      { name: 'Tailwind CSS', role: 'Utility-first styling system', source: 'V2' },
      { name: 'JavaScript', role: 'Core web scripting language', source: 'V1 Supplemental' },
      { name: 'HTML5', role: 'Semantic document structure', source: 'V1 Supplemental' },
      { name: 'CSS3', role: 'Layout, animation & visual styling', source: 'V1 Supplemental' },
    ],
    highlights: [
      'Component-driven UI engineering across web and native mobile platforms.',
      'Interactive 3D & motion workflows powered by Three.js, React Three Fiber, and GSAP.',
    ],
  },
  {
    id: 'programming',
    buildingName: 'Programming Lab',
    code: 'LAB 02 / LANGUAGES & LOGIC',
    tagline: 'Core languages powering scripts, services, and algorithms.',
    description:
      'Verified programming languages used across coursework, AI experimentation, web frontends, and backend services.',
    accentColor: '#34d399',
    position: [14, 0, -6],
    skills: [
      { name: 'Python', role: 'AI/ML workflows, scripting & automation', source: 'V2' },
      { name: 'TypeScript', role: 'Type-safe frontend & API engineering', source: 'V2' },
      { name: 'JavaScript', role: 'Interactive web & Node.js runtime', source: 'V1 Supplemental' },
      { name: 'C++', role: 'Algorithms & foundational CS coursework', source: 'V1 Supplemental' },
    ],
    highlights: [
      'Data structures, algorithmic reasoning, and analytical foundations.',
      'Verified languages only — unverified languages are intentionally excluded.',
    ],
  },
  {
    id: 'ai-lab',
    buildingName: 'AI Research Lab',
    code: 'LAB 03 / INTELLIGENCE & AUTOMATION',
    tagline: 'Applied LLMs, multimodal extraction, and agentic pipelines.',
    description:
      'Exploring foundation models, prompt design, grounded retrieval with source citations, and autonomous multi-agent prototypes.',
    accentColor: '#a78bfa',
    position: [-14, 0, 8],
    skills: [
      { name: 'Claude API', role: 'Reasoning & multi-agent orchestration', source: 'V2' },
      { name: 'Gemini API', role: 'Multimodal Q&A, vision & planning', source: 'V2' },
      { name: 'LangChain', role: 'LLM chaining & tool orchestration', source: 'V2' },
      { name: 'Python', role: 'Data pipelines & model experimentation', source: 'V2' },
      { name: 'TensorFlow', role: 'Deep learning fundamentals', source: 'V1 Supplemental' },
      { name: 'Scikit-learn', role: 'Classical machine learning', source: 'V1 Supplemental' },
      { name: 'Hugging Face', role: 'Open-weight model ecosystem', source: 'V1 Supplemental' },
    ],
    highlights: [
      'Google AI Essentials & Google Prompting Essentials specializations (Coursera, Oct 2026).',
      'Microsoft Career Essentials in Generative AI (LinkedIn Learning, Oct 2026).',
    ],
  },
  {
    id: 'engineering',
    buildingName: 'Engineering Hub',
    code: 'LAB 04 / SYSTEMS & INFRASTRUCTURE',
    tagline: 'APIs, real-time databases, payments, and 3D creative tech.',
    description:
      'Connecting client applications to cloud backends, edge workers, authentication, transactional data, and interactive WebGL experiences.',
    accentColor: '#f59e0b',
    position: [14, 0, 8],
    skills: [
      { name: 'Node.js', role: 'JavaScript server runtime', source: 'V2' },
      { name: 'Express', role: 'HTTP API framework (ResQRoute)', source: 'V2 Project' },
      { name: 'Firebase', role: 'Auth & Firestore transactional database', source: 'V2' },
      { name: 'Supabase', role: 'Postgres backend, auth & storage', source: 'V2' },
      { name: 'Cloudflare Workers', role: 'Edge compute (Aurel Hotels)', source: 'V2 Project' },
      { name: 'Razorpay', role: 'Payment checkout (CampusBite)', source: 'V2 Project' },
      { name: 'Leaflet', role: 'Interactive mapping (ResQRoute)', source: 'V2 Project' },
      { name: 'Git', role: 'Version control & collaboration', source: 'V2' },
      { name: 'Three.js / R3F', role: 'WebGL 3D scenes & rendering', source: 'V2' },
      { name: 'GSAP / Framer Motion', role: 'Animation choreography', source: 'V2' },
      { name: 'MongoDB', role: 'Document database', source: 'V1 Supplemental' },
      { name: 'Vercel / Vite / Figma', role: 'Deployment, bundling & design', source: 'V1 Supplemental' },
    ],
    highlights: [
      'Transactional room allocation & role-based dashboards in Aurel Hotels.',
      'Scheduled pickup capacity & checkout architecture in CampusBite.',
    ],
  },
];

export const SKILL_LAB_MAP = Object.fromEntries(
  SKILL_LABS.map((lab) => [lab.id, lab])
) as Record<SkillLab['id'], SkillLab>;
