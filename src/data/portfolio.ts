import type { ExperienceItem, NoteItem, Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    slug: "eduapplify",
    title: "EduApplify",
    tag: "Ruieon · Live SaaS",
    subtitle: "Multi-Tenant Admissions SaaS · Ruieon Technology",
    year: "2026",
    summary:
      "Multi-tenant university admissions SaaS with automated form packs, portal autofill, and live partner sync.",
    description:
      "Flagship B2B SaaS platform at Ruieon Technology—unifies student records from passports and transcripts, generates university Word/Excel packs, automates portal submissions, and keeps global partner teams synced in real time.",
    architecture:
      "Next.js App Router (RSC + Bilingual EN/中文 i18n + Strict CSP) -> REST API & WebSockets (wss://api.eduapplify.com) -> AWS S3 Storage & Cloudflare Edge",
    impact: "Flagship SaaS @ Ruieon · Live in Production",
    stack: ["Next.js", "TypeScript", "WebSockets", "AWS S3"],
    repoUrl: "https://ruieon.com",
    repoLabel: "Company",
    liveUrl: "https://eduapplify.com/en",
    liveLabel: "Live",
  },
  {
    slug: "lumacam",
    title: "LumaCam",
    tag: "Native Android",
    subtitle: "18-Module On-Device Android Camera App",
    year: "2026",
    summary:
      "18-module on-device Android camera app with DSLR manual RAW controls, GPU shaders, and 4K video.",
    description:
      "100% on-device native Android camera application delivering manual RAW/DNG photography, Night/HDR/Portrait computational pipelines, real-time 3D .cube LUTs, GPU video recording, and built-in photo/video editors with zero internet permissions.",
    architecture:
      "Jetpack Compose UI -> 18 Gradle Modules (Camera2 + CameraX + OpenGL ES 3.0 + OpenCV + MediaPipe + Media3) -> On-Device Storage",
    impact: "18 Modules · Signed APK · Zero Trackers",
    stack: ["Kotlin", "Jetpack Compose", "Camera2", "OpenGL ES"],
    repoUrl: "https://github.com/mosarrofcodes/LumaCam",
    repoLabel: "Code",
    liveUrl: "https://github.com/mosarrofcodes/LumaCam/releases/latest",
    liveLabel: "APK",
  },
  {
    slug: "clickcart-ecommerce",
    title: "ClickCart",
    tag: "Full-Stack Web",
    subtitle: "Full-Stack E-Commerce Platform",
    year: "2026",
    summary:
      "E-commerce platform with NextAuth v5, Zustand cart, Cloudinary uploads, and Playwright E2E tests.",
    description:
      "Production e-commerce storefront featuring NextAuth v5 authentication, Zustand cart state, Cloudinary media management, Resend transactional emails, Zod validation, and Jest + Playwright test coverage.",
    architecture:
      "Next.js 16 + React 19 + Zustand -> Server Actions & Route Handlers (NextAuth v5 + Zod) -> Prisma ORM + Database + Cloudinary",
    impact: "Live at clickcarts.me · Jest + Playwright",
    stack: ["Next.js", "Prisma", "Zustand", "Playwright"],
    repoUrl: "https://github.com/mosarrofcodes/clickcart-ecommerce",
    repoLabel: "Code",
    liveUrl: "https://www.clickcarts.me/",
    liveLabel: "Live",
  },
  {
    slug: "resumepilot",
    title: "ResumePilot",
    tag: "Web + Desktop",
    subtitle: "Web & Electron Resume Builder + Analyzer",
    year: "2026",
    summary:
      "React & Electron resume builder + analyzer with OS-encrypted sessions, DOCX/PDF parsing, and PDF export.",
    description:
      "Full-stack resume platform shipping both a React 19 + Vite web app and a sandboxed Electron desktop app with OS-encrypted token storage, resume analysis, and print-ready PDF export.",
    architecture:
      "React 19 + Vite / Sandboxed Electron Main Process -> Express 5 REST API (JWT + Helmet + pdf-parse + mammoth) -> MySQL 8",
    impact: "Web + Electron Desktop · Express 5 + MySQL",
    stack: ["React", "Electron", "Express 5", "MySQL"],
    repoUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-Frontend",
    repoLabel: "Frontend",
    liveUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-backend",
    liveLabel: "API",
  },
  {
    slug: "banglakidsacademy",
    title: "BanglaKidsAcademy",
    tag: "Unity · In Dev",
    subtitle: "Interactive Bangla Kids Learning Game (6-Member Team)",
    year: "2026",
    summary:
      "Bangla kids learning Android app built in Unity 6 & C# with 13 mini-games, native voice AI, and ML Kit safety.",
    description:
      "Collaborative 6-member Bangla educational Android game featuring animated 2D rigged mascots, 13 interactive learning modules (Bangla finger tracing, counting, stories, quizzes, memory), native Android Bangla speech/TTS, and on-device screen-time & face-distance wellbeing alerts.",
    architecture:
      "Unity 6 (C# + URP 2D + UI Toolkit UXML/USS) -> Native Android Java Plugins (SpeechRecognizer bn-BD + TTS + Camera2 / Google ML Kit Face Distance + Locked Video)",
    impact: "6-Member Team · 13 Modules · In Development",
    stack: ["Unity 6", "C#", "Android Java", "ML Kit"],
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
      "Building EduApplify's Next.js App Router frontend, REST APIs, real-time WebSocket workflows, bilingual EN/中文 i18n, and AWS S3 document pipelines.",
    dateRange: "Feb 2025 — Present",
  },
  {
    id: "independent",
    org: "Independent Product Engineering",
    role: "Full-Stack & Native Android Developer",
    location: "Dhaka, Bangladesh",
    description:
      "Built LumaCam (Kotlin/OpenGL ES), ClickCart (Next.js/Prisma), ResumePilot (Electron/MySQL), and BanglaKidsAcademy (Unity 6/C#).",
    dateRange: "2024 — Present",
  },
  {
    id: "hstu",
    org: "Hajee Mohammad Danesh Science and Technology University (HSTU)",
    role: "B.Sc. in Computer Science & Engineering · CGPA 3.58 / 4.00",
    location: "Dinajpur, Bangladesh",
    description:
      "Core foundations in Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and System Design.",
    dateRange: "2023 — 2027 (Expected)",
  },
];

export const NOTES: NoteItem[] = [
  {
    slug: "realtime-saas-nextjs-websockets-s3",
    title: "Architecting Multi-Tenant SaaS: Next.js, WebSockets & AWS S3",
    excerpt:
      "Combining Next.js App Router, live WebSocket sync, strict CSP security, and cloud document pipelines.",
    content:
      "Multi-tenant B2B workspaces require instant synchronization across staff and external partners without sacrificing security. Combining Next.js App Router with dedicated REST and WebSocket services, strict nonce-based Content Security Policy headers, and AWS S3 object storage delivers responsive document workflows that scale cleanly across regions.",
    date: "Dec 2026",
    readTime: "6 min",
  },
  {
    slug: "modular-android-camera2-opengl",
    title: "Structuring an 18-Module Android Camera App with OpenGL ES",
    excerpt:
      "Splitting Camera2, computational pipelines, GPU shaders, and Media3 editing into isolated Gradle modules.",
    content:
      "Camera applications combine tight hardware control (Camera2 manual exposure, RAW/DNG buffers) with real-time GPU rendering (OpenGL ES 3.0 shaders and 3D LUTs) and media encoding. Separating camera engines, beauty/filter shaders, computational photography, and photo/video editors into focused Gradle modules enforces clean boundaries and speeds up incremental builds.",
    date: "Nov 2026",
    readTime: "5 min",
  },
  {
    slug: "securing-fullstack-apis-zod-jwt",
    title: "Securing Full-Stack APIs with Zod & HttpOnly JWT Cookies",
    excerpt:
      "Validating zero-trust payloads on the server and protecting auth tokens from client-side XSS.",
    content:
      "Never rely on client-side form checks alone. Validating every incoming request body with Zod on the server catches malformed payloads immediately with clear 400 responses, while storing signed JWTs inside HttpOnly, SameSite cookies protects sessions from client-side script access.",
    date: "Oct 2026",
    readTime: "4 min",
  },
];
