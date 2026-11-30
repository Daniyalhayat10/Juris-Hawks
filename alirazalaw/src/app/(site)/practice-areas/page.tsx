import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice Areas",
  description: "Twelve areas of practice before Pakistan's superior courts and specialized tribunals.",
};

export const dynamic = "force-dynamic";

export default async function PracticeAreasPage() {
  const areas = await db
    .select()
    .from(practiceAreas)
    .where(eq(practiceAreas.published, true))
    .orderBy(asc(practiceAreas.order));

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          Areas of Practice
        </div>
        <h1 className="mt-3 max-w-2xl font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          Advice built on the discipline
          <br /> of a single practitioner.
        </h1>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-panel-line bg-panel-line sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <Link
              key={a.slug}
              href={`/practice-areas/${a.slug}`}
              className="group flex flex-col justify-between gap-8 bg-ink p-7 transition-colors hover:bg-panel"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-gold">
                  {a.eyebrow}
                </div>
                <h2 className="mt-2 font-display text-2xl tracking-tight group-hover:text-gold-bright">
                  {a.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone">{a.shortDescription}</p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-bright"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
