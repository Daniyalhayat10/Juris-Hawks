import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { practiceAreas } from "@/lib/data";

export const metadata: Metadata = {
  title: "Practice Areas | Juris Hawks",
  description:
    "Criminal Law, Cyber Crime (PECA), Constitutional Jurisdiction, Customs, Corporate, Taxation, Family, Civil, Arbitration and Service Matters.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="What we handle"
        title="Practice Areas"
        description="From our founding criminal defence and cyber crime practice to constitutional, corporate and civil matters — organised by how each dispute actually moves through the system."
      />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto max-w-6xl space-y-4 px-5 lg:px-8">
          {practiceAreas.map((area, i) => (
            <Reveal key={area.slug} delay={(i % 4) * 0.06}>
              <Link
                href={`/practice-areas/${area.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-6 transition hover:border-brass hover:shadow-lg dark:border-parchment-200/10 dark:bg-ink-900 sm:flex-row sm:items-center sm:p-8"
              >
                <div>
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                    {area.eyebrow}
                  </p>
                  <h2 className="font-display text-xl font-semibold">{area.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-900/60 dark:text-parchment-200/60">
                    {area.short}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-ink-900 group-hover:text-brass-dark dark:text-parchment-100 dark:group-hover:text-brass-light">
                  Learn more
                  <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
