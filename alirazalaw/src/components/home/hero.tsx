"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import MaskLines from "@/components/ui/mask-lines";
import { useIntroReady } from "@/components/layout/intro";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ready = useIntroReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section ref={ref} className="mesh relative overflow-hidden pt-28 sm:pt-36">
      <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-[1240px] items-center gap-10 px-6 pb-16 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-20">
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="label inline-flex items-center gap-3 rounded-full border border-accent/25 bg-white/70 px-4 py-2 text-accent backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Senior Partner, Juris Hawks
          </motion.p>

          <MaskLines
            as="h1"
            active={ready}
            delay={0.15}
            className="display mt-7 text-[clamp(3.4rem,8.6vw,8.2rem)] leading-[0.95] text-ink"
            lines={["Advocate in", <em key="i" className="italic text-accent">Islamabad.</em>]}
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
            transition={{ duration: 1, delay: 0.7, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            Criminal defence, constitutional petitions, customs and corporate
            advice, and cyber crime cases before the PECA special courts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
            transition={{ duration: 1, delay: 0.85, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-[15px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(33,88,255,0.7)] transition-colors hover:bg-accent-deep"
            >
              Book a consultation
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
            <a
              href="tel:+923421000004"
              className="flex items-center gap-2 rounded-full border border-ink/20 bg-white/70 px-7 py-4 text-[15px] text-ink backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              <Phone size={16} aria-hidden />
              0342 1000004
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 40 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:ml-auto"
        >
          <div
            aria-hidden
            className="absolute -right-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-br from-accent to-sky opacity-90 sm:-right-6 sm:-top-6"
          />
          <motion.div
            style={{ y: imgY }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-paper-deep shadow-[0_40px_80px_-30px_rgba(8,21,48,0.55)]"
          >
            <Image
              src="/images/portrait-suit.jpg"
              alt="Ali Raza Rao, advocate, in a three-piece suit"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-[50%_8%]"
            />
          </motion.div>

          <div className="absolute -bottom-5 left-2 right-2 rounded-2xl border border-white/60 bg-white/85 p-4 shadow-[0_20px_50px_-20px_rgba(8,21,48,0.5)] backdrop-blur-xl sm:-left-8 sm:right-auto sm:max-w-[290px]">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-white">
                <MapPin size={16} aria-hidden />
              </span>
              <p className="text-[13.5px] leading-snug text-ink-soft">
                <span className="block font-semibold text-ink">Office 34, Main Johar Road</span>
                Near PSO, F-8 Markaz, Islamabad
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
