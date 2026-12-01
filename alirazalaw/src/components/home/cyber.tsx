import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";

const TOPICS = [
  "Notices and inquiries from the FIA cyber crime wing",
  "Bail and trial before the PECA special courts",
  "Online harassment, defamation and fraud complaints",
  "Collection and certification of electronic evidence",
];

export default function Cyber() {
  return (
    <section className="glow bg-night text-on-night">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-10 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="label eyebrow !text-on-night-muted">A main area of practice</div>
          <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)]">Cyber crime and the PECA special courts</h2>
          <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-on-night-muted">
            Cases under the Prevention of Electronic Crimes Act, 2016 are a main part of the practice.
          </p>
          <ul className="mt-6 space-y-3 text-[16px]">
            {TOPICS.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
          <Link href="/practice-areas/cyber-crime" className="btn btn-light mt-8">
            Read more
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/office-wide.jpg"
              alt="Ali Raza Rao at his desk"
              fill
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
