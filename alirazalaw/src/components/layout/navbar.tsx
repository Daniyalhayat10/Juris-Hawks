"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const LINKS = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/insights", label: "Insights" },
  { href: "/team", label: "Team" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    if (y < 80) {
      setHidden(false);
    } else if (y > lastY.current + 4) {
      setHidden(true);
    } else if (y < lastY.current - 4) {
      setHidden(false);
    }
    lastY.current = y;
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -96 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6"
      >
        <div
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-5 py-2.5 transition-colors duration-500 ${
            scrolled
              ? "border-panel-line bg-ink/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-baseline gap-2 font-display text-lg tracking-tight">
            <span>Ali Raza</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-gold sm:inline">
              Advocate
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-sans text-[13px] tracking-wide text-stone transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1.5 font-sans text-[13px] text-gold-bright transition-colors hover:border-gold hover:bg-gold/10 sm:flex"
            >
              Book Consultation <ArrowUpRight size={13} />
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-panel-line text-white md:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col items-start justify-center gap-6 px-10">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl tracking-tight text-white"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full border border-gold/40 px-5 py-2 font-sans text-sm text-gold-bright"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
