import Link from "next/link";
import {
  Gavel,
  Ship,
  Landmark,
  Wallet,
  Users,
  FileText,
  Handshake,
  BriefcaseBusiness,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { practiceAreas } from "@/lib/data";

const icons: Record<string, any> = {
  "criminal-law": Gavel,
  "customs-and-corporate": Ship,
  "constitutional-jurisdiction": Landmark,
  "taxation-and-banking": Wallet,
  "family-law": Users,
  "civil-law": FileText,
  "arbitration-and-mediation": Handshake,
  "service-matters": BriefcaseBusiness,
  "foreign-representation": Globe,
};

export function PracticeAreasSection() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
            What we handle
          </p>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">Our Practice Areas</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, i) => {
            const Icon = icons[area.slug] || Gavel;
            return (
              <Reveal key={area.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink-900/10 bg-parchment-200 p-6 transition hover:-translate-y-1 hover:border-brass hover:shadow-xl dark:border-parchment-200/10 dark:bg-ink-900"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-maroon/10 text-maroon dark:bg-brass/15 dark:text-brass-light">
                    <Icon size={20} />
                  </span>
                  <span className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                    {area.eyebrow}
                  </span>
                  <h3 className="mb-2 font-display text-lg font-semibold">{area.title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-900/60 dark:text-parchment-200/60">
                    {area.short}
                  </p>
                  <span className="flex items-center gap-1 text-sm font-semibold text-ink-900 group-hover:text-brass-dark dark:text-parchment-100 dark:group-hover:text-brass-light">
                    Learn more
                    <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
