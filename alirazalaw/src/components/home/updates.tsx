import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/reveal";

const POSTS = [
  { href: "https://x.com/usmanbuttjr/status/2003061026653430003?s=46&t=b3qOWrv1AOTF6qajpukA7Q" },
  { href: "https://x.com/usmanbuttjr/status/2005518017871200298?s=46&t=b3qOWrv1AOTF6qajpukA7Q" },
];

export default function Updates() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-accent">05</span>
            <span className="h-px w-10 bg-line" />
            <span>On X</span>
          </div>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]">
            Watch our latest <em className="italic text-accent">legal updates</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {POSTS.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.07}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 rounded-3xl border border-line bg-white p-8 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-[0_24px_50px_-24px_rgba(33,88,255,0.45)]"
              >
                <div>
                  <div className="label text-accent">Update {String(i + 1).padStart(2, "0")}</div>
                  <div className="display mt-3 text-[1.8rem] leading-tight">Open the post on X</div>
                  <div className="mt-2 text-[14px] text-muted">x.com/usmanbuttjr</div>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper-deep text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight size={20} aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
