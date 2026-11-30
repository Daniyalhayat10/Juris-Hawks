"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-night text-on-night">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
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
      {/* Left-to-right and bottom fades keep the headline readable without flattening the photo. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,13,0.9)_0%,rgba(20,17,13,0.62)_42%,rgba(20,17,13,0.05)_78%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,17,13,0.85)_0%,rgba(20,17,13,0)_38%)]"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-12 pt-[46svh] sm:px-10 sm:pb-16 sm:pt-48">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="label text-on-night/75"
        >
          Ali Raza Rao
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease }}
          className="display mt-5 max-w-4xl text-[clamp(3.2rem,7.6vw,7.2rem)]"
        >
          Advocate in <em className="italic">Islamabad.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-on-night/85 sm:text-xl"
        >
          Criminal defence, constitutional petitions, corporate advice and cyber
          crime cases.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            className="bg-on-night px-7 py-3.5 text-[15px] font-medium text-night transition-colors hover:bg-white"
          >
            Book a consultation
          </Link>
          <a
            href="tel:+923421000004"
            className="border border-white/40 px-7 py-3.5 text-[15px] transition-colors hover:border-white hover:bg-white/10"
          >
            Call 0342 1000004
          </a>
        </motion.div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/20 pt-5 text-[13px] text-on-night/70 sm:flex-row sm:justify-between">
          <span>Senior Partner, Juris Hawks, Advocates &amp; Corporate Counsel</span>
          <span>Office 34, Main Johar Road, F-8 Markaz, Islamabad</span>
        </div>
      </div>
    </section>
  );
}
