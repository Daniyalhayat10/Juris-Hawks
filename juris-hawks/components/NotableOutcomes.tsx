import Image from "next/image";
import { Reveal } from "./Reveal";
import { speakingEngagements } from "@/lib/data";

const markers = [
  { label: "Courts of Appearance", value: "Supreme Court · High Courts · Tribunals" },
  { label: "Founding Practice", value: "Criminal Law & Cyber Crime (PECA)" },
  { label: "Government Training", value: "Delivered to FIA probationary officers" },
  { label: "Media Presence", value: "Regular legal commentary on national TV" },
];

export function NotableOutcomes() {
  const engagement = speakingEngagements[0];
  return (
    <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
            Track record
          </p>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">
            Notable Engagements &amp; Outcomes
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {markers.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 dark:border-parchment-200/10 dark:bg-ink-900">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                  {m.label}
                </p>
                <p className="font-display text-base font-medium leading-snug">{m.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 grid gap-0 overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10 lg:grid-cols-2">
            <div className="relative h-64 lg:h-full">
              <Image src={engagement.image} alt={engagement.title} fill className="object-cover" />
            </div>
            <div className="bg-ink-900 p-8 text-parchment-100">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-brass-light">
                Speaking Engagement
              </p>
              <h3 className="mb-3 font-display text-xl font-semibold">{engagement.title}</h3>
              <p className="mb-1 text-sm text-parchment-200/70">{engagement.venue}</p>
              <p className="mb-1 text-sm text-parchment-200/70">{engagement.audience}</p>
              <p className="text-sm text-parchment-200/50">{engagement.date}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
