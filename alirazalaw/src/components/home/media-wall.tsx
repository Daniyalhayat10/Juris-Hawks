"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const ITEMS = [
  {
    src: "/images/press-clip-ihc.jpg",
    w: 1280,
    h: 720,
    alt: "Newspaper clipping reporting an Islamabad High Court ruling",
    caption: "Newspaper clipping: an Islamabad High Court ruling",
  },
  {
    src: "/images/media-interview-grid.jpg",
    w: 851,
    h: 315,
    alt: "Television interview with Ali Raza Rao",
    caption: "Television interview",
  },
  {
    src: "/images/media-92news.jpg",
    w: 851,
    h: 315,
    alt: "92 News bulletin headlines about court proceedings",
    caption: "92 News bulletins",
  },
  {
    src: "/images/media-ary-order.jpg",
    w: 1280,
    h: 573,
    alt: "ARY News report showing an Islamabad High Court order sheet listing Ali Raza as advocate for the petitioner",
    caption: "ARY News: Islamabad High Court order, W.P. No. 5208 of 2025",
  },
  {
    src: "/images/media-ary-grid.jpg",
    w: 1023,
    h: 396,
    alt: "ARY News breaking news bulletins about court proceedings",
    caption: "ARY News breaking news",
  },
];

export default function MediaWall() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const t = setTimeout(measure, 600);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={outer}
      className="glow bg-night text-on-night"
      style={{ height: `calc(100vh + ${dist}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-10 px-6 sm:gap-16 sm:px-10 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
          <div className="w-[82vw] shrink-0 sm:w-[46vw] lg:w-[38vw]">
            <div className="label flex items-center gap-4 text-on-night-muted">
              <span className="text-gold">06</span>
              <span className="h-px w-10 bg-night-line" />
              <span>Press and television</span>
            </div>
            <h2 className="display mt-8 text-[clamp(2.8rem,6vw,5.6rem)]">
              Court cases make the news. <em className="italic">Some of these did.</em>
            </h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-on-night-muted">
              Clippings and TV screen grabs, kept as they were printed and
              broadcast. Keep scrolling.
            </p>
          </div>

          {ITEMS.map((it) => (
            <figure key={it.src} className="shrink-0">
              <Image
                src={it.src}
                width={it.w}
                height={it.h}
                alt={it.alt}
                sizes="70vw"
                loading="eager"
                className="h-[34vh] w-auto max-w-none rounded-xl sm:h-[46vh]"
              />
              <figcaption className="label mt-4 text-on-night-muted">{it.caption}</figcaption>
            </figure>
          ))}
          <div className="w-[6vw] shrink-0" />
        </motion.div>

        <div className="absolute inset-x-6 bottom-8 sm:inset-x-10">
          <div className="h-px w-full bg-night-line">
            <motion.div className="h-px bg-sky" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
