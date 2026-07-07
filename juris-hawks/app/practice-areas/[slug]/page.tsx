import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { practiceAreas } from "@/lib/data";

export function generateStaticParams() {
  return practiceAreas.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const area = practiceAreas.find((a) => a.slug === params.slug);
  if (!area) return {};
  return {
    title: `${area.title} | Juris Hawks`,
    description: area.short,
  };
}

export default function PracticeAreaDetail({ params }: { params: { slug: string } }) {
  const area = practiceAreas.find((a) => a.slug === params.slug);
  if (!area) return notFound();

  return (
    <>
      <PageHero eyebrow={area.eyebrow} title={area.title} description={area.short} />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <Reveal>
            <Link
              href="/practice-areas"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-900/60 hover:text-brass-dark dark:text-parchment-200/60 dark:hover:text-brass-light"
            >
              <ArrowLeft size={15} /> All practice areas
            </Link>
          </Reveal>

          <div className="space-y-5">
            {area.detail.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-base leading-relaxed text-ink-900/75 dark:text-parchment-200/75">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          {area.tiers && (
            <div className="mt-12 space-y-6">
              {area.tiers.map((tier, i) => (
                <Reveal key={tier.label} delay={i * 0.1}>
                  <div className="rounded-2xl border border-ink-900/10 bg-parchment-200 p-6 dark:border-parchment-200/10 dark:bg-ink-900">
                    <h3 className="mb-4 font-display text-lg font-semibold text-maroon dark:text-brass-light">
                      {tier.label}
                    </h3>
                    <ul className="space-y-2">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-brass-dark dark:text-brass-light"
                          />
                          <span className="text-ink-900/75 dark:text-parchment-200/75">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
