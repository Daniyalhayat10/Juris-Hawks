import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { team } from "@/lib/data";

export function TeamTeaser() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-100 py-16 dark:border-parchment-200/10 dark:bg-ink-800">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brass-dark dark:text-brass-light">
              People behind the practice
            </p>
            <h2 className="font-display text-2xl font-medium sm:text-3xl">Our Team</h2>
          </div>
          <Link
            href="/team"
            className="group flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-parchment-100"
          >
            Meet everyone
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="flex h-full gap-5 rounded-2xl border border-ink-900/10 bg-parchment-200 p-6 dark:border-parchment-200/10 dark:bg-ink-900">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brass-dark dark:text-brass-light">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-900/60 dark:text-parchment-200/60">
                    {member.focus}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
