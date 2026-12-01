import Image from "next/image";
import Reveal from "@/components/ui/reveal";

export default function Lecture() {
  return (
    <section className="bg-paper-deep py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <Reveal>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden bg-paper">
              <Image
                src="/images/lecture-photo.jpg"
                alt="Ali Raza Rao lecturing on the FIA Act, 1974"
                fill
                sizes="(min-width: 1024px) 680px, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13.5px] text-muted">
              Lecture on the FIA Act, 1974, Islamabad, 31 October 2025.
            </figcaption>
          </figure>
          <div className="mt-5 grid grid-cols-2 gap-5">
            {[
              ["/images/lecture-room-1.jpg", "Probationary officers attending the lecture at the ECO Postal Staff College"],
              ["/images/lecture-room-2.jpg", "Ali Raza Rao presenting to the class"],
            ].map(([src, alt]) => (
              <div key={src} className="relative aspect-[3/2] overflow-hidden bg-paper">
                <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 330px, 46vw" className="object-cover" />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="label eyebrow">Teaching</div>
          <h2 className="display mt-5 text-[clamp(2rem,3.8vw,3.2rem)]">Lecture at the ECO Postal Staff College</h2>
          <p className="mt-5 text-[16.5px] leading-relaxed text-ink-soft">
            The ECO Postal Staff College in Islamabad invited Ali Raza Rao to lecture probationary officers
            of the 35th Specialized Training Programme. His session on 31 October 2025 covered the Federal
            Investigation Agency Act, 1974: its legal framework, powers and jurisdiction.
          </p>
          <figure className="mt-7">
            <div className="relative aspect-[854/665] w-full max-w-sm overflow-hidden border border-line bg-white">
              <Image
                src="/images/invite-letter-crop.jpg"
                alt="Invitation letter from the ECO Postal Staff College, Islamabad"
                fill
                sizes="384px"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-[13.5px] text-muted">The invitation letter, dated 30 October 2025.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
