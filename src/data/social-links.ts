export interface SocialLink {
  id: 'github' | 'github-repos' | 'linkedin' | 'x' | 'instagram' | 'email';
  label: string;
  handle: string;
  url: string;
  note?: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@aayushtyagi00',
    url: 'https://github.com/aayushtyagi00',
  },
  {
    id: 'github-repos',
    label: 'GitHub Repositories',
    handle: 'All public experiments',
    url: 'https://github.com/aayushtyagi00?tab=repositories',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/aayushtyagi00',
    url: 'https://linkedin.com/in/aayushtyagi00',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@aayushtyagi00',
    url: 'https://x.com/aayushtyagi00',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@_aayush.tyagi_',
    url: 'https://www.instagram.com/_aayush.tyagi_/',
    note: 'Primary handle from V2 portfolio.',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'tyagiaayush3030@gmail.com',
    url: 'mailto:tyagiaayush3030@gmail.com',
  },
];
