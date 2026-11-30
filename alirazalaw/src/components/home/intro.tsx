import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";

export default function Intro() {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] lg:mx-0">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Portrait of Ali Raza Rao"
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <div className="label flex items-center gap-4 text-muted">
              <span className="text-oxblood">01</span>
              <span className="h-px w-10 bg-line" />
              <span>The advocate</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="display mt-8 text-[clamp(2rem,4.2vw,3.6rem)] text-ink">
              Ali Raza Rao practises in Islamabad, mostly in criminal,
              constitutional, corporate and cyber crime matters.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-relaxed text-ink-soft">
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
              More about Ali
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
