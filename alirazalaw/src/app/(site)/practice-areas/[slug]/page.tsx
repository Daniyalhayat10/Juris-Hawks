import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getArea(slug: string) {
  const [row] = await db.select().from(practiceAreas).where(eq(practiceAreas.slug, slug));
  return row;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) return {};
  return { title: area.name, description: area.shortDescription };
}

export default async function PracticeAreaDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area || !area.published) notFound();

  const process: string[] = JSON.parse(area.processSteps || "[]");
  const faqs: { q: string; a: string }[] = JSON.parse(area.faqs || "[]");
  const notable: string[] = JSON.parse(area.notableMatters || "[]");

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{area.eyebrow}</div>
        <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          {area.name}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-stone">{area.shortDescription}</p>

        <div className="mt-12 space-y-4 border-t border-panel-line pt-12">
          <h2 className="font-display text-2xl">Overview</h2>
          <p className="whitespace-pre-line text-base leading-relaxed text-white/80">{area.overview}</p>
        </div>

        {process.length > 0 && (
          <div className="mt-14 border-t border-panel-line pt-12">
            <h2 className="font-display text-2xl">How It Typically Proceeds</h2>
            <ol className="mt-6 space-y-4">
              {process.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-mono text-sm text-gold-bright">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-relaxed text-white/80">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {notable.length > 0 && (
          <div className="mt-14 border-t border-panel-line pt-12">
            <h2 className="font-display text-2xl">Representative Matters</h2>
            <ul className="mt-6 space-y-3">
              {notable.map((m, i) => (
                <li key={i} className="text-sm leading-relaxed text-white/80">&mdash; {m}</li>
              ))}
            </ul>
          </div>
        )}

        {faqs.length > 0 && (
          <div className="mt-14 border-t border-panel-line pt-12">
            <h2 className="font-display text-2xl">Frequently Asked Questions</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f, i) => (
                <div key={i}>
                  <div className="font-medium text-white">{f.q}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex items-center justify-between rounded-2xl border border-panel-line bg-panel p-7">
          <div>
            <div className="font-display text-xl">Discuss a {area.name.toLowerCase()} matter</div>
            <div className="mt-1 text-sm text-stone">Consultations are conducted directly with Ali Raza.</div>
          </div>
          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink"
          >
            Book Consultation <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
