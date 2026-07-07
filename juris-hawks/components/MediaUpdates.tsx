import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { mediaMentions } from "@/lib/data";

export function MediaUpdates() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-200 py-16 dark:border-parchment-200/10 dark:bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
            On the record
          </p>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">
            Watch Our Latest Legal Updates
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mediaMentions.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
                <div className="relative aspect-video">
                  <Image src={m.image} alt={m.title} fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink-900/30 opacity-0 transition group-hover:opacity-100">
                    <PlayCircle size={38} className="text-parchment-100" />
                  </div>
                </div>
                <div className="bg-parchment-100 p-4 dark:bg-ink-800">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                    {m.outlet}
                  </p>
                  <p className="text-sm font-medium leading-snug">{m.title}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
