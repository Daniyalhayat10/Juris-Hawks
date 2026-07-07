import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { firm } from "@/lib/data";

export function AboutTeaser() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-200 py-16 dark:border-parchment-200/10 dark:bg-ink-900">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
            <Image
              src="/images/office-desk.jpg"
              alt={`${firm.founder} at the Juris Hawks office`}
              width={800}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
            About the firm
          </p>
          <h2 className="mb-4 font-display text-2xl font-medium sm:text-3xl">
            Built on courtroom instinct, run like a modern practice
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
            {firm.intro}
          </p>
          <p className="mb-6 text-sm leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
            {firm.introSecondary}
          </p>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-parchment-100"
          >
            Read our full story
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
