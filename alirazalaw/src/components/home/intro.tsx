import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import ScrollWords from "@/components/ui/scroll-words";

export default function Intro() {
  return (
    <section className="bg-paper-deep py-28 sm:py-40">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-accent">07</span>
            <span className="h-px w-10 bg-line" />
            <span>About us</span>
          </div>
        </Reveal>

        <ScrollWords
          className="display mt-10 max-w-[18ch] text-[clamp(2.6rem,7vw,6.6rem)] leading-[1.02] sm:max-w-[22ch]"
          text="Strategic counsel in criminal, customs, constitutional and corporate law, with cyber crime at the centre."
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-3xl shadow-[0_30px_70px_-30px_rgba(8,21,48,0.55)] lg:mx-0">
              <Image
                src="/images/office-desk-wide.jpg"
                alt="Ali Raza Rao at his desk in the Islamabad office"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-[62%_center]"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-end">
            <Reveal delay={0.05}>
              <div className="max-w-xl space-y-5 text-[19px] leading-relaxed text-ink-soft">
                <p>
                  Ali Raza Rao is the senior partner at Juris Hawks, Advocates
                  &amp; Corporate Counsel, from an office at F-8 Markaz,
                  Islamabad. The firm protects rights, resolves complex disputes
                  and acts for clients across Pakistan, before the High Courts,
                  district courts and specialised tribunals.
                </p>
                <p>
                  The team combines sharp legal insight with real attention to
                  the client, so that justice is accessible, responsive and
                  effective.
                </p>
                <p>
                  He also teaches. In October 2025 the ECO Postal Staff College
                  invited him to lecture probationary officers on the FIA Act,
                  1974.
                </p>
              </div>
              <Link
                href="/about"
                className="link-u mt-9 inline-block pb-1 text-[15px] font-medium text-accent"
              >
                More about Ali &rarr;
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
