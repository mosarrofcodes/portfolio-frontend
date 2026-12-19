// Shared TypeScript shapes matching our Prisma tables & Express JSON responses

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  architecture: string;
  impact: string;
  stack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  sortOrder: number;
  createdAt: string;
}

export interface Experience {
  id: string;
  org: string;
  role: string;
  description: string;
  dateRange: string;
  sortOrder: number;
}

export interface Note {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}
