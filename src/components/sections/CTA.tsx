"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function CTA() {
  return (
    <section id="contact" aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-sea-950 px-6 py-16 text-center shadow-2xl sm:px-14 sm:py-24">
          {/* Hurghada Marina background photo with subtle motion */}
          <motion.div
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 -z-20"
          >
            <Image
              src="/images/sections/cta.jpg"
              alt="Hurghada Marina boats and palm trees at golden hour"
              fill
              sizes="(max-width: 1280px) 100vw, 1216px"
              quality={85}
              draggable={false}
              className="select-none object-cover object-center opacity-50"
            />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sea-950/90 via-sea-900/78 to-sea-800/72" />

          {/* Ambient animated glow */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-sun-400/30 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto max-w-2xl"
          >
            <span className="inline-flex items-center rounded-full bg-sun-400 px-4 py-1.5 text-xs font-extrabold leading-none tracking-wider text-ink-900 uppercase shadow-sm">
              Discover More
            </span>

            <h2
              id="cta-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Ready for Your Red Sea Adventure?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sand-100/90 sm:text-lg">
              Explore our full Hurghada travel guide for top hotels, beaches, restaurants,
              and insider tips — or message us directly on WhatsApp to plan your trips.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={siteConfig.mainSite}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-coral-600 active:scale-[0.98]"
              >
                <span>Visit Our Main Site</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/12 px-7 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/22 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
