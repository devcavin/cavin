export const site = {
  name: 'Cavin Larry',
  role: 'Software Engineer',
  url: 'https://devcavin.vercel.app',
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: readonly NavLink[] = [
  { label: 'work', href: '/#work' },
  { label: 'experience', href: '/#experience' },
  { label: 'writing', href: '/#writing' },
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
