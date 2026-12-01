import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import MaskLines from "@/components/ui/mask-lines";

type Area = { slug: string; name: string; eyebrow: string; shortDescription: string };

export default function PracticeList({ areas }: { areas: Area[] }) {
  return (
    <section className="border-b border-line bg-paper-deep py-24 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <div>
            <Reveal>
              <div className="label flex items-center gap-4 text-muted">
                <span className="text-oxblood">02</span>
                <span className="h-px w-10 bg-line" />
                <span>Practice areas</span>
              </div>
            </Reveal>
            <MaskLines
              className="display mt-8 text-[clamp(3rem,7.4vw,7rem)]"
              lines={["Where he", <em key="w" className="italic">works.</em>]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:mt-32">
              Twelve areas of law. Criminal, constitutional, corporate and cyber
              crime are the main ones. Open any of them to see how a case usually
              runs.
            </p>
          </Reveal>
        </div>

        <ul className="group/list mt-20 border-t border-ink/80">
          {areas.map((a, i) => (
            <li
              key={a.slug}
              className="border-b border-line transition-opacity duration-500 group-hover/list:opacity-30 hover:!opacity-100"
            >
              <Link
                href={`/practice-areas/${a.slug}`}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-6 sm:grid-cols-[4rem_1.2fr_1fr_2rem] sm:gap-x-8 sm:py-8"
              >
                <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(1.9rem,3.6vw,3.2rem)] transition-all duration-500 group-hover:translate-x-3 group-hover:italic group-hover:text-oxblood">
                  {a.name}
                </span>
                <span className="col-start-2 text-[15px] leading-snug text-muted sm:col-start-auto">
                  {a.shortDescription}
                </span>
                <span
                  aria-hidden
                  className="hidden text-2xl text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-oxblood sm:block"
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
