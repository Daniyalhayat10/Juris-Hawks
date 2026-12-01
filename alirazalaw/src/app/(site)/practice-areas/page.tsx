import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Practice areas",
  description:
    "Criminal, constitutional, corporate, cyber crime, tax, banking, family, civil and other areas of law, from Islamabad.",
};

export const dynamic = "force-dynamic";

export default async function PracticeAreasPage() {
  const areas = await db
    .select()
    .from(practiceAreas)
    .where(eq(practiceAreas.published, true))
    .orderBy(asc(practiceAreas.order));

  return (
    <main>
      <PageHeader
        number="02"
        label="Practice areas"
        title={
          <>
            Twelve areas of law, <span className="text-accent">one office.</span>
          </>
        }
        intro="Open an area to see how a case usually runs and the questions people ask first."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
          <ul className="border-t border-ink/80">
            {areas.map((a, i) => (
              <li key={a.slug} className="border-b border-line">
                <Link
                  href={`/practice-areas/${a.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-7 sm:grid-cols-[4rem_1fr_1fr_2rem] sm:gap-x-8"
                >
                  <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="display block text-[clamp(1.8rem,3vw,2.8rem)] transition-transform duration-500 group-hover:translate-x-2 group-hover:text-accent">
                      {a.name}
                    </span>
                    <span className="label mt-2 block text-muted">{a.eyebrow}</span>
                  </span>
                  <span className="col-start-2 text-[15px] leading-snug text-ink-soft sm:col-start-auto">
                    {a.shortDescription}
                  </span>
                  <span
                    aria-hidden
                    className="hidden text-xl text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-accent sm:block"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
