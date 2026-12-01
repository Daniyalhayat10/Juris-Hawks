"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import MaskLines from "@/components/ui/mask-lines";
import { useIntroReady } from "@/components/layout/intro";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ready = useIntroReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-night text-on-night"
    >
      <motion.div className="absolute inset-x-0 -top-[6%] h-[112%]" style={{ y: imgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={{ scale: ready ? 1 : 1.18 }}
          transition={{ duration: 2.6, ease }}
        >
          <Image
            src="/images/office-desk.jpg"
            alt="Ali Raza Rao at his desk in his Islamabad office"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] lg:object-center"
          />
        </motion.div>
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,13,0.92)_0%,rgba(20,17,13,0.6)_40%,rgba(20,17,13,0.04)_78%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,17,13,0.9)_0%,rgba(20,17,13,0)_40%)]"
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-12 pt-[56svh] sm:px-10 sm:pb-14 sm:pt-48"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="label text-on-night/75"
        >
          Ali Raza Rao
        </motion.p>

        <MaskLines
          as="h1"
          active={ready}
          delay={0.15}
          className="display mt-5 text-[clamp(3.4rem,9.4vw,9.4rem)] leading-[0.95]"
          lines={["Advocate in", <em key="i" className="italic">Islamabad.</em>]}
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
          transition={{ duration: 1, delay: 0.7, ease }}
          className="mt-8 max-w-lg text-lg leading-relaxed text-on-night/85 sm:text-xl"
        >
          Criminal defence, constitutional petitions, corporate advice and cyber
          crime cases.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
          transition={{ duration: 1, delay: 0.85, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            className="group flex items-center gap-3 bg-on-night px-7 py-4 text-[15px] font-medium text-night transition-colors hover:bg-white"
          >
            Book a consultation
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
          <a
            href="tel:+923421000004"
            className="border border-white/40 px-7 py-4 text-[15px] transition-colors hover:border-white hover:bg-white/10"
          >
            Call 0342 1000004
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-14 grid gap-3 border-t border-white/20 pt-5 text-[13px] text-on-night/70 sm:grid-cols-3"
        >
          <span>Senior Partner, Juris Hawks, Advocates &amp; Corporate Counsel</span>
          <span className="sm:text-center">Office 34, Main Johar Road, F-8 Markaz</span>
          <span className="flex items-center gap-3 sm:justify-end">
            Scroll
            <span className="relative block h-px w-14 overflow-hidden bg-white/25">
              <motion.span
                className="absolute inset-y-0 left-0 w-1/2 bg-white"
                animate={{ x: ["-100%", "220%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
