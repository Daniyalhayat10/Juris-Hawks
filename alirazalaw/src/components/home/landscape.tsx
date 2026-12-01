import Image from "next/image";
import Reveal from "@/components/ui/reveal";

/**
 * Four visual slots. Set `src` on any item to swap its illustration for a
 * photo. No text is shown beyond the heading, as the brief asks.
 */
const SLOTS: { src?: string; alt: string; art: "scales" | "court" | "book" | "shield" }[] = [
  { alt: "Scales of justice illustration", art: "scales" },
  { alt: "Court building illustration", art: "court" },
  { alt: "Law book illustration", art: "book" },
  { alt: "Shield illustration", art: "shield" },
];

function Art({ kind }: { kind: "scales" | "court" | "book" | "shield" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {kind === "scales" && (
        <g {...common}>
          <path d="M100 30v120M70 150h60M100 40c-20 0-40 4-56 10M100 40c20 0 40 4 56 10" />
          <path d="M44 50l-22 52c0 12 22 12 44 0L44 50zM156 50l-22 52c0 12 22 12 44 0l-22-52z" />
          <circle cx="100" cy="30" r="6" />
        </g>
      )}
      {kind === "court" && (
        <g {...common}>
          <path d="M30 70l70-34 70 34M40 70h120M52 80v62M84 80v62M116 80v62M148 80v62M36 150h128M28 162h144" />
        </g>
      )}
      {kind === "book" && (
        <g {...common}>
          <path d="M100 60c-18-12-44-14-64-8v92c20-6 46-4 64 8 18-12 44-14 64-8V52c-20-6-46-4-64 8zM100 60v92" />
          <path d="M52 78c12-3 24-2 36 3M52 98c12-3 24-2 36 3M148 78c-12-3-24-2-36 3M148 98c-12-3-24-2-36 3" />
        </g>
      )}
      {kind === "shield" && (
        <g {...common}>
          <path d="M100 30l56 20v42c0 36-24 60-56 78-32-18-56-42-56-78V50l56-20z" />
          <path d="M76 102l18 18 32-36" />
        </g>
      )}
    </svg>
  );
}

const BG = [
  "from-accent to-[#0c2a8a]",
  "from-[#0b1b4a] to-accent",
  "from-sky to-accent",
  "from-[#13265e] to-[#2f6bff]",
];

export default function Landscape() {
  return (
    <section className="bg-paper-deep py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-accent">02</span>
            <span className="h-px w-10 bg-line" />
            <span>Current scenario</span>
          </div>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]">
            Pakistan&rsquo;s legal <em className="italic text-accent">landscape today</em>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SLOTS.map((s, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${BG[i]} shadow-[0_30px_60px_-30px_rgba(8,21,48,0.5)]`}
              >
                {s.src ? (
                  <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
                ) : (
                  <>
                    <div
                      aria-hidden
                      className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl"
                    />
                    <div role="img" aria-label={s.alt} className="absolute inset-0 grid place-items-center p-12 text-white/90">
                      <Art kind={s.art} />
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
