import type { CertificationEntry } from '@/types/game';

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    issuer: 'Google · Coursera',
    date: 'October 4, 2026',
    type: 'Specialization',
    description:
      'A five-course specialization on using AI in everyday work, with hands-on practice in prompting, productivity, and responsible use.',
    verifyUrl: 'https://www.coursera.org/verify/specialization/I57DFFTOMANL',
    imageUrl: '/assets/certificates/google-ai-essentials.jpg',
  },
  {
    id: 'google-prompting-essentials',
    title: 'Google Prompting Essentials',
    issuer: 'Google · Coursera',
    date: 'October 5, 2026',
    type: 'Specialization',
    description:
      'A four-course specialization on writing and refining prompts for tasks like analyzing data, summarizing information, and building presentations.',
    verifyUrl: 'https://www.coursera.org/verify/specialization/FKH2I02GBC3C',
    imageUrl: '/assets/certificates/google-prompting-essentials.jpg',
  },
  {
    id: 'generative-ai-career-essentials',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft · LinkedIn Learning',
    date: 'October 6, 2026',
    type: 'Learning Path',
    description:
      'A learning path covering generative AI fundamentals, Microsoft Copilot, and responsible AI. It concludes with a final exam.',
    verifyUrl:
      'https://www.linkedin.com/learning/certificates/49655ad371dcae66201df24c6f0b72716e69e177b1c668b6944999b26666d09b',
    imageUrl: '/assets/certificates/generative-ai-career-essentials.jpg',
  },
  {
    id: 'code-heist-hackathon',
    title: 'Code Heist Hackathon',
    issuer: 'THRYVE · Lovely Professional University',
    date: 'September 18–19, 2026',
    type: 'Hackathon',
    description:
      'Certificate of participation in Code Heist, a two-day hackathon organized by the THRYVE student organization at Lovely Professional University.',
    imageUrl: '/assets/certificates/code-heist.jpg',
  },
];

export const CERT_MAP = Object.fromEntries(CERTIFICATIONS.map((c) => [c.id, c])) as Record<
  string,
  CertificationEntry
>;
