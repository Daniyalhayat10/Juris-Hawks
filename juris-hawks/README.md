# Juris Hawks — Website

A Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion website for
**Juris Hawks — Advocates & Corporate Counsel**, built around a firm-branded "case
docket" design language (brass / maroon / ink / parchment, Fraunces + Inter type),
with a light/dark toggle and a built-in admin panel for publishing Insights articles.

## What's included

- **Public site**: Home, About, Our Team, Practice Areas (+ individual practice
  pages), Insights (articles list + individual article pages), Contact.
- **Admin panel** at `/admin`: password-protected dashboard to create, edit and
  delete Insights articles. Articles are stored in `data/articles.json` and served
  through API routes in `app/api`.
- **WhatsApp floating button** and quick-court-access links (IHC, LHC, PHC, SHC)
  in both the homepage and the footer, as requested.
- All real images and firm details you supplied are already wired in under
  `public/images` and `lib/data.ts`.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Admin panel

Go to `http://localhost:3000/admin`.

Default password: **JurisHawks#2026**

**Change this before putting the site online.** Copy `.env.local.example` to
`.env.local` and set your own values:

```bash
cp .env.local.example .env.local
```

```
ADMIN_PASSWORD=your-own-password
ADMIN_SESSION_SECRET=a-long-random-string
```

## Editing firm content

Almost everything that isn't an article (team bios, practice area copy,
testimonials, court links, contact details) lives in one file:

```
lib/data.ts
```

Edit the text there and it updates across the whole site — no need to touch
individual pages.

## Important note on the admin panel & deployment

The admin panel writes articles to a JSON file on disk
(`data/articles.json`). This works well on:

- Your own VPS / server (`npm run build && npm run start`)
- Any Node.js hosting that keeps a persistent filesystem

It will **not persist** on purely serverless/edge platforms (e.g. Vercel's
default serverless functions, static export) because the filesystem resets
between requests. If you deploy there, swap `lib/articles.ts` for a real
database (Postgres, MongoDB, Supabase, etc.) — the function signatures are
already isolated in that one file, so the rest of the app doesn't need to change.

## Replacing placeholder content

A few things were left clearly marked so they're easy to find and swap out:

- **Notable Clients & Outcomes** (`components/NotableOutcomes.tsx`): currently
  shows credibility markers (courts of appearance, media presence, the FIA
  training engagement) rather than named clients or invented statistics, since
  none were provided. Swap in real client logos/results once available.
- **Second team member** (`lib/data.ts` → `team`): a placeholder "Certified
  Mediator" entry — replace with the actual person's name, photo and bio.
- **Article cover images**: currently reused from the provided photo set.
  Add new images to `public/images` and reference them in `lib/articles.ts` /
  the admin "New Article" form as you publish more.

## Tech stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS (custom brass/maroon/ink/parchment theme + dark mode via class)
- Framer Motion (scroll reveals, hero animation)
- lucide-react (icons)
- Google Fonts: Fraunces (display), Inter (body), JetBrains Mono (case captions)

## Production build

```bash
npm run build
npm run start
```
