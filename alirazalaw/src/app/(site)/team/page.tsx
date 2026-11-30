import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { asc } from "drizzle-orm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Team" };
export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const rows = await db.select().from(teamMembers).orderBy(asc(teamMembers.order));

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Chambers</div>
        <h1 className="mt-3 max-w-xl font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          Counsel
        </h1>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {rows.map((m) => {
            const education: string[] = JSON.parse(m.education || "[]");
            const specialization: string[] = JSON.parse(m.specialization || "[]");
            const courts: string[] = JSON.parse(m.courtAdmissions || "[]");
            return (
              <div key={m.slug} className="rounded-2xl border border-panel-line bg-panel p-8">
                <div className="aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-xl bg-[linear-gradient(160deg,#141a22,#0b0f14)]">
                  <div className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-widest text-stone/50">
                    Portrait
                  </div>
                </div>
                <h2 className="mt-6 font-display text-2xl tracking-tight">{m.name}</h2>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-gold">
                  {m.designation}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone">{m.bio}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {specialization.map((s) => (
                    <span key={s} className="rounded-full border border-panel-line px-3 py-1 text-xs text-white/70">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-panel-line pt-5 text-xs text-stone">
                  <div>
                    <div className="text-stone/50">Education</div>
                    {education.map((e) => (
                      <div key={e} className="mt-1 text-white/70">{e}</div>
                    ))}
                  </div>
                  <div>
                    <div className="text-stone/50">Court Admissions</div>
                    {courts.map((c) => (
                      <div key={c} className="mt-1 text-white/70">{c}</div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
