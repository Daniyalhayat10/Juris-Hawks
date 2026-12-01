import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Questions people ask" };

const FAQS = [
  {
    q: "How do I book a consultation?",
    a: "Call 0342 1000004, message on WhatsApp, or use the form on the contact page. If you have a hearing or a reply deadline coming up, call.",
  },
  {
    q: "What should I bring?",
    a: "Any FIR, complaint, notice, summons or court order, the dates that matter, your documents and messages about the matter, and a copy of your CNIC. If something is missing, come anyway.",
  },
  {
    q: "Do you take cases outside Islamabad?",
    a: "Ask. It depends on the court and the case. If another lawyer would serve you better, you will be told.",
  },
  {
    q: "How are fees decided?",
    a: "Fees depend on the kind of case and how long it is likely to run. Ask about fees at the first meeting, before you decide to go ahead.",
  },
  {
    q: "Can you act for someone who lives abroad?",
    a: "Yes. Property, family and business matters in Pakistan can be run for a client overseas using a power of attorney and online meetings.",
  },
  {
    q: "How long will my case take?",
    a: "It depends on the court and the case. A bail application can be decided in days. A civil suit or a constitutional petition can take much longer. Ask for an honest estimate at the start.",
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
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        number="04"
        label="Questions"
        title={
          <>
            Questions people <em className="italic">ask first.</em>
          </>
        }
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
          <div className="max-w-3xl border-t border-ink/80">
            {FAQS.map((f) => (
              <div key={f.q} className="border-b border-line py-8">
                <h2 className="display text-[clamp(1.6rem,2.6vw,2.2rem)]">{f.q}</h2>
                <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-12 inline-block rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep"
          >
            Ask something else
          </Link>
        </div>
      </section>
    </main>
  );
}
