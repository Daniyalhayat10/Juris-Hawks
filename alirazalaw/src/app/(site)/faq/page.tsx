import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Frequently Asked Questions" };

const FAQS = [
  {
    q: "How do I book an initial consultation?",
    a: "Use the contact form or call the office directly. Most initial consultations can be scheduled within a few business days, and urgent matters (such as a recent FIR or an imminent hearing) are prioritised.",
  },
  {
    q: "What should I bring to a first consultation?",
    a: "Any documents relevant to your matter: court orders, notices, contracts, correspondence, or FIR copies. If you're unsure what's relevant, bring everything you have; it's easier to set aside what isn't needed than to work without it.",
  },
  {
    q: "Do you take cases outside Islamabad?",
    a: "Yes, where the matter is before the Supreme Court, Islamabad High Court, or a tribunal with jurisdiction reachable from Islamabad. For matters strictly local to another city's district courts, a referral to appropriate local counsel may be more practical, and that will be discussed candidly at the consultation.",
  },
  {
    q: "How are fees structured?",
    a: "Fee structures depend on the nature and expected duration of the matter. This is discussed transparently before any engagement begins, so there are no surprises.",
  },
  {
    q: "Can foreign clients or companies be represented?",
    a: "Yes. Foreign individuals and companies with legal interests, disputes, or regulatory exposure in Pakistan are represented directly, with coordination across jurisdictions where a matter requires it.",
  },
  {
    q: "How long do typical matters take to resolve?",
    a: "It varies significantly by forum and complexity. Bail matters can move in days; constitutional petitions and civil suits often take many months to conclude. Realistic timelines are discussed early, not promised upfront.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">FAQ</div>
        <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          Frequently asked
          <br /> questions.
        </h1>

        <div className="mt-16 divide-y divide-panel-line border-t border-panel-line">
          {FAQS.map((f) => (
            <div key={f.q} className="py-7">
              <div className="font-display text-xl text-white">{f.q}</div>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-stone">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-between rounded-2xl border border-panel-line bg-panel p-7">
          <div>
            <div className="font-display text-xl">Still have a question?</div>
            <div className="mt-1 text-sm text-stone">Get in touch directly.</div>
          </div>
          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink"
          >
            Contact <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
