import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

const TIMELINE = [
  { year: "2011", label: "Called to the Bar" },
  { year: "2015", label: "First reported constitutional matter, Islamabad High Court" },
  { year: "2019", label: "Began representing clients in PECA / cyber crime proceedings" },
  { year: "2022", label: "Enrolled as Advocate, Supreme Court of Pakistan" },
];

export default function AboutPage() {
  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">About</div>
        <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          A practice built on
          <br /> preparation, not volume.
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-white/80">
          <p>
            Ali Raza began practising law in Islamabad in 2011. What started
            as general civil and criminal work narrowed, over a decade, into
            a focused docket: constitutional petitions, criminal defence,
            cyber crime under PECA, and corporate advisory for companies
            operating in Pakistan.
          </p>
          <p>
            That narrowing was deliberate. A lawyer carrying too many
            matters at once inevitably prepares some of them less
            thoroughly than others. The clients who come to this chambers
            are usually facing something consequential, a criminal charge,
            a regulatory dispute, a constitutional question, and they need
            counsel who has read every page of the file, not just the
            summary.
          </p>
          <p>
            Today the practice sits before the Supreme Court of Pakistan,
            the Islamabad High Court, and a range of specialised tribunals,
            representing individuals, companies, and, where a matter
            crosses borders, foreign clients with interests in Pakistan.
          </p>
        </div>

        <div className="mt-16 border-t border-panel-line pt-12">
          <h2 className="font-display text-2xl">Timeline</h2>
          <div className="mt-8 space-y-6">
            {TIMELINE.map((t) => (
              <div key={t.year} className="flex gap-6">
                <span className="w-14 shrink-0 font-mono text-sm text-gold-bright">{t.year}</span>
                <span className="text-sm text-white/80">{t.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-panel-line pt-12 sm:grid-cols-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Mission</div>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Represent every client as though their matter were the only
              one on the docket.
            </p>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Approach</div>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Honest early advice, narrow well-argued positions, and
              realistic timelines.
            </p>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Standard</div>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Every filing prepared as if it will be read by a judge who
              reads everything.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
