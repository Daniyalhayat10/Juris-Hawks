import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { firm } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | Juris Hawks",
  description: "Get in touch with Juris Hawks — Islamabad, Pakistan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact Us"
        description="For an initial consultation, reach out by phone, WhatsApp or email — we typically respond within the same business day."
      />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <Reveal>
            <div className="space-y-5">
              <a
                href={firm.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 transition hover:border-brass dark:border-parchment-200/10 dark:bg-ink-900"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    Call
                  </span>
                  <span className="font-display text-base font-semibold">{firm.phone}</span>
                </span>
              </a>

              <a
                href={firm.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 transition hover:border-brass dark:border-parchment-200/10 dark:bg-ink-900"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1c9c50]">
                  <MessageCircle size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    WhatsApp
                  </span>
                  <span className="font-display text-base font-semibold">{firm.phone}</span>
                </span>
              </a>

              <a
                href={`mailto:${firm.email}`}
                className="flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 transition hover:border-brass dark:border-parchment-200/10 dark:bg-ink-900"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    Email
                  </span>
                  <span className="font-display text-base font-semibold">{firm.email}</span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 dark:border-parchment-200/10 dark:bg-ink-900">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    Office
                  </span>
                  <span className="font-display text-base font-semibold leading-snug">
                    {firm.address}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-ink-900/10 bg-parchment-200 p-5 dark:border-parchment-200/10 dark:bg-ink-900">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
                  <Clock size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    Hours
                  </span>
                  <span className="font-display text-base font-semibold">
                    Mon – Sat, 9:00 AM – 7:00 PM
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
              <iframe
                title="Juris Hawks office location"
                className="h-full min-h-[420px] w-full"
                loading="lazy"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  firm.address
                )}&output=embed`}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
