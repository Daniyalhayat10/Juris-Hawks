import Link from "next/link";
import Reveal from "@/components/ui/reveal";

type Area = { slug: string; name: string; eyebrow: string; shortDescription: string };

export default function PracticeList({ areas }: { areas: Area[] }) {
  return (
    <section className="border-y border-line bg-paper-deep py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div className="label flex items-center gap-4 text-muted">
              <span className="text-oxblood">02</span>
              <span className="h-px w-10 bg-line" />
              <span>Practice areas</span>
            </div>
            <h2 className="display mt-8 text-[clamp(2.4rem,5vw,4.4rem)]">
              Where he works.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg self-end text-lg leading-relaxed text-ink-soft lg:mt-24">
              Twelve areas of law. Criminal, constitutional, corporate and cyber
              crime are the main ones. Open any of them for how a case usually
              runs.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-ink/80">
          {areas.map((a, i) => (
            <li key={a.slug} className="border-b border-line">
              <Link
                href={`/practice-areas/${a.slug}`}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-6 transition-colors hover:bg-paper sm:grid-cols-[4rem_1fr_1fr_2rem] sm:gap-x-8 sm:py-7"
              >
                <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(1.7rem,3vw,2.6rem)] transition-transform duration-500 group-hover:translate-x-2 group-hover:text-oxblood">
                  {a.name}
                </span>
                <span className="col-start-2 text-[15px] leading-snug text-muted sm:col-start-auto">
                  {a.shortDescription}
                </span>
                <span
                  aria-hidden
                  className="hidden text-xl text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-oxblood sm:block"
                >
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
