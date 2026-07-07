import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { team } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Team | Juris Hawks",
  description: "Meet the advocates and mediators of Juris Hawks.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The people"
        title="Our Team"
        description="A small, focused team built for direct client access — not layers of hand-offs."
      />

      <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mx-auto max-w-5xl space-y-8 px-5 lg:px-8">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="grid gap-8 rounded-2xl border border-ink-900/10 bg-parchment-200 p-6 dark:border-parchment-200/10 dark:bg-ink-900 sm:grid-cols-[220px_1fr] sm:p-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{member.name}</h2>
                  <p className="mb-1 mt-1 text-sm font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                    {member.role}
                  </p>
                  <p className="mb-4 text-xs uppercase tracking-wide text-ink-900/40 dark:text-parchment-200/40">
                    {member.bar} · {member.focus}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
                    {member.bio}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
