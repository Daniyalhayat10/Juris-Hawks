import Image from "next/image";
import { Reveal } from "./Reveal";

const images = [
  { src: "/images/courtroom-art.jpg", caption: "Where advocacy happens" },
  { src: "/images/press-clip-ihc.jpg", caption: "Judgments that set precedent" },
  { src: "/images/media-ary-grid.jpg", caption: "Matters of public interest" },
  { src: "/images/media-92news.jpg", caption: "Legal commentary on air" },
];

export function LegalLandscape() {
  return (
    <section className="border-b border-ink-900/10 bg-parchment-200 py-16 dark:border-parchment-200/10 dark:bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">
            Pakistan&apos;s Legal Landscape Today
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.08}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/0 to-transparent opacity-80" />
                <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-parchment-100">
                  {img.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
