import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { firm } from "@/lib/data";

export function CTASection() {
  return (
    <section className="bg-parchment-200 py-16 dark:bg-ink-900">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-maroon px-8 py-12 text-center text-parchment-100 sm:px-16">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brass/20 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-brass/20 blur-2xl" />
            <h2 className="relative font-display text-2xl font-medium sm:text-3xl">
              Facing a legal matter? Let&apos;s look at it together.
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-sm text-parchment-100/80">
              A short conversation is often enough to understand your options. Reach out and we
              will respond promptly.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={firm.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-parchment-100 px-6 py-3.5 text-sm font-semibold text-ink-900 transition hover:bg-brass"
              >
                <MessageCircle size={16} /> WhatsApp Us
                <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href={firm.phoneHref}
                className="flex items-center gap-2 rounded-full border border-parchment-100/30 px-6 py-3.5 text-sm font-semibold text-parchment-100 transition hover:border-parchment-100"
              >
                <Phone size={16} /> {firm.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
