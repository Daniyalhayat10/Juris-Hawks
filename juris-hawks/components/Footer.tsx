import Link from "next/link";
import { Mail, Phone, MapPin, Scale } from "lucide-react";
import { firm, courts } from "@/lib/data";

const nav = [
  { label: "Home", href: "/" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Insights", href: "/insights" },
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-parchment-200/10 bg-ink-900 text-parchment-200">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="mb-12">
          <h3 className="mb-1 font-display text-xl text-brass-light">Quick Court &amp; Institute Access</h3>
          <p className="mb-5 text-sm text-parchment-200/60">Official court portals, one tap away.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {courts.map((c) => (
              <a
                key={c.href}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-parchment-200/15 px-4 py-3 text-sm transition hover:border-brass hover:text-brass-light"
              >
                <Scale size={15} className="shrink-0 text-brass" />
                {c.name}
              </a>
            ))}
          </div>
        </div>

        <div className="rule mb-10 bg-parchment-200/10" />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-lg">{firm.name}</span>
            <p className="mt-3 text-sm leading-relaxed text-parchment-200/60">{firm.tagline}</p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Navigate
            </h4>
            <ul className="space-y-2 text-sm text-parchment-200/70">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-brass-light">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-parchment-200/70">
              <li className="flex items-start gap-2">
                <Phone size={15} className="mt-0.5 shrink-0 text-brass" />
                <a href={firm.phoneHref}>{firm.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={15} className="mt-0.5 shrink-0 text-brass" />
                <a href={`mailto:${firm.email}`}>{firm.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brass" />
                <span>{firm.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Office Hours
            </h4>
            <p className="text-sm text-parchment-200/70">Monday – Saturday, 9:00 AM – 7:00 PM</p>
            <p className="mt-3 text-sm text-parchment-200/70">
              Urgent matters handled around the clock via WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-parchment-200/10 pt-6 text-xs text-parchment-200/40 sm:flex-row">
          <span>© {new Date().getFullYear()} {firm.name}. All rights reserved.</span>
          <span>Advocates &amp; Corporate Counsel · Islamabad, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
