import { db } from "@/db";
import { articles } from "@/db/schema";
import { eq, desc, ne } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getArticle(slug: string) {
  const [row] = await db.select().from(articles).where(eq(articles.slug, slug));
  return row;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: "article" },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article || !article.published) notFound();

  const related = await db
    .select()
    .from(articles)
    .where(ne(articles.slug, slug))
    .orderBy(desc(articles.publishedAt))
    .limit(2);

  const paragraphs = article.content.split("\n\n").filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Person", name: article.authorName },
    datePublished: article.publishedAt,
  };

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-2xl px-6 sm:px-10">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} /> Insights
        </Link>

        <div className="mt-8 font-sans text-[11px] uppercase tracking-widest text-oxblood">
          {article.publishedAt} &middot; {article.readingTime}
        </div>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          {article.title}
        </h1>
        <div className="mt-5 text-sm text-muted">By {article.authorName}</div>

        <div className="mt-12 space-y-6 border-t border-line pt-12">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-between rounded-2xl border border-line bg-paper-deep p-7">
          <div>
            <div className="font-display text-xl">Have a related question?</div>
            <div className="mt-1 text-sm text-muted">Consultations are conducted directly with Ali Raza.</div>
          </div>
          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-oxblood px-5 py-2.5 text-sm font-medium text-paper"
          >
            Book Consultation <ArrowUpRight size={14} />
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-xl">Related Insights</h2>
            <div className="mt-6 space-y-5">
              {related.map((r) => (
                <Link key={r.slug} href={`/insights/${r.slug}`} className="group block">
                  <div className="font-display text-lg tracking-tight transition-colors group-hover:text-oxblood">
                    {r.title}
                  </div>
                  <div className="mt-1 font-sans text-[10px] uppercase tracking-wider text-muted">
                    {r.publishedAt} &middot; {r.readingTime}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
