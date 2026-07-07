import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { firm } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Juris Hawks",
  description: "Learn about Juris Hawks, a Pakistani law firm founded by Ali Raza Rao.",
};

const values = [
  {
    title: "Sharp legal insight",
    body: "Every matter gets read against precedent and procedure before it gets a strategy — not the other way around.",
  },
  {
    title: "Genuine client focus",
    body: "You will always know where your matter stands. We do not disappear between hearing dates.",
  },
  {
    title: "Accessible, not intimidating",
    body: "Legal help should be responsive and understandable — not a black box only lawyers can read.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title="Justice, made accessible, responsive and effective"
        description="Juris Hawks is a Pakistani law firm built around a simple idea: strong legal representation should also be a genuinely good client experience."
      />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
              <Image
                src="/images/office-desk.jpg"
                alt="Ali Raza Rao at the Juris Hawks office"
                width={900}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 text-base leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
              {firm.intro}
            </p>
            <p className="mb-4 text-base leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
              {firm.introSecondary}
            </p>
            <p className="text-base leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
              What began as a Criminal Law practice has grown into a fuller-service firm covering
              Customs, Constitutional, Corporate, Taxation, Family, Civil, Arbitration and Service
              Tribunal matters — while keeping our founding practice areas, criminal defence and
              cyber crime (PECA) litigation, at the centre of what we do.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-ink-900/10 bg-parchment-200 py-16 dark:border-parchment-200/10 dark:bg-ink-900">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal className="mb-10 max-w-xl">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
              What we stand for
            </p>
            <h2 className="font-display text-2xl font-medium sm:text-3xl">Our Approach</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-ink-900/10 bg-parchment-100 p-6 dark:border-parchment-200/10 dark:bg-ink-800">
                  <h3 className="mb-2 font-display text-lg font-semibold">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-900/60 dark:text-parchment-200/60">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
