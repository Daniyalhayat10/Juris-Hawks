import Image from "next/image";
import Reveal from "@/components/ui/reveal";

/** Real clippings and broadcasts. To swap any of them, change `src` and `alt`. */
const ITEMS = [
  {
    src: "/images/news-1.jpg",
    alt: "Newspaper report: IHC orders action against police officials, declares arrest as kidnapping",
    caption: "Newspaper report on an Islamabad High Court ruling",
  },
  {
    src: "/images/news-2.jpg",
    alt: "ARY News report showing the Islamabad High Court order sheet in W.P. No. 5208 of 2025",
    caption: "ARY News: Islamabad High Court order, W.P. No. 5208 of 2025",
  },
  {
    src: "/images/news-3.jpg",
    alt: "ARY News report on the Islamabad High Court order about off-loading from a flight",
    caption: "ARY News: the same order, further coverage",
  },
  {
    src: "/images/news-4.jpg",
    alt: "ARY News report on the Islamabad High Court written order",
    caption: "ARY News: written order of the court",
  },
];

export default function Landscape() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <Reveal>
          <div className="label eyebrow">In the courts and in the news</div>
          <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)]">Pakistan&rsquo;s legal landscape today</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {ITEMS.map((it, i) => (
            <Reveal key={it.src} delay={(i % 2) * 0.06}>
              <figure>
                <div className="relative aspect-[16/9] overflow-hidden border border-line bg-paper-deep">
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 640px) 600px, 92vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 text-[13.5px] text-muted">{it.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
