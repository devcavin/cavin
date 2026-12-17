export const site = {
  name: 'Cavin Larry',
  role: 'Software Engineer',
  url: 'https://devcavin.vercel.app',
  xHandle: '@devcavin',
  description:
    'Software engineer building APIs and services in Go and Kotlin. Previously kept fibre networks running in the field.',
  intro:
    'I like systems that are boring to operate. I build APIs and services in Go and Kotlin; before that I kept fibre networks running in the field, which is where I learned what happens when systems aren’t boring.',
  languages: ['Go', 'Kotlin', 'Java', 'TypeScript'],
  stack: ['Spring Boot', 'Ktor', 'PostgreSQL', 'Docker', 'React'],
} as const;

export type NavLink = {
  section: 'work' | 'experience' | 'writing';
  label: string;
  href: string;
};

export const navLinks: readonly NavLink[] = [
  { section: 'work', label: 'work', href: '/#work' },
  { section: 'experience', label: 'experience', href: '/#experience' },
  { section: 'writing', label: 'writing', href: '/#writing' },
];

export type SocialIcon = 'github' | 'linkedin' | 'x' | 'email';

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIcon;
};

export const socialLinks: readonly SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/devcavin', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devcavin', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com/devcavin', icon: 'x' },
  { label: 'Email', href: 'mailto:cavinlarry001@gmail.com', icon: 'email' },
];
