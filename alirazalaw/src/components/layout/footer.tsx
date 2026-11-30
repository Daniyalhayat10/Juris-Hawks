import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const COURTS = [
  { name: "Islamabad High Court", href: "https://ihc.gov.pk/" },
  { name: "Lahore High Court", href: "https://lhc.gov.pk/" },
  { name: "Sindh High Court", href: "https://sindhhighcourt.gov.pk/" },
  { name: "Peshawar High Court", href: "https://peshawarhighcourt.gov.pk/" },
];

const PRACTICE_LINKS = [
  { name: "Constitutional Law", href: "/practice-areas/constitutional-law" },
  { name: "Criminal Law", href: "/practice-areas/criminal-law" },
  { name: "Cyber Crime", href: "/practice-areas/cyber-crime" },
  { name: "Corporate Law", href: "/practice-areas/corporate-law" },
];

const FIRM_LINKS = [
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Insights", href: "/insights" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-panel-line bg-panel">
      <div className="docket-strip">
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {COURTS.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="docket-item group flex items-center justify-between gap-2 px-5 py-3.5 font-mono text-[11px] uppercase tracking-wider text-stone transition-colors hover:text-gold-bright"
            >
              {c.name}
              <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="font-display text-2xl tracking-tight">Ali Raza</div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
              Advocate, Supreme Court of Pakistan. Constitutional, corporate,
              criminal and cyber crime counsel, Islamabad.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Practice</div>
            <ul className="mt-4 space-y-2.5">
              {PRACTICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-stone transition-colors hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Chambers</div>
            <ul className="mt-4 space-y-2.5">
              {FIRM_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-stone transition-colors hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Contact</div>
            <ul className="mt-4 space-y-2.5 text-sm text-stone">
              <li>Office 34, Main Johar Road, Near PSO, F-8 Markaz, Islamabad</li>
              <li>
                <a href="tel:+923421000004" className="transition-colors hover:text-white">0342 1000004</a>
              </li>
              <li>
                <a href="mailto:alirazarao@live.com" className="transition-colors hover:text-white">
                  alirazarao@live.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-panel-line pt-6 text-xs text-stone sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} Ali Raza Law Chambers. All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
