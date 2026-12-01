import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";

export default function Intro() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-paper-deep lg:mx-0">
            <Image
              src="/images/portrait-blue.jpg"
              alt="Ali Raza Rao, advocate"
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="label eyebrow">About us</div>
          <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)]">Strategic counsel in criminal, customs, constitutional and corporate law</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-soft">
            <p>
              Ali Raza Rao is the Senior Partner at Juris Hawks, Advocates &amp; Corporate Counsel, with an
              office at F-8 Markaz, Islamabad. The firm protects rights, resolves complex disputes and acts
              for clients across Pakistan, before the High Courts, district courts and specialised tribunals.
            </p>
            <p>
              The team combines sharp legal insight with close attention to the client, so that justice is
              accessible, responsive and effective.
            </p>
          </div>
          <Link href="/about" className="btn btn-primary mt-8">
            About Ali Raza Rao
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
