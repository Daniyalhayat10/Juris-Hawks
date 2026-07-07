import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { getArticleBySlug, getArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return {};
  return { title: `${article.title} | Juris Hawks Insights`, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return notFound();

  return (
    <>
      <PageHero eyebrow={article.category} title={article.title} description={article.excerpt} />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <article className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal>
            <Link
              href="/insights"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-900/60 hover:text-brass-dark dark:text-parchment-200/60 dark:hover:text-brass-light"
            >
              <ArrowLeft size={15} /> All insights
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative mb-8 aspect-video overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
              <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-8 flex items-center gap-3 text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
              <span>{article.author}</span>
              <span className="h-1 w-1 rounded-full bg-brass" />
              <span>{article.publishedAt}</span>
              <span className="h-1 w-1 rounded-full bg-brass" />
              <span>{article.readMinutes} min read</span>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="prose-legal space-y-5">
              {article.body.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-ink-900/80 dark:text-parchment-200/80"
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </article>
      </section>

      <CTASection />
    </>
  );
}
