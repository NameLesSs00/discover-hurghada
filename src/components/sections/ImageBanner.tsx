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
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={containerRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative isolate flex min-h-[56vh] items-center overflow-hidden bg-sea-950 py-20 sm:py-28"
    >
      <motion.div
        style={{ y: imageY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 -z-10"
      >
        <Image
          src="/images/sections/banner.jpg"
          alt="Crystal-clear Red Sea coastline and desert horizon near Hurghada"
          fill
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-sea-950/90 via-sea-950/65 to-sea-950/45" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="inline-block rounded-full bg-sun-400/20 px-3.5 py-1 text-xs font-bold tracking-widest text-sun-300 uppercase backdrop-blur-xs">
            The Red Sea &amp; Beyond
          </span>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Explore. Relax. Enjoy.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100/90 sm:text-lg">
            Drift over colorful coral gardens in the morning, unwind on powdery white
            island sand by midday, and watch the Eastern Desert glow gold at sunset.
            Hurghada brings together sea, sand, and five millennia of Egyptian history
            in one unforgettable holiday.
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="text-xl font-extrabold text-sun-300 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-sand-100/85 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <a
              href="#trips"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-sea-900 shadow-lg transition hover:bg-sand-100"
            >
              <span>Find Your Trip</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
