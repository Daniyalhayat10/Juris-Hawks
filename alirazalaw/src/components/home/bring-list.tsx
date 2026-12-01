import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import MaskLines from "@/components/ui/mask-lines";

const ITEMS = [
  "Any FIR, complaint, notice, summons or court order you have received.",
  "The dates that matter: when you got it, and when your hearing or reply is due.",
  "Documents, receipts, contracts and messages connected to the matter.",
  "A copy of your CNIC, and the names of everyone involved.",
];

export default function BringList() {
  return (
    <section className="border-t border-line bg-paper-deep py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-oxblood">05</span>
            <span className="h-px w-10 bg-line" />
            <span>Before you come in</span>
          </div>
          <MaskLines
            className="display mt-8 text-[clamp(2.6rem,5.4vw,4.8rem)]"
            lines={["What to bring", <em key="b" className="italic">to the first meeting.</em>]}
          />
          <Link
            href="/contact"
            className="mt-10 inline-block bg-oxblood px-7 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-oxblood-deep"
          >
            Book a consultation
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <ol className="border-t border-ink/80">
            {ITEMS.map((t, i) => (
              <li
                key={i}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6"
              >
                <span className="label pt-1 text-oxblood">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug text-ink">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-lg text-[15px] text-muted">
            Missing something? Come anyway. A lawyer can work out the rest from
            what you have.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
