"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { firm } from "@/lib/data";

const nav = [
  { label: "Home", href: "/" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Insights", href: "/insights" },
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-parchment-100/90 backdrop-blur dark:border-parchment-200/10 dark:bg-ink-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="Juris Hawks logo"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold tracking-tight">
              Juris Hawks
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
              Advocates &amp; Corporate Counsel
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-900/80 transition hover:text-brass-dark dark:text-parchment-200/80 dark:hover:text-brass-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={firm.phoneHref}
            className="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-parchment-100 transition hover:bg-maroon dark:bg-brass dark:text-ink-900 dark:hover:bg-brass-light"
          >
            <Phone size={15} /> {firm.phone}
          </a>
          <ThemeToggle />
        </div>

        <button
          className="flex items-center gap-3 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <ThemeToggle />
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-900/10 bg-parchment-100 px-5 pb-6 pt-2 dark:border-parchment-200/10 dark:bg-ink-900 lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink-900/80 hover:bg-ink-900/5 dark:text-parchment-200/80 dark:hover:bg-parchment-200/5"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={firm.phoneHref}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink-900 px-4 py-3 text-sm font-semibold text-parchment-100 dark:bg-brass dark:text-ink-900"
            >
              <Phone size={15} /> {firm.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
