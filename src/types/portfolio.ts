export interface Project {
  slug: string;
  title: string;
  tag: string;
  subtitle: string;
  year: string;
  summary: string;
  description: string;
  architecture: string;
  impact: string;
  stack: string[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ExperienceItem {
  id: string;
  org: string;
  orgUrl?: string;
  role: string;
  location: string;
  description: string;
  dateRange: string;
}

export interface NoteItem {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
}
