"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRightIcon } from "@/components/ui/Icons";

const HIGHLIGHTS = [
  { value: "12+", label: "Curated Excursions" },
  { value: "320+", label: "Sunny Days a Year" },
  { value: "4.9 / 5", label: "Traveler Rating" },
];

export function ImageBanner() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  return (
    <section
      ref={containerRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative isolate flex min-h-[58vh] items-center overflow-hidden bg-sea-950 py-20 sm:py-28"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 -z-10"
      >
        <Image
          src="/images/sections/banner.jpg"
          alt="Snorkelers swimming in vivid turquoise Red Sea water beside a white yacht and Giftun Island in Hurghada"
          fill
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-sea-950/90 via-sea-950/65 to-sea-900/25" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center rounded-full bg-sun-400 px-4 py-1.5 text-xs font-extrabold leading-none tracking-wider text-ink-900 uppercase shadow-sm"
          >
            The Red Sea &amp; Beyond
          </motion.span>
          <motion.h2
            id="experience-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Explore. Relax. Enjoy.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100/95 sm:text-lg"
          >
            Drift over colorful coral gardens in the morning, unwind on powdery white
            island sand by midday, and watch the Eastern Desert glow gold at sunset.
            Hurghada brings together sea, sand, and five millennia of Egyptian history
            in one unforgettable holiday.
          </motion.p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -4, scale: 1.03 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 0.22 + idx * 0.08 }}
                className="rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md"
              >
                <p className="text-xl font-extrabold text-sun-300 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-sand-100/90 sm:text-sm">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="mt-7"
          >
            <a
              href="#trips"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-sea-900 shadow-lg transition hover:bg-sand-100 active:scale-[0.98]"
            >
              <span>Find Your Trip</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
