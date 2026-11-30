import { db } from "@/db";
import { articles } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description: "Commentary and analysis on Pakistani law from Ali Raza, Advocate of the Supreme Court of Pakistan.",
};

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const rows = await db
    .select()
    .from(articles)
    .where(eq(articles.published, true))
    .orderBy(desc(articles.publishedAt));

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          Insights
        </div>
        <h1 className="mt-3 max-w-xl font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          Commentary on
          <br /> Pakistani law.
        </h1>

        <div className="mt-16 divide-y divide-panel-line border-t border-panel-line">
          {rows.map((a) => (
            <Link
              key={a.slug}
              href={`/insights/${a.slug}`}
              className="group grid grid-cols-1 gap-3 py-8 transition-colors sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-stone/60">
                  {a.publishedAt} &middot; {a.readingTime}
                </div>
                <h2 className="mt-2 font-display text-2xl tracking-tight transition-colors group-hover:text-gold-bright sm:text-3xl">
                  {a.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">{a.excerpt}</p>
              </div>
              <ArrowUpRight
                size={18}
                className="hidden shrink-0 self-start text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-bright sm:block"
              />
            </Link>
          ))}
          {rows.length === 0 && (
            <div className="py-16 text-center text-sm text-stone">
              No published articles yet.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
