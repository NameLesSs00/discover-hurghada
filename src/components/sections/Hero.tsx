"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

const TRUST_CHIPS = [
  "Free Hurghada Hotel Pick-Up",
  "Instant WhatsApp Confirmation",
  "Licensed Local Guides",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[48vh] items-center overflow-hidden bg-sea-950 py-12 sm:min-h-[46vh] sm:py-16"
    >
      {/* Subtle Ken Burns zoom on Hero Red Sea photo */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/sections/hero.jpg"
          alt="Turquoise Red Sea waters and sandy island shoreline in Hurghada, Egypt"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/68 to-sea-900/30" />

      {/* Floating ambient glows */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 right-[12%] h-52 w-52 rounded-full bg-sea-400/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-8 left-[35%] h-44 w-44 rounded-full bg-sun-400/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sun-300 uppercase backdrop-blur-xs"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sun-300" />
            Explore. Relax. Enjoy.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Hurghada Trips &amp; Red Sea Excursions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mt-3 text-base leading-relaxed text-sand-100/90 sm:text-lg"
          >
            Island hopping, coral reef snorkeling, desert safaris, and iconic day trips
            to Luxor and Cairo — curated by locals in Hurghada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#trips"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-lg transition hover:bg-coral-600 active:scale-[0.98]"
            >
              <span>Browse Trips</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book on WhatsApp</span>
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-sand-100/90 sm:text-sm"
          >
            {TRUST_CHIPS.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sea-500 text-white">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
