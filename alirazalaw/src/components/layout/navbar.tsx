"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/practice-areas", label: "Practice areas" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About us" },
  { href: "/team", label: "Our team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="hidden bg-night text-[12.5px] text-on-night-muted lg:block">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between px-10 py-2">
            <span>Office 34, Main Johar Road, Near PSO, F-8 Markaz, Islamabad</span>
            <span className="flex items-center gap-6">
              <a href="mailto:alirazarao@live.com" className="link-u">
                alirazarao@live.com
              </a>
              <a href="tel:+923421000004" className="link-u">
                0342 1000004
              </a>
            </span>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-3.5 sm:px-10">
          <Link href="/" className="block" aria-label="Juris Hawks, Advocates and Corporate Counsel, home">
            <Image
              src="/images/logo-horizontal.png"
              alt="Juris Hawks, Advocates & Corporate Counsel"
              width={1000}
              height={507}
              priority
              className="h-14 w-auto sm:h-[4.25rem]"
            />
          </Link>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                className={`link-u text-[14.5px] ${
                  pathname.startsWith(l.href) ? "font-medium text-accent" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-primary !hidden !px-5 !py-2.5 !text-[14px] sm:!inline-flex">
              Book a consultation
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] xl:hidden"
            >
              <span className={`h-[2px] w-6 bg-ink transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-[2px] w-6 bg-ink transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-24 xl:hidden">
          <div className="flex min-h-full flex-col px-5 pb-10 sm:px-10">
            <nav className="flex flex-col" aria-label="Mobile">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="display border-b border-line py-4 text-[2rem] text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 space-y-1 text-[15px] text-muted">
              <a href="tel:+923421000004" className="block text-lg text-ink">
                0342 1000004
              </a>
              <a href="mailto:alirazarao@live.com" className="block">
                alirazarao@live.com
              </a>
              <span className="block pt-2">Office 34, Main Johar Road, Near PSO, F-8 Markaz, Islamabad</span>
            </div>
            <Link href="/contact" className="btn btn-primary mt-8 w-full">
              Book a consultation
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
