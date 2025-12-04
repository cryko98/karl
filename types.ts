export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: 'mountain' | 'waves' | 'footprints' | 'flag';
}

export interface TokenDist {
  name: string;
  value: number;
  color: string;
}