import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-2xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Terms</div>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-stone">Last updated: November 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-white/80">
          <section>
            <h2 className="font-display text-xl text-white">No Advocate-Client Relationship</h2>
            <p className="mt-2">
              Use of this website, including submission of the contact form, does not create an
              advocate-client relationship. Such a relationship is established only through a
              separate, explicit engagement.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">General Information Only</h2>
            <p className="mt-2">
              Content published on this website, including the Insights section, is provided for
              general informational purposes and reflects the law as understood at the time of
              publication. It is not legal advice and should not be relied upon as a substitute
              for advice specific to your circumstances.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">No Guarantee of Outcome</h2>
            <p className="mt-2">
              Descriptions of practice areas, process, or past matters on this website do not
              constitute a guarantee, warranty, or prediction regarding the outcome of any current
              or future matter.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Intellectual Property</h2>
            <p className="mt-2">
              The content, design, and layout of this website are the property of Ali Raza Law
              Chambers unless otherwise credited, and may not be reproduced without permission.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the laws of Pakistan. Any dispute arising from use of
              this website falls within the jurisdiction of the courts at Islamabad.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
