"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-5xl italic text-gold-bright sm:text-6xl">
      {display}
      {suffix}
    </span>
  );
}

export default function TrustMetrics({
  metrics,
}: {
  metrics: { label: string; value: number; suffix: string }[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="grid grid-cols-2 gap-x-8 gap-y-14 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <Counter value={m.value} suffix={m.suffix} />
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-stone">
              {m.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
