import type { Metadata } from "next";
import ContactForm from "@/components/contact/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="pt-40 pb-24 sm:pt-48">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Contact</div>
          <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
            Let&rsquo;s discuss
            <br /> your matter.
          </h1>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-stone">
            Consultations are conducted directly with Ali Raza. Share the
            essentials below, or reach chambers directly using the details
            here.
          </p>

          <div className="mt-10 space-y-5 border-t border-panel-line pt-8 text-sm">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Office</div>
              <div className="mt-1 text-white/80">
                Office 34, Main Johar Road, Near PSO, F-8 Markaz, Islamabad
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Phone</div>
              <a href="tel:+923421000004" className="mt-1 block text-white/80 hover:text-white">
                0342 1000004
              </a>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Email</div>
              <a href="mailto:alirazarao@live.com" className="mt-1 block text-white/80 hover:text-white">
                alirazarao@live.com
              </a>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-gold">Office Hours</div>
              <div className="mt-1 text-white/80">Monday – Saturday, 10:00 AM – 7:00 PM</div>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
