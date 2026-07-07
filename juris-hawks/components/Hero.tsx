"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { firm } from "@/lib/data";

const tags = [
  "Criminal Defence",
  "Cyber Crime · PECA",
  "Constitutional Petitions",
  "Customs Appeals",
  "Corporate Advisory",
  "Family Law",
  "Arbitration",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-900/10 bg-parchment-200 dark:border-parchment-200/10 dark:bg-ink-900">
      <div className="grain relative mx-auto max-w-7xl px-5 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="case-caption mb-6 font-mono text-xs uppercase text-brass-dark dark:text-brass-light"
            >
              In the matter of&nbsp;—&nbsp;your rights
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink-900 dark:text-parchment-100 sm:text-5xl lg:text-6xl"
            >
              Strategic counsel for
              <br />
              <span className="italic text-maroon dark:text-brass-light">criminal, cyber</span> &amp;
              <br />
              constitutional matters<span className="docket-cursor" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-900/70 dark:text-parchment-200/70 sm:text-lg"
            >
              {firm.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={firm.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-parchment-100 transition hover:bg-maroon dark:bg-brass dark:text-ink-900 dark:hover:bg-brass-light"
              >
                Book a Consultation
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href={firm.phoneHref}
                className="flex items-center gap-2 rounded-full border border-ink-900/20 px-6 py-3.5 text-sm font-semibold text-ink-900 transition hover:border-brass hover:text-brass-dark dark:border-parchment-200/20 dark:text-parchment-100 dark:hover:text-brass-light"
              >
                <Phone size={16} /> {firm.phone}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex items-center gap-6 border-t border-ink-900/10 pt-6 text-xs uppercase tracking-wide text-ink-900/50 dark:border-parchment-200/10 dark:text-parchment-200/50"
            >
              <span>Supreme Court</span>
              <span className="h-1 w-1 rounded-full bg-brass" />
              <span>High Courts</span>
              <span className="h-1 w-1 rounded-full bg-brass" />
              <span>Specialised Tribunals</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-brass/30" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-ink-900/10 shadow-2xl shadow-ink-900/10 dark:border-parchment-200/10">
              <Image
                src="/images/hero-portrait.jpg"
                alt={`${firm.founder}, ${firm.founderTitle}`}
                width={640}
                height={800}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl border border-ink-900/10 bg-parchment-100/95 px-5 py-4 text-center shadow-xl backdrop-blur dark:border-parchment-200/10 dark:bg-ink-800/95">
              <p className="font-display text-base font-semibold">{firm.founder}</p>
              <p className="text-xs uppercase tracking-wide text-brass-dark dark:text-brass-light">
                {firm.founderTitle}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-ink-900/10 bg-ink-900 py-3 dark:border-parchment-200/10">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...tags, ...tags].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-parchment-200/70"
            >
              {t}
              <span className="text-brass">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
