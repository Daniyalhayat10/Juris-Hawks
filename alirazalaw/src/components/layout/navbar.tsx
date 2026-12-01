"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import IslamabadClock from "./clock";

const LINKS = [
  { href: "/practice-areas", label: "Practice areas" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > last + 6 && y > 240) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const overPhoto = isHome && !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          overPhoto
            ? "bg-transparent text-on-night"
            : "border-b border-line bg-paper/95 text-ink backdrop-blur"
        }`}
      >
        <div
          className={`hidden border-b text-[12px] sm:block ${
            overPhoto ? "border-white/15" : "border-line"
          } ${scrolled ? "sm:hidden" : ""}`}
        >
          <div className="mx-auto flex max-w-[1240px] items-center justify-between px-10 py-2">
            <span className={overPhoto ? "text-on-night/80" : "text-muted"}>
              Office 34, Main Johar Road, F-8 Markaz, Islamabad
            </span>
            <span className={overPhoto ? "text-on-night/80" : "text-muted"}>
              <IslamabadClock />
              <span className="mx-3 opacity-40">|</span>
              <a href="tel:+923421000004" className="link-u">
                0342 1000004
              </a>
            </span>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="flex items-baseline gap-3">
            <span className="display text-[28px] leading-none">Ali Raza Rao</span>
            <span
              className={`label hidden sm:inline ${
                overPhoto ? "text-on-night/70" : "text-muted"
              }`}
            >
              Advocate
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`link-u text-[14.5px] ${
                  pathname.startsWith(l.href) ? "underline underline-offset-8" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className={`hidden px-5 py-2.5 text-[14px] font-medium transition-colors sm:block ${
                overPhoto
                  ? "bg-on-night text-night hover:bg-white"
                  : "bg-oxblood text-paper hover:bg-oxblood-deep"
              }`}
            >
              Book a consultation
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
            >
              <span
                className={`h-px w-6 bg-current transition-transform ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-current transition-transform ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-paper pt-28 md:hidden"
          >
            <div className="flex h-full flex-col px-6 pb-10">
              <nav className="flex flex-col">
                {LINKS.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4 }}
                    className="border-b border-line"
                  >
                    <Link href={l.href} className="display block py-5 text-4xl text-ink">
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto text-sm text-muted">
                <a href="tel:+923421000004" className="block text-lg text-ink">
                  0342 1000004
                </a>
                <span>Office 34, Main Johar Road, F-8 Markaz, Islamabad</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
