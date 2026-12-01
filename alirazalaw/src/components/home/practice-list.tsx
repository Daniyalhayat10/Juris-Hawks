import Link from "next/link";
import Reveal from "@/components/ui/reveal";

type Area = { slug: string; name: string; eyebrow: string; shortDescription: string };

/** Detail lines from Ali's own breakdown of the work. */
const EXTRA: Record<string, string[]> = {
  "criminal-law": [
    "General criminal matters: Sessions, trial and magistrate courts",
    "Notable cases: Anti-Terrorism Courts, FIA, anti-narcotics",
    "Case briefs and details",
  ],
  "corporate-law": ["Customs law", "Corporate law"],
  taxation: ["Taxation, including sales tax advice", "Banking and finance"],
  "arbitration-mediation": ["Arbitration", "Mediation"],
  "energy-telecom": ["Media regulation, NEPRA, OGRA", "Energy and telecom sectors"],
};

const PRIORITY = ["criminal-law", "cyber-crime", "constitutional-law", "corporate-law"];

export default function PracticeList({ areas: all }: { areas: Area[] }) {
  const rank = (s: string) => {
    const i = PRIORITY.indexOf(s);
    return i === -1 ? PRIORITY.length : i;
  };
  const areas = [...all].sort((a, b) => rank(a.slug) - rank(b.slug));
  const [first, ...rest] = areas;
  // Stretch the final card so the grid never ends with an empty cell.
  const lgRem = (2 + rest.length) % 3;
  const smOdd = (2 + rest.length) % 2 === 1;
  const lastSpan = `${smOdd ? "sm:col-span-2" : ""} ${lgRem === 1 ? "lg:col-span-3" : lgRem === 2 ? "lg:col-span-2" : ""}`;

  return (
    <section className="bg-paper-deep py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="label eyebrow">Practice areas</div>
              <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)]">Our practice areas</h2>
            </div>
            <p className="max-w-md text-[16px] leading-relaxed text-ink-soft">
              Criminal law is the main focus of the practice. Cyber crime, constitutional and corporate
              matters sit alongside it.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {first && (
            <Link
              href={`/practice-areas/${first.slug}`}
              className="glow group flex flex-col justify-between gap-10 bg-night p-7 text-on-night sm:col-span-2 sm:p-9"
            >
              <div>
                <div className="label text-gold">Main focus</div>
                <h3 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">{first.name}</h3>
                <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-on-night-muted">{first.shortDescription}</p>
                {EXTRA[first.slug] && (
                  <ul className="mt-5 space-y-2 text-[15px]">
                    {EXTRA[first.slug].map((t) => (
                      <li key={t} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="text-[14.5px] font-medium text-sky">
                Learn more <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          )}
          {rest.map((a, idx) => (
            <Link
              key={a.slug}
              href={`/practice-areas/${a.slug}`}
              className={`group flex flex-col justify-between gap-8 bg-white p-7 transition-colors hover:bg-paper sm:p-8 ${idx === rest.length - 1 ? lastSpan : ""}`}
            >
              <div>
                <div className="label text-gold">{a.eyebrow}</div>
                <h3 className="display mt-3 text-[1.7rem] leading-tight">{a.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{a.shortDescription}</p>
                {EXTRA[a.slug] && (
                  <ul className="mt-4 space-y-1.5 text-[14.5px] text-ink">
                    {EXTRA[a.slug].map((t) => (
                      <li key={t} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="text-[14.5px] font-medium text-accent">
                Learn more <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
