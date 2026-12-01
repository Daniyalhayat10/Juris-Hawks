export const dynamic = "force-dynamic";

import { db } from "@/db";
import { practiceAreas, teamMembers, articles, testimonials, contactSubmissions } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import Link from "next/link";

async function count(table: PgTable) {
  const [row] = await db.select({ count: sql<number>`count(*)` }).from(table);
  return Number(row?.count ?? 0);
}

export default async function AdminDashboard() {
  const [pa, tm, ar, ts, newMessages] = await Promise.all([
    count(practiceAreas),
    count(teamMembers),
    count(articles),
    count(testimonials),
    db.select().from(contactSubmissions).where(eq(contactSubmissions.status, "new")),
  ]);

  const cards = [
    { label: "Practice Areas", value: pa, href: "/admin/practice-areas" },
    { label: "Team Members", value: tm, href: "/admin/team" },
    { label: "Published Insights", value: ar, href: "/admin/articles" },
    { label: "Testimonials", value: ts, href: "/admin/testimonials" },
    { label: "New Messages", value: newMessages.length, href: "/admin/messages" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Overview of the chambers website content.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-xl border border-line bg-paper-deep p-5 transition-colors hover:border-oxblood/40"
          >
            <div className="font-display text-3xl text-oxblood">{c.value}</div>
            <div className="mt-1 text-xs text-muted">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-line bg-paper-deep p-6 text-sm text-muted">
        This dashboard runs against a live SQLite database (via Drizzle ORM).
        Swap <code className="rounded bg-paper px-1.5 py-0.5 text-oxblood">DATABASE_URL</code> to
        a Postgres/Supabase connection string when you&rsquo;re ready to go to production &mdash;
        the schema and every query in <code className="rounded bg-paper px-1.5 py-0.5 text-oxblood">src/db</code> carry over unchanged.
      </div>
    </div>
  );
}
