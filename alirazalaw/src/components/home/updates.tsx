import Reveal from "@/components/ui/reveal";

const POSTS = [
  { href: "https://x.com/usmanbuttjr/status/2003061026653430003?s=46&t=b3qOWrv1AOTF6qajpukA7Q" },
  { href: "https://x.com/usmanbuttjr/status/2005518017871200298?s=46&t=b3qOWrv1AOTF6qajpukA7Q" },
];

export default function Updates() {
  return (
    <section className="bg-paper-deep py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <Reveal>
          <div className="label eyebrow">On X</div>
          <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)]">Latest legal updates</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {POSTS.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.06}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 border border-line bg-white p-7 transition-colors hover:border-gold sm:p-8"
              >
                <span>
                  <span className="label block text-gold">Update {i + 1}</span>
                  <span className="display mt-2 block text-[1.6rem] leading-snug">Read the post on X</span>
                </span>
                <span aria-hidden className="text-2xl text-accent transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
