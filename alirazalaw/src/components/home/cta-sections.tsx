"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(31,77,61,0.25),transparent_65%)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-2xl px-6 text-center sm:px-10"
      >
        <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Discuss your matter,
          <br />
          <span className="italic text-gold-bright">in confidence.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base text-stone">
          Consultations are conducted directly with Ali Raza. Share the
          essentials and expect a considered response, not a sales call.
        </p>
        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-sans text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
        >
          Schedule Consultation <ArrowUpRight size={15} />
        </Link>
      </motion.div>
    </section>
  );
}

export function QuickCourtAccess() {
  const courts = [
    { name: "Islamabad High Court", href: "https://ihc.gov.pk/" },
    { name: "Lahore High Court", href: "https://lhc.gov.pk/" },
    { name: "Sindh High Court", href: "https://sindhhighcourt.gov.pk/" },
    { name: "Peshawar High Court", href: "https://peshawarhighcourt.gov.pk/" },
  ];
  return (
    <section className="bg-panel py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mb-10 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          Quick Court &amp; Institute Access
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-panel-line bg-panel-line sm:grid-cols-2 lg:grid-cols-4">
          {courts.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 bg-panel px-6 py-8 transition-colors hover:bg-ink"
            >
              <span className="font-display text-lg tracking-tight text-white/90 group-hover:text-gold-bright">
                {c.name}
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-stone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-bright" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
