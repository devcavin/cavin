export const site = {
  name: 'Cavin Larry',
  role: 'Software Engineer',
  url: 'https://devcavin.vercel.app',
  xHandle: '@devcavin',
  description:
    'Software engineer working mostly in Kotlin, Java and TypeScript on the backend. Previously worked on fibre deployments and ISP operations.',
  intro:
    'I build software, explore systems, and spend an unreasonable amount of time thinking about how things work. I work mostly in Kotlin, Java and TypeScript on the backend, with Go slowly finding its way into the picture. Before writing application code, I worked on fibre deployments and ISP operations, which left me with a real appreciation for the infrastructure everything else runs on.',
  languages: ['Kotlin', 'Java', 'TypeScript', 'Go'],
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
