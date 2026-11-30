"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
            The Practice
          </div>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            A narrower docket,
            <br />
            argued more thoroughly.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="text-lg leading-relaxed text-ink/80">
            Ali Raza built his practice on a simple premise: a lawyer who
            takes on fewer matters can prepare each one properly. Over
            fourteen years at the Bar, that discipline has carried clients
            through constitutional petitions, criminal trials, cyber crime
            proceedings and corporate disputes before Pakistan&rsquo;s
            superior courts.
          </p>
          <p className="text-base leading-relaxed text-ink/60">
            The work is deliberately unglamorous where it needs to be:
            careful reading of the record, early and honest advice about the
            odds, and arguments built on the two or three points that
            actually decide a case, rather than every point that could
            plausibly be raised.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 border-b border-ink/30 pb-0.5 font-sans text-sm text-ink transition-colors hover:border-emerald hover:text-emerald"
          >
            Read the full story <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
