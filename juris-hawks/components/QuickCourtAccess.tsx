import { Scale, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";
import { courts } from "@/lib/data";

export function QuickCourtAccess() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">
            Quick Court &amp; Institute Access
          </h2>
          <p className="mt-2 max-w-lg text-sm text-ink-900/60 dark:text-parchment-200/60">
            Direct links to the official portals of Pakistan&apos;s superior courts.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courts.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.08}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-ink-900/10 bg-parchment-200 px-5 py-5 transition hover:-translate-y-1 hover:border-brass hover:shadow-lg dark:border-parchment-200/10 dark:bg-ink-900"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
                    <Scale size={18} />
                  </span>
                  <span className="text-sm font-semibold leading-tight">{c.name}</span>
                </span>
                <ExternalLink
                  size={15}
                  className="shrink-0 text-ink-900/30 transition group-hover:text-brass dark:text-parchment-200/30"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
