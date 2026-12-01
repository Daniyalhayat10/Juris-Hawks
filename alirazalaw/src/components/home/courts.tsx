import { Landmark, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/reveal";

export const COURTS = [
  { name: "Islamabad High Court", short: "IHC", href: "https://ihc.gov.pk/", host: "ihc.gov.pk" },
  { name: "Lahore High Court", short: "LHC", href: "https://lhc.gov.pk/", host: "lhc.gov.pk" },
  { name: "Peshawar High Court", short: "PHC", href: "https://peshawarhighcourt.gov.pk/", host: "peshawarhighcourt.gov.pk" },
  { name: "Sindh High Court (Karachi)", short: "SHC", href: "https://sindhhighcourt.gov.pk/", host: "sindhhighcourt.gov.pk" },
];

export default function Courts() {
  return (
    <section className="relative z-10 -mt-px bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="label flex items-center gap-4 text-muted">
                <span className="text-accent">01</span>
                <span className="h-px w-10 bg-line" />
                <span>Links, new tab</span>
              </div>
              <h2 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
                Quick court &amp; institute access
              </h2>
            </div>
            <p className="max-w-xs text-[15px] text-muted">
              Cause lists, judgments and notices on each court&rsquo;s own site.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_24px_50px_-24px_rgba(33,88,255,0.45)]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-paper-deep text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Landmark size={22} aria-hidden />
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden
                    className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>
                <div>
                  <div className="label text-accent">{c.short}</div>
                  <div className="display mt-2 text-[1.7rem] leading-tight">{c.name}</div>
                  <div className="mt-2 text-[13px] text-muted">{c.host}</div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
