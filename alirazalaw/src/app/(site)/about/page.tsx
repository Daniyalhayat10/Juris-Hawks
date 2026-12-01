import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ali Raza Rao is an advocate in Islamabad and a senior partner at Juris Hawks, Advocates & Corporate Counsel.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        number="01"
        label="About"
        title={
          <>
            Ali Raza Rao, <em className="italic">advocate.</em>
          </>
        }
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div className="relative aspect-[3/4] w-full max-w-[400px] bg-paper-deep">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Portrait of Ali Raza Rao"
              fill
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover object-top"
            />
          </div>

          <div className="max-w-2xl space-y-6 text-[18px] leading-relaxed text-ink-soft">
            <p>
              Ali Raza Rao is an advocate based in Islamabad and a senior partner at
              Juris Hawks, Advocates &amp; Corporate Counsel. The office is in F-8
              Markaz.
            </p>
            <p>
              His work is mostly criminal defence, constitutional petitions,
              corporate advice and cyber crime cases. The practice also takes on
              tax, banking, family, civil, service and regulatory matters, and acts
              for clients who live abroad.
            </p>
            <p>
              He teaches as well. In October 2025 the ECO Postal Staff College
              invited him to lecture probationary officers on the Federal
              Investigation Agency Act, 1974.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 sm:px-10 md:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden bg-paper">
            <Image
              src="/images/office-desk.jpg"
              alt="Ali Raza Rao at his desk"
              fill
              sizes="(min-width: 768px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="label text-muted">The office</div>
            <p className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]">
              Office 34, Main Johar Road, near PSO, F-8 Markaz, Islamabad.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep"
              >
                Book a consultation
              </Link>
              <a
                href="tel:+923421000004"
                className="border border-ink/30 px-6 py-3 text-[15px] transition-colors hover:border-ink"
              >
                0342 1000004
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
