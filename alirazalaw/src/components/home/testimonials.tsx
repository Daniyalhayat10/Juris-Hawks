"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  caseType: string;
  verified: boolean;
};

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;
  const t = items[index];

  return (
    <section className="mx-auto max-w-4xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="mb-12 text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          Client Perspective
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-panel-line bg-panel/60 p-10 backdrop-blur-sm sm:p-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-center font-display text-2xl italic leading-relaxed text-white/90 sm:text-3xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-8 flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5 font-sans text-sm text-white">
                {t.name}
                {t.verified && <ShieldCheck size={14} className="text-emerald-bright" />}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-stone">
                {t.role} &middot; {t.caseType}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-panel-line text-stone transition-colors hover:text-white"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {items.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-gold" : "w-1.5 bg-panel-line"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next testimonial"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-panel-line text-stone transition-colors hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
