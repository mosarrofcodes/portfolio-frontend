# Royhed Mosarrof — Software Engineer Portfolio

**Live Site:** [https://royhedmosarrof.vercel.app/](https://royhedmosarrof.vercel.app/)

Fast, industry-standard software engineer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **Zod**, and **Resend**.

## Highlights

- **Zero Cold Starts:** 100% standalone Next.js app with static/server-rendered data (`src/data/portfolio.ts`) for instant loading and strong SEO (`robots.ts`, `sitemap.ts`).
- **Shared-Element Hero → Sticky Left Card Morph:** Uses Framer Motion `<LayoutGroup>` + `layoutId` so the circular profile photo and bio physically glide from the top Hero into a fixed left profile card on scroll with zero duplicate elements.
- **Built-In Contact API (`/api/contact`):** Validated server-side with **Zod** and delivered directly to Gmail via **Resend**.
- **Keyboard Command Palette (`Ctrl+K` / `⌘K`):** Instant section jumping and link actions without navbar clutter.

## Local Setup

```bash
npm install
cp .env.example .env.local
# Optional: add RESEND_API_KEY from https://resend.com to receive live emails
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Import `mosarrofcodes/portfolio-frontend` on [Vercel](https://vercel.com).
2. Add `RESEND_API_KEY` under **Settings → Environment Variables**.
3. Click **Deploy**.
