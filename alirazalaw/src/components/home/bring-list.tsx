import Link from "next/link";
import Reveal from "@/components/ui/reveal";

const ITEMS = [
  "Any FIR, complaint, notice, summons or court order you have received.",
  "The dates that matter: when you received it, and when your hearing or reply is due.",
  "Documents, receipts, contracts and messages connected to the matter.",
  "A copy of your CNIC and the names of everyone involved.",
];

export default function BringList() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="label eyebrow">Your first meeting</div>
          <h2 className="display mt-5 text-[clamp(2rem,3.8vw,3.2rem)]">What to bring</h2>
          <Link href="/contact" className="btn btn-primary mt-8">
            Book a consultation
          </Link>
        </Reveal>
        <Reveal delay={0.06}>
          <ol className="border-t border-ink/70">
            {ITEMS.map((t, i) => (
              <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5">
                <span className="display text-xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[17px] leading-snug text-ink">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-lg text-[15px] text-muted">If you do not have everything, bring what you have.</p>
        </Reveal>
      </div>
    </section>
  );
}
