import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import ScrollWords from "@/components/ui/scroll-words";

export default function Intro() {
  return (
    <section className="py-28 sm:py-44">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-oxblood">01</span>
            <span className="h-px w-10 bg-line" />
            <span>The advocate</span>
          </div>
        </Reveal>

        <ScrollWords
          className="display mt-10 max-w-[18ch] text-[clamp(2.6rem,7vw,6.6rem)] leading-[1.02] sm:max-w-[22ch]"
          text="Ali Raza Rao argues criminal, constitutional, corporate and cyber crime cases in Islamabad."
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <Reveal>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[380px] lg:mx-0">
              <Image
                src="/images/hero-portrait.jpg"
                alt="Portrait of Ali Raza Rao"
                fill
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-end">
            <Reveal delay={0.05}>
              <div className="max-w-xl space-y-5 text-[19px] leading-relaxed text-ink-soft">
                <p>
                  He is a senior partner at Juris Hawks, Advocates &amp; Corporate
                  Counsel, with an office at F-8 Markaz.
                </p>
                <p>
                  He also teaches. In October 2025 the ECO Postal Staff College
                  invited him to lecture probationary officers on the FIA Act,
                  1974.
                </p>
              </div>
              <Link
                href="/about"
                className="link-u mt-9 inline-block pb-1 text-[15px] font-medium text-oxblood"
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
