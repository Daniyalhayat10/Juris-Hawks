# Ali Raza — Advocate, Supreme Court of Pakistan

Premium Next.js 15 website and CMS for Ali Raza's law practice, Islamabad.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** — custom design tokens (deep ink navy, antique gold, deep emerald, Fraunces serif display + Inter body + JetBrains Mono for labels)
- **Framer Motion** — page and scroll animations
- **Drizzle ORM** + **Postgres** (Supabase) via `postgres-js`
- **jose** — JWT session auth for the admin panel (httpOnly cookies)
- **Zod** — form/API validation

## Getting started

```bash
npm install
npm run db:migrate   # applies the schema to the database in DATABASE_URL
npm run db:seed      # loads practice areas, team, articles, testimonials, admin user
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the CMS.

**Seed admin login:** `admin@alirazalaw.pk` / `ChangeMe123!` — change this immediately after first login (or edit `src/db/seed.ts` before seeding).

## Project structure

```
src/
  app/
    (site)/              # public pages — share Navbar + Footer via layout.tsx
      page.tsx            # homepage
      about/
      practice-areas/
        [slug]/           # dynamic practice area detail pages
      team/
      contact/
    admin/
      login/              # outside the auth-gated layout
      (dashboard)/         # sidebar shell, protected by middleware.ts
        practice-areas/    # full CRUD — the pattern to replicate for other content types
        team/ articles/ testimonials/ messages/   # listing views (read-only for now)
    api/
      auth/                # login / logout (sets the session cookie)
      admin/practice-areas/ # CRUD API used by the admin panel
      contact/             # public contact form submission endpoint
  components/
    home/                  # hero, trust metrics, practice area grid, testimonials, CTAs
    layout/                # navbar, footer
    admin/                 # admin form + logout button
    contact/               # contact form
  db/
    schema.ts              # all Drizzle models (practice areas, team, articles, testimonials, contact, admin users)
    index.ts                # DB client — see comment for the Postgres/Supabase swap
    seed.ts                 # seed data with real, rewritten copy
  lib/
    auth.ts                 # session create/read/destroy
    utils.ts
  middleware.ts              # protects /admin/* except /admin/login
```

## Moving to a live production database (Supabase/Postgres)

Everything is written against Drizzle's query builder, so the swap is small:

1. Create a Supabase project (or any Postgres instance) and grab the connection string.
(Already done in v4: the code now runs on Postgres. Steps 2 to 4 of the old swap no longer apply.)
5. Run `npx drizzle-kit generate && npx drizzle-kit migrate`, then `npm run db:seed`.

No query call sites change — every `db.select().from(...)` in the app stays exactly as written.

## What's built vs. what's next

**Fully built and live:**
- Homepage (cinematic hero, trust metrics, practice area index, about teaser, testimonials carousel, quick court access, contact CTA)
- Practice Areas — public index + dynamic detail pages (overview, process, FAQs, notable matters) for all 12 areas, **plus full admin CRUD** (create/edit/delete)
- Team, About, Contact (working form → saves to DB → shows in admin inbox), FAQ, Privacy, Terms
- Insights — public article index + reader pages, pulling from the DB, with Article schema markup
- Custom 404 page
- Dynamic `sitemap.xml` and `robots.ts`, generated from live DB content
- `LegalService` JSON-LD on every page (site-wide), `FAQPage` schema on `/faq`, `Article` schema on each insight
- Floating WhatsApp button (verified number, discreet placement, doesn't block mobile content)
- Admin auth (JWT session, protected routes via middleware)
- Admin dashboard with live content counts

**Scaffolded, ready to extend:**
- Team / Articles / Testimonials admin panels currently show read-only lists. Wiring up full create/edit forms is a direct copy of the Practice Areas pattern (`src/components/admin/practice-area-form.tsx` + the two API route files) — a quick follow-up.
- Individual practice-area landing pages currently share one template; a flagship visual treatment for Cyber Crime (network visuals, evidence timeline) can be layered on top of the same data model without touching the schema.
- Search across practice areas and insights is not yet built.

**Deliberately not built, and why:**
- No GSAP/Lenis — Framer Motion already covers every motion effect asked for (scroll reveals, parallax, cursor response); running three animation libraries side by side would bloat the bundle for no visible gain.
- The database is Postgres. Locally and on Vercel it reads `DATABASE_URL` (Supabase pooled connection string).
- No fabricated case outcomes, client names, awards, or statistics anywhere in the copy — only what was actually provided (name, bar status, contact details, practice areas) is presented as fact.

## Design notes

- Palette: deep ink (`#0b0f14`), antique gold (`#b08d57`), deep emerald (`#1f4d3d`), warm paper (`#f6f3ec`) — see `src/app/globals.css` `@theme` block.
- Typography: Fraunces (display/serif headlines), Inter (body), JetBrains Mono (eyebrows, labels, credentials) — deliberately unusual for a law firm, ties "legal precision" to a modern editorial register.
- Signature motif: the **docket strip** — a thin credential ticker styled after a court docket header, used under the hero and repeated in the footer for Quick Court Access.


## Design and content notes (v2)

- Design system lives in `src/app/globals.css` (paper, ink, one oxblood accent) with Instrument Serif and Hanken Grotesk.
- Real photos are in `public/images`. Only photographs of Ali, his office, his lecture, and real press and TV coverage are used.
- Nothing on the site states a number, year count, case result, award or client quote. Add real ones from the admin panel when they are confirmed.
- The bar enrolment and court admissions line is deliberately left out until Ali confirms it. Older material says "Advocate High Court", so check before publishing.
- Re-running `npm run db:seed` resets practice areas, team, categories and the admin user. It does not delete contact messages.

## Motion layer (v3)
Lenis smooth scroll, a once-per-session intro curtain, masked headline reveals, scroll-driven word reveal, a pinned horizontal press gallery, a marquee ticker, film grain on dark sections and a cursor ring on desktop. All of it is switched off for visitors with reduced-motion set. Files: `components/layout/{smooth-scroll,intro,cursor}.tsx`, `components/ui/{mask-lines,scroll-words,ticker}.tsx`.


## Database and deploy (v4)
1. Create a Supabase project. Copy the Transaction pooler connection string.
2. Put it in `.env.local` as `DATABASE_URL=...` (see `.env.example`), plus a long random `SESSION_SECRET`.
3. `npm run db:migrate` then `npm run db:seed`.
4. Vercel: import the repo, set Root Directory to `alirazalaw`, add `DATABASE_URL` and `SESSION_SECRET` as environment variables, deploy.
