"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type PracticeArea = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
};

export default function PracticeAreasGrid({ areas }: { areas: PracticeArea[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Areas of Practice
          </div>
          <h2 className="mt-3 max-w-lg font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Twelve disciplines,
            <br /> one standard of preparation.
          </h2>
        </div>
        <Link
          href="/practice-areas"
          className="inline-flex items-center gap-1.5 font-sans text-sm text-stone transition-colors hover:text-white"
        >
          View all practice areas <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="divide-y divide-panel-line border-y border-panel-line">
        {areas.map((area, i) => {
          const isActive = active === area.slug;
          return (
            <Link
              key={area.slug}
              href={`/practice-areas/${area.slug}`}
              onMouseEnter={() => setActive(area.slug)}
              onMouseLeave={() => setActive(null)}
              className="group relative block overflow-hidden"
            >
              <motion.div
                animate={{ backgroundColor: isActive ? "rgba(176,141,87,0.06)" : "rgba(0,0,0,0)" }}
                className="flex items-center justify-between gap-6 px-2 py-7 sm:px-4"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-stone/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl tracking-tight transition-colors group-hover:text-gold-bright sm:text-3xl">
                    {area.name}
                  </span>
                </div>
                <motion.span
                  animate={{ x: isActive ? 0 : -8, opacity: isActive ? 1 : 0 }}
                  className="hidden max-w-xs text-right text-sm text-stone lg:block"
                >
                  {area.shortDescription}
                </motion.span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-bright"
                />
              </motion.div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
