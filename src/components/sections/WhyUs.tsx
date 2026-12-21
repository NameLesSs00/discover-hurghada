"use client";

import { motion } from "framer-motion";
import {
  CarIcon,
  CompassIcon,
  HeadphonesIcon,
  ShieldCheckIcon,
  TagIcon,
  UsersIcon,
} from "@/components/ui/Icons";

const REASONS = [
  {
    title: "Door-to-Door Hotel Pick-Up",
    description:
      "Air-conditioned transfers straight from your Hurghada hotel lobby to the marina or desert base and back.",
    icon: CarIcon,
    accent: "bg-sea-50 text-sea-600",
  },
  {
    title: "Licensed Local Guides",
    description:
      "Experienced Red Sea captains, certified snorkeling crews, and Egyptologist guides who know every hidden spot.",
    icon: CompassIcon,
    accent: "bg-sun-50 text-sun-500",
  },
  {
    title: "Clear, Fair Pricing",
    description:
      "Straightforward prices in EUR with inclusions and exclusions listed upfront — zero hidden fees on the day.",
    icon: TagIcon,
    accent: "bg-coral-50 text-coral-500",
  },
  {
    title: "Safety & Comfort First",
    description:
      "Well-maintained boats, quality snorkeling gear, life jackets for all ages, and insured modern vehicles.",
    icon: ShieldCheckIcon,
    accent: "bg-sea-50 text-sea-600",
  },
  {
    title: "Small & Private Options",
    description:
      "Join a relaxed group excursion or book a private boat, jeep, or island escape tailored to your schedule.",
    icon: UsersIcon,
    accent: "bg-sun-50 text-sun-500",
  },
  {
    title: "24/7 WhatsApp Support",
    description:
      "Message our Hurghada team directly before, during, or after your trip for fast answers and easy changes.",
    icon: HeadphonesIcon,
    accent: "bg-coral-50 text-coral-500",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden bg-sand-100 py-16 sm:py-24"
    >
      {/* Floating decorative coastal blobs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sea-300/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-sun-300/30 blur-3xl"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-6 w-full text-sand-50"
        preserveAspectRatio="none"
        viewBox="0 0 1440 48"
        fill="currentColor"
      >
        <path d="M0,0 L1440,0 L1440,20 C1200,48 960,4 720,24 C480,44 240,8 0,28 Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold tracking-widest text-sea-600 uppercase">
            Why Discover Hurghada
          </span>
          <h2
            id="why-us-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl"
          >
            Made for Effortless Red Sea Days
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
            From your morning pick-up to your sunset sail back to the marina, every
            detail is organized by a local team based right here in Hurghada.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                }}
                className="group rounded-3xl border border-sea-900/10 bg-white/95 p-6 shadow-[var(--shadow-card)] backdrop-blur-xs transition-shadow hover:shadow-[var(--shadow-card-hover)]"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${reason.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
