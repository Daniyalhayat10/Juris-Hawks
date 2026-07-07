import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Insights | Juris Hawks",
  description: "Articles, case notes and publications from Juris Hawks.",
};

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const articles = await getArticles();

  return (
    <>
      <PageHero
        eyebrow="Publications"
        title="Insights"
        description="Case notes, explainers and publications from the Juris Hawks team — written for clients, not just for other lawyers."
      />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          {articles.length === 0 ? (
            <p className="text-sm text-ink-900/60 dark:text-parchment-200/60">
              No articles published yet. Check back soon.
            </p>
          ) : (
            <div className="space-y-6">
              {articles.map((a, i) => (
                <Reveal key={a.id} delay={(i % 4) * 0.06}>
                  <Link
                    href={`/insights/${a.slug}`}
                    className="group grid gap-5 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 transition hover:border-brass hover:shadow-lg dark:border-parchment-200/10 dark:bg-ink-900 sm:grid-cols-[200px_1fr] sm:p-6"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image src={a.coverImage} alt={a.title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                        {a.category} · {a.readMinutes} min read
                      </p>
                      <h2 className="mb-2 font-display text-xl font-semibold leading-snug">
                        {a.title}
                      </h2>
                      <p className="mb-3 text-sm leading-relaxed text-ink-900/60 dark:text-parchment-200/60">
                        {a.excerpt}
                      </p>
                      <span className="flex items-center gap-2 text-sm font-semibold text-ink-900 group-hover:text-brass-dark dark:text-parchment-100 dark:group-hover:text-brass-light">
                        Read article
                        <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
