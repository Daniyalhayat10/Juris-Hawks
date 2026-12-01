import Link from "next/link";
import {
  Gavel, Scale, Landmark, ShieldAlert, Building2, Receipt, Banknote, Users,
  FileText, Handshake, Briefcase, Zap, Globe, ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/reveal";
import MaskLines from "@/components/ui/mask-lines";

type Area = { slug: string; name: string; eyebrow: string; shortDescription: string };

const ICONS: Record<string, LucideIcon> = {
  "criminal-law": Gavel,
  "constitutional-law": Landmark,
  "cyber-crime": ShieldAlert,
  "corporate-law": Building2,
  taxation: Receipt,
  "banking-law": Banknote,
  "family-law": Users,
  "civil-litigation": FileText,
  "arbitration-mediation": Handshake,
  "service-matters": Briefcase,
  "energy-telecom": Zap,
  "foreign-representation": Globe,
};

/** Extra detail shown on a card, taken from Ali's own list of how the work breaks down. */
const EXTRA: Record<string, string[]> = {
  "criminal-law": [
    "General criminal matters: Sessions, trial and magistrate courts",
    "Notable cases: Anti-Terrorism Courts, FIA, anti-narcotics",
    "Case briefs and details",
  ],
  "corporate-law": ["Customs law", "Corporate law"],
  taxation: ["Tax, including sales tax advice", "Banking and finance"],
  "arbitration-mediation": ["Arbitration", "Mediation"],
  "energy-telecom": ["Media regulation, NEPRA, OGRA", "Energy and telecom sectors"],
};

/** Stretch the last card so the final row has no gap on wide screens. */
function lastSpan(i: number, n: number) {
  if (i !== n - 1) return "";
  const rem = (n + 1) % 3; // criminal law takes two cells
  return rem === 1 ? "lg:col-span-3" : rem === 2 ? "lg:col-span-2" : "";
}

const PRIORITY = ["criminal-law", "cyber-crime", "constitutional-law", "corporate-law"];

export default function PracticeList({ areas: all }: { areas: Area[] }) {
  const rank = (s: string) => {
    const i = PRIORITY.indexOf(s);
    return i === -1 ? PRIORITY.length : i;
  };
  const areas = [...all].sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <div>
            <Reveal>
              <div className="label flex items-center gap-4 text-muted">
                <span className="text-accent">03</span>
                <span className="h-px w-10 bg-line" />
                <span>Practice areas</span>
              </div>
            </Reveal>
            <MaskLines
              className="display mt-6 text-[clamp(3rem,7vw,6.4rem)]"
              lines={["Our practice", <em key="w" className="italic text-accent">areas.</em>]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:mt-28">
              Criminal law leads the practice, with cyber crime, constitutional
              and corporate work alongside it. Open any area to see how a case
              usually runs.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => {
            const Icon = ICONS[a.slug] ?? Scale;
            const extra = EXTRA[a.slug];
            const feature = a.slug === "criminal-law";
            return (
              <li key={a.slug} className={feature ? "md:col-span-2 lg:col-span-2" : lastSpan(i, areas.length)}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <Link
                    href={`/practice-areas/${a.slug}`}
                    className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                      feature
                        ? "glow border-transparent bg-night text-on-night shadow-[0_30px_70px_-30px_rgba(8,21,48,0.7)]"
                        : "border-line bg-white hover:border-accent hover:shadow-[0_24px_50px_-24px_rgba(33,88,255,0.45)]"
                    }`}
                  >
                    <div>
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-xl ${
                          feature ? "bg-accent text-white" : "bg-paper-deep text-accent transition-colors group-hover:bg-accent group-hover:text-white"
                        }`}
                      >
                        <Icon size={22} aria-hidden />
                      </span>
                      <div className={`label mt-6 ${feature ? "text-gold" : "text-accent"}`}>
                        {feature ? "Main focus" : a.eyebrow}
                      </div>
                      <h3 className="display mt-2 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-tight">{a.name}</h3>
                      <p className={`mt-3 text-[15.5px] leading-relaxed ${feature ? "text-on-night-muted" : "text-ink-soft"}`}>
                        {a.shortDescription}
                      </p>
                      {extra && (
                        <ul className={`mt-5 space-y-2 text-[14.5px] ${feature ? "text-on-night" : "text-ink"}`}>
                          {extra.map((t) => (
                            <li key={t} className="flex gap-3">
                              <span aria-hidden className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${feature ? "bg-sky" : "bg-accent"}`} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <span className={`inline-flex items-center gap-2 text-[14px] font-medium ${feature ? "text-sky" : "text-accent"}`}>
                      Learn more
                      <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
