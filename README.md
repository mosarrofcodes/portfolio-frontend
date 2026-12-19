# Portfolio Frontend

Modern CSE software engineer portfolio frontend built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Connects to the separate [`portfolio-backend`](https://github.com/mosarrofcodes/portfolio-backend) Express + PostgreSQL REST API.

## Key Features

- **Scroll-Linked Hero → Sticky Profile Card:** Full-width Hero smoothly morphs into a docked sticky left profile card on scroll (`useScroll` + `useSpring` + `useTransform`).
- **Live Backend & Database Health:** Displays live status from `GET /api/health` (Express + Neon PostgreSQL).
- **Dynamic PostgreSQL Sections:** Projects (with clickable system architecture modals), Experience & HSTU Education, and Engineering Notes reader.
- **Validated Contact Form:** Submits messages to `POST /api/contact` with real Zod error feedback.
- **Protected Admin Dashboard (`/admin`):** HttpOnly JWT cookie authentication with full project & message CRUD.
- **Command Palette (`Ctrl+K` / `⌘K`):** Instant keyboard navigation, email copy, GitHub & Admin shortcuts.

## Local Setup

```bash
npm install
cp .env.example .env.local
# Ensure NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

Open `http://localhost:3000` (with [`portfolio-backend`](https://github.com/mosarrofcodes/portfolio-backend) running on port `5000`).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Next.js dev server |
| `npm run build` | Production build & TypeScript check |
| `npm run start` | Run production build |
| `npm run lint` | Run ESLint |
