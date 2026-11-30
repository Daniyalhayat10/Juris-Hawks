import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto max-w-2xl px-6 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Privacy</div>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-stone">Last updated: November 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-white/80">
          <section>
            <h2 className="font-display text-xl text-white">Information We Collect</h2>
            <p className="mt-2">
              When you submit the contact form on this website, we collect your name, email
              address, phone number (if provided), the practice area you select, and the message
              you write. This information is stored securely and used only to respond to your
              enquiry.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">How We Use Your Information</h2>
            <p className="mt-2">
              Information submitted through this website is used solely to respond to your
              enquiry and, where you engage our services, to administer that engagement. We do
              not sell, rent, or share your information with third parties for marketing
              purposes.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Confidentiality</h2>
            <p className="mt-2">
              Communications with this office are treated with the confidentiality expected of a
              legal practice. Submitting the contact form does not, by itself, create an
              advocate-client relationship; that relationship begins only once a formal
              engagement is agreed.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Data Retention and Security</h2>
            <p className="mt-2">
              Contact submissions are retained only as long as necessary to respond to your
              enquiry or administer an engagement, and are stored on secured infrastructure with
              access limited to authorised personnel.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Your Rights</h2>
            <p className="mt-2">
              You may request that information you have submitted be corrected or deleted by
              contacting us directly using the details on the Contact page.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-white">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be directed to{" "}
              <a href="mailto:alirazarao@live.com" className="text-gold-bright hover:underline">
                alirazarao@live.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
