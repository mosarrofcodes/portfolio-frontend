import type { ExperienceItem, NoteItem, Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    slug: "eduapplify",
    title: "EduApplify",
    subtitle: "Multi-Tenant Admissions SaaS Platform · Ruieon Technology",
    year: "2026",
    description:
      "Flagship B2B SaaS platform at Ruieon Technology—unifies student records from passports and transcripts, automates university Word/Excel application packs and portal autofill, and syncs global agency & partner workspaces in real time.",
    architecture:
      "Next.js App Router (RSC + Bilingual EN/中文 i18n + Strict CSP) -> REST API & WebSockets (wss://api.eduapplify.com) -> AWS S3 Storage & Cloudflare Edge",
    impact: "Flagship SaaS @ Ruieon · Live in Production",
    stack: ["Next.js", "TypeScript", "WebSockets", "AWS S3", "Cloudflare", "i18n"],
    repoUrl: "https://ruieon.com",
    repoLabel: "Ruieon",
    liveUrl: "https://eduapplify.com/en",
    liveLabel: "Visit EduApplify",
  },
  {
    slug: "lumacam",
    title: "LumaCam",
    subtitle: "18-Module Native Android Camera & Computational Imaging App",
    year: "2026",
    description:
      "100% on-device native Android camera application delivering DSLR manual RAW/DNG controls, computational Night/HDR/Portrait pipelines, 4K GPU-filtered video recording, real-time 3D .cube LUTs, and built-in photo/video editors with zero internet permissions.",
    architecture:
      "Jetpack Compose UI -> 18 Gradle Modules (Camera2 + CameraX + OpenGL ES 3.0 + OpenCV + MediaPipe + Media3) -> 100% On-Device Storage",
    impact: "18 Modules · Signed APK Release · Zero Trackers",
    stack: ["Kotlin", "Jetpack Compose", "Camera2", "OpenGL ES 3.0", "OpenCV", "MediaPipe"],
    repoUrl: "https://github.com/mosarrofcodes/LumaCam",
    repoLabel: "GitHub",
    liveUrl: "https://github.com/mosarrofcodes/LumaCam/releases/latest",
    liveLabel: "Download APK",
  },
  {
    slug: "clickcart-ecommerce",
    title: "ClickCart",
    subtitle: "Full-Stack E-Commerce Platform",
    year: "2026",
    description:
      "Production-grade e-commerce storefront featuring NextAuth v5 authentication, Zustand cart state, Cloudinary media management, Resend transactional emails, Zod validation, and automated Jest + Playwright E2E test coverage.",
    architecture:
      "Next.js 16 + React 19 + Zustand -> Server Actions & Route Handlers (NextAuth v5 + Zod) -> Prisma ORM + Database + Cloudinary",
    impact: "Live at clickcarts.me · Jest + Playwright E2E",
    stack: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Zustand", "Playwright"],
    repoUrl: "https://github.com/mosarrofcodes/clickcart-ecommerce",
    repoLabel: "GitHub",
    liveUrl: "https://www.clickcarts.me/",
    liveLabel: "Live Site",
  },
  {
    slug: "resumepilot",
    title: "ResumePilot",
    subtitle: "Web & Electron Desktop Resume Builder + Analyzer",
    year: "2026",
    description:
      "Full-stack resume builder and analyzer shipping both a React 19 + Vite web app and a sandboxed Electron desktop app with OS-encrypted session storage, PDF/DOCX parsing, and print-ready PDF export.",
    architecture:
      "React 19 + Vite / Sandboxed Electron Main Process -> Express 5 REST API (JWT + Helmet + pdf-parse + mammoth) -> MySQL 8",
    impact: "Web + Electron Desktop · Express 5 + MySQL",
    stack: ["React", "Electron", "Express.js", "MySQL", "JWT", "Tailwind CSS"],
    repoUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-Frontend",
    repoLabel: "Frontend",
    liveUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-backend",
    liveLabel: "Backend API",
  },
  {
    slug: "portfolio-rest-api",
    title: "Portfolio REST API",
    subtitle: "Standalone Express 5 + Prisma + PostgreSQL Backend",
    year: "2026",
    description:
      "Clean TypeScript backend API demonstrating production REST patterns: layered middleware (Helmet, CORS, centralized error handling), strict Zod schema validation, Prisma ORM on Neon PostgreSQL, and HttpOnly JWT cookie authentication.",
    architecture:
      "Express 5 + TypeScript (Helmet + CORS + Zod + JWT Auth Middleware) -> Prisma ORM -> Neon PostgreSQL",
    impact: "Type-Safe REST · HttpOnly JWT · Prisma + SQL",
    stack: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma", "Zod"],
    repoUrl: "https://github.com/mosarrofcodes/portfolio-backend",
    repoLabel: "GitHub",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ruieon",
    org: "Ruieon Technology",
    orgUrl: "https://ruieon.com",
    role: "Software Engineer · EduApplify",
    location: "Dhaka, Bangladesh",
    description:
      "Building and scaling EduApplify (eduapplify.com), a multi-tenant B2B SaaS platform for university admissions—developing Next.js App Router interfaces, real-time partner collaboration via REST APIs & WebSockets, AWS S3 document pipelines, and bilingual EN/中文 experiences.",
    dateRange: "Present",
  },
  {
    id: "independent",
    org: "Independent Product Engineering",
    role: "Full-Stack Web, Desktop & Native Android Developer",
    location: "Dhaka, Bangladesh",
    description:
      "Architected and shipped production software across web, desktop, and mobile: LumaCam (18-module Kotlin/OpenGL ES native Android camera app), ClickCart (Next.js + Prisma e-commerce platform), and ResumePilot (React + Electron + Express/MySQL desktop suite).",
    dateRange: "2024 — Present",
  },
  {
    id: "hstu",
    org: "Hajee Mohammad Danesh Science and Technology University (HSTU)",
    role: "B.Sc. in Computer Science & Engineering",
    location: "Bangladesh",
    description:
      "Building strong computer science fundamentals across Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Computer Networks, and Software Architecture.",
    dateRange: "Undergraduate",
  },
];

export const NOTES: NoteItem[] = [
  {
    slug: "realtime-saas-nextjs-websockets-s3",
    title: "Architecting Multi-Tenant SaaS: Next.js, WebSockets & AWS S3",
    excerpt:
      "Patterns for combining Next.js App Router, real-time WebSocket updates, strict CSP security, and cloud document pipelines.",
    content:
      "Multi-tenant B2B workspaces require instant synchronization across staff and external partners without sacrificing security. Combining Next.js App Router with dedicated REST and WebSocket services, strict nonce-based Content Security Policy headers, and AWS S3 object storage delivers responsive document workflows that scale cleanly across regions.",
    date: "Dec 2026",
    readTime: "6 min read",
  },
  {
    slug: "modular-android-camera2-opengl",
    title: "Structuring an 18-Module Native Android Camera App with OpenGL ES",
    excerpt:
      "Why splitting Camera2, computational pipelines, GPU shaders, and Media3 editing into isolated Gradle modules keeps Android builds fast.",
    content:
      "Camera applications combine tight hardware control (Camera2 manual exposure, RAW/DNG buffers) with real-time GPU rendering (OpenGL ES 3.0 shaders and 3D LUTs) and media encoding. Separating camera engines, beauty/filter shaders, computational photography, and photo/video editors into focused Gradle modules enforces clean boundaries and speeds up incremental builds.",
    date: "Nov 2026",
    readTime: "5 min read",
  },
  {
    slug: "securing-fullstack-apis-zod-jwt",
    title: "Securing Full-Stack APIs with Zod Validation & HttpOnly JWT Cookies",
    excerpt:
      "Practical patterns for trusting zero client input, normalizing error responses, and keeping session tokens safe from XSS.",
    content:
      "Never rely on client-side form checks alone. Validating every incoming request body with Zod on the server catches malformed payloads immediately with clear 400 responses, while storing signed JWTs inside HttpOnly, SameSite cookies protects sessions from client-side script access.",
    date: "Oct 2026",
    readTime: "4 min read",
  },
];
