import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="border-b border-ink-900/10 bg-ink-900 py-16 text-parchment-100 dark:border-parchment-200/10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-light">
            In their words
          </p>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">Client Testimonials</h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-parchment-200/10 bg-ink-800 p-6">
                <Quote className="mb-4 text-brass" size={22} />
                <p className="mb-5 flex-1 text-sm leading-relaxed text-parchment-200/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-parchment-200/10 pt-4">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-parchment-200/50">{t.context}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
