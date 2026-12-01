import Image from "next/image";
import Reveal from "@/components/ui/reveal";
import MaskLines from "@/components/ui/mask-lines";

export default function Lecture() {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-paper-deep">
              <Image
                src="/images/lecture-photo.jpg"
                alt="Ali Raza Rao lecturing on the FIA Act, 1974"
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-[13px] text-muted">
              Lecturing on the FIA Act, 1974, Islamabad, 31 October 2025.
            </p>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <div className="label flex items-center gap-4 text-muted">
                <span className="text-accent">08</span>
                <span className="h-px w-10 bg-line" />
                <span>Teaching</span>
              </div>
              <MaskLines
                className="display mt-8 text-[clamp(2.6rem,5.4vw,4.8rem)]"
                lines={["He teaches", <em key="t" className="italic">the law too.</em>]}
              />
              <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
                The ECO Postal Staff College in Islamabad asked Ali Raza Rao to
                lecture probationary officers of the 35th Specialized Training
                Programme. His session on 31 October 2025 covered the Federal
                Investigation Agency Act, 1974: its legal framework, powers and
                jurisdiction.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative mt-8 aspect-[854/665] w-full max-w-md overflow-hidden border border-line bg-white">
                <Image
                  src="/images/invite-letter-crop.jpg"
                  alt="Invitation letter from the ECO Postal Staff College, Islamabad"
                  fill
                  sizes="448px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[13px] text-muted">
                The invitation letter, dated 30 October 2025.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
