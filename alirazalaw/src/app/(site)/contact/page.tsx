import type { Metadata } from "next";
import ContactForm from "@/components/contact/contact-form";
import PageHeader from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Contact",
  description: "Office 34, Main Johar Road, F-8 Markaz, Islamabad. Phone 0342 1000004.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        number="03"
        label="Contact"
        title={
          <>
            Tell us what <span className="text-accent">happened.</span>
          </>
        }
        intro="Call, message on WhatsApp, or send the form. If a hearing or a reply deadline is close, call."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-16 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <dl className="border-t border-ink/80">
              <div className="border-b border-line py-6">
                <dt className="label text-muted">Phone</dt>
                <dd className="mt-2">
                  <a href="tel:+923421000004" className="display text-3xl hover:text-accent">
                    0342 1000004
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-6">
                <dt className="label text-muted">WhatsApp</dt>
                <dd className="mt-2">
                  <a
                    href="https://wa.me/923421000004"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u text-lg"
                  >
                    Message on WhatsApp
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-6">
                <dt className="label text-muted">Email</dt>
                <dd className="mt-2">
                  <a href="mailto:alirazarao@live.com" className="link-u text-lg">
                    alirazarao@live.com
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-6">
                <dt className="label text-muted">Office</dt>
                <dd className="mt-2 text-lg leading-snug">
                  Office 34, Main Johar Road,
                  <br />
                  Near PSO, F-8 Markaz,
                  <br />
                  Islamabad
                </dd>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Main+Johar+Road+F-8+Markaz+Islamabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u mt-3 inline-block text-[15px] text-accent"
                >
                  Open in Google Maps
                </a>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
