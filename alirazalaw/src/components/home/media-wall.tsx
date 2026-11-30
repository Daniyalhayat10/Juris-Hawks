import Image from "next/image";
import Reveal from "@/components/ui/reveal";

export default function MediaWall() {
  return (
    <section className="bg-night py-24 text-on-night sm:py-32">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-on-night-muted">
            <span className="text-brass">03</span>
            <span className="h-px w-10 bg-night-line" />
            <span>Press and television</span>
          </div>
          <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)]">
            Court cases make the news. Some of these did.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-night-muted">
            Newspaper clippings and TV screen grabs, kept as they were
            broadcast and printed.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden bg-night-soft">
                <Image
                  src="/images/press-clip-ihc.jpg"
                  alt="Newspaper clipping reporting an Islamabad High Court ruling"
                  fill
                  sizes="(min-width: 1024px) 700px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-on-night-muted">
                Newspaper clipping: an Islamabad High Court ruling.
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.1}>
              <figure>
                <div className="relative aspect-[851/315] overflow-hidden bg-night-soft">
                  <Image
                    src="/images/media-interview-grid.jpg"
                    alt="Television interview with Ali Raza Rao"
                    fill
                    sizes="(min-width: 1024px) 500px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] text-on-night-muted">
                  Television interview.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.18}>
              <figure>
                <div className="relative aspect-[851/315] overflow-hidden bg-night-soft">
                  <Image
                    src="/images/media-92news.jpg"
                    alt="92 News bulletin headlines about court proceedings"
                    fill
                    sizes="(min-width: 1024px) 500px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] text-on-night-muted">
                  92 News bulletins.
                </figcaption>
              </figure>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-12">
            <figure>
              <div className="relative aspect-[1023/396] overflow-hidden bg-night-soft lg:aspect-[1023/300]">
                <Image
                  src="/images/media-ary-grid.jpg"
                  alt="ARY News breaking news bulletins about court proceedings"
                  fill
                  sizes="(min-width: 1240px) 1240px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-on-night-muted">
                ARY News breaking news bulletins.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
