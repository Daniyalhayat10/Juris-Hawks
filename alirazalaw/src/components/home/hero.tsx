"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CREDENTIALS = [
  { label: "Supreme Court", value: "Enrolled" },
  { label: "Islamabad High Court", value: "Enrolled" },
  { label: "Bar Membership", value: "Est. 2011" },
  { label: "Years at the Bar", value: "14+" },
];

export default function Hero({ portraitSrc }: { portraitSrc?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const portraitX = useTransform(sx, [0, 1], [-10, 10]);
  const portraitY = useTransform(sy, [0, 1], [-8, 8]);
  const glowX = useTransform(sx, [0, 1], ["30%", "70%"]);
  const glowY = useTransform(sy, [0, 1], ["20%", "60%"]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden pt-40 pb-0 sm:pt-48"
    >
      <motion.div
        aria-hidden
        style={{ left: glowX, top: glowY }}
        className="pointer-events-none absolute h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/25 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(176,141,87,0.08),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-panel-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold"
          >
            Advocate &middot; Supreme Court of Pakistan
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[13vw] leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.5rem]"
          >
            Counsel for
            <br />
            <span className="italic text-gold-bright">consequential</span>
            <br />
            matters.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-md text-base leading-relaxed text-stone"
          >
            Ali Raza represents individuals, companies and institutions before
            Pakistan&rsquo;s superior courts, in constitutional, corporate,
            criminal and cyber crime matters that carry real weight.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
            >
              Schedule Consultation
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 rounded-full border border-panel-line px-6 py-3 font-sans text-sm text-white transition-colors hover:border-gold/50"
            >
              Explore Practice Areas
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ x: portraitX, y: portraitY }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-panel-line bg-panel"
        >
          {portraitSrc ? (
            <Image src={portraitSrc} alt="Ali Raza, Advocate" fill className="object-cover" priority />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(160deg,#141a22,#0b0f14)]">
              <span className="font-mono text-[11px] uppercase tracking-widest text-stone/60">
                Portrait
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="docket-strip relative mt-20 sm:mt-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {CREDENTIALS.map((c) => (
            <div key={c.label} className="docket-item flex flex-col gap-1 px-6 py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                {c.label}
              </span>
              <span className="font-display text-lg italic text-gold-bright">{c.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
