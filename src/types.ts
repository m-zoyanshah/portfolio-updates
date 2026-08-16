export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
  accent: 'cyan' | 'emerald' | 'purple' | 'amber';
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend-ai' | 'workflow';
  categoryLabel: string;
  level: string;
  description: string;
  iconName: string;
  badge?: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  status: 'Shipped' | 'In Production' | 'Open Source' | 'Beta';
  statusColor: 'emerald' | 'cyan' | 'amber' | 'purple';
  description: string;
  architecturalHighlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  accentColor: string;
  codeSnippetPreview?: string;
  metrics?: { label: string; value: string }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  description: string;
  skills: string[];
  iconName: string;
  credentialId?: string;
  verificationLink?: string;
}

export interface CodeSnippet {
  id: string;
  fileName: string;
  language: string;
  code: string;
  outputLog?: string[];
  description: string;
}
