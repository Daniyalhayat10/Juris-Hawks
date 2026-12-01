import { db } from "@/db";
import { articles } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Insights",
  description: "Short, plain-English writing on Pakistani law from Ali Raza Rao, advocate in Islamabad.",
};

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const rows = await db
    .select()
    .from(articles)
    .where(eq(articles.published, true))
    .orderBy(desc(articles.publishedAt));

  return (
    <main>
      <PageHeader
        number="05"
        label="Insights"
        title={
          <>
            Notes on the law, <span className="text-accent">in plain English.</span>
          </>
        }
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
          {rows.length === 0 ? (
            <div className="max-w-xl border-t border-ink/80 pt-8">
              <p className="display text-3xl">Nothing published yet.</p>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                Articles will appear here once they are written and published from
                the admin panel.
              </p>
            </div>
          ) : (
            <div className="border-t border-ink/80">
              {rows.map((a) => (
                <Link
                  key={a.slug}
                  href={`/insights/${a.slug}`}
                  className="group grid gap-3 border-b border-line py-9 sm:grid-cols-[10rem_1fr_2rem] sm:gap-10"
                >
                  <div className="label text-muted">
                    {a.publishedAt}
                    <br />
                    <span className="normal-case tracking-normal">{a.readingTime}</span>
                  </div>
                  <div>
                    <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)] transition-colors group-hover:text-accent">
                      {a.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{a.excerpt}</p>
                  </div>
                  <span aria-hidden className="hidden text-xl text-muted transition-all group-hover:translate-x-1 group-hover:text-accent sm:block">
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
