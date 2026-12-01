"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type Tag = "h1" | "h2" | "h3" | "p" | "div";

/**
 * Headline that slides up line by line from behind a mask.
 * Pass `active` to control it (hero). Leave it out to play when scrolled into view.
 */
export default function MaskLines({
  lines,
  className,
  delay = 0,
  as: Tag = "h2",
  active,
}: {
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
  as?: Tag;
  active?: boolean;
}) {
  const controlled = active !== undefined;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className="block"
            variants={{
              hide: { y: "108%" },
              show: { y: 0, transition: { duration: 1.1, delay: delay + i * 0.09, ease } },
            }}
            initial="hide"
            animate={controlled ? (active ? "show" : "hide") : undefined}
            whileInView={controlled ? undefined : "show"}
            viewport={{ once: true, margin: "-8%" }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
