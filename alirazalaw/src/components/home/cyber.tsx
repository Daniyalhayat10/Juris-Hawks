import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import Reveal from "@/components/ui/reveal";

export default function Cyber() {
  return (
    <section className="glow bg-night py-24 text-on-night sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <Reveal>
          <div className="label flex items-center gap-4 text-on-night-muted">
            <span className="text-gold">04</span>
            <span className="h-px w-10 bg-night-line" />
            <span>A main area of practice</span>
          </div>
          <h2 className="display mt-6 text-[clamp(2.8rem,6.4vw,6rem)] leading-[1]">
            Cyber crime and the <em className="italic text-sky">PECA special courts.</em>
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-night-muted">
            Cases under the Prevention of Electronic Crimes Act, 2016: FIA cyber
            crime notices, online harassment and defamation complaints, hacking,
            and account or payment fraud. Cyber crime is one of the main areas
            of the practice.
          </p>
          <Link
            href="/practice-areas/cyber-crime"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium text-night transition-colors hover:bg-sky"
          >
            How a cyber crime case runs <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mx-auto grid aspect-square w-full max-w-[380px] place-items-center rounded-[2.5rem] border border-white/15 bg-white/5 backdrop-blur-xl">
            <div aria-hidden className="absolute inset-6 rounded-[2rem] border border-white/10" />
            <ShieldAlert size={120} strokeWidth={1.2} className="text-sky" aria-hidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
