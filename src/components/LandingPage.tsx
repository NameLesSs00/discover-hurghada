"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Anchor,
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Sunset,
  Waves,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

type Category = "All" | "Sea" | "Desert" | "City";

interface Experience {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  duration: string;
  price: string;
  rating: string;
  description: string;
  gradient: string;
  icon: typeof Waves;
  highlight?: string;
}

const EXPERIENCES: Experience[] = [
  {
    id: "orange-bay",
    title: "Orange Bay & Giftun Snorkeling",
    category: "Sea",
    duration: "Full day · 8 hrs",
    price: "$45",
    rating: "4.9",
    description:
      "Sail across turquoise waters to powdery white sands, with two guided coral reef snorkeling stops and lunch on board.",
    gradient: "from-cyan-500 via-teal-600 to-sky-900",
    icon: Palmtree,
    highlight: "Most Popular",
  },
  {
    id: "scuba-dive",
    title: "Red Sea Coral Reef Scuba Dive",
    category: "Sea",
    duration: "6 hrs",
    price: "$68",
    rating: "4.9",
    description:
      "Beginner-friendly intro dives or certified two-tank explorations around vibrant drop-offs and reef gardens.",
    gradient: "from-sky-500 via-blue-700 to-slate-950",
    icon: Waves,
  },
  {
    id: "desert-safari",
    title: "Sunset Quad & Bedouin Desert Safari",
    category: "Desert",
    duration: "5 hrs",
    price: "$39",
    rating: "4.8",
    description:
      "Ride through golden Eastern Desert dunes, watch the sunset over the mountains, and share tea at a Bedouin camp.",
    gradient: "from-amber-400 via-orange-600 to-stone-900",
    icon: Sunset,
    highlight: "Best Value",
  },
  {
    id: "yacht-cruise",
    title: "Private Sunset Yacht Charter",
    category: "Sea",
    duration: "4 hrs",
    price: "$180",
    rating: "5.0",
    description:
      "Unwind on your own private deck along the Hurghada coastline with music, chilled drinks, and golden-hour views.",
    gradient: "from-indigo-400 via-sky-700 to-cyan-950",
    icon: Anchor,
  },
  {
    id: "el-gouna",
    title: "El Gouna Lagoons & Marina Tour",
    category: "City",
    duration: "4 hrs",
    price: "$32",
    rating: "4.7",
    description:
      "Wander palm-lined canals, boutique cafés, and Abu Tig Marina with optional shuttle transfer and free promenade time.",
    gradient: "from-emerald-400 via-teal-600 to-slate-900",
    icon: Compass,
  },
  {
    id: "old-town",
    title: "Hurghada Marina & El Dahar Evening",
    category: "City",
    duration: "3.5 hrs",
    price: "$28",
    rating: "4.8",
    description:
      "Experience local spice markets, coastal mosque architecture, and fresh seafood along the glowing waterfront.",
    gradient: "from-rose-400 via-orange-500 to-slate-900",
    icon: MapPin,
  },
];

const DESTINATIONS = [
  {
    name: "Giftun Islands",
    subtitle: "Protected marine park & shallow turquoise bays",
    tag: "45 min by boat",
    gradient: "from-cyan-400 via-teal-600 to-blue-950",
  },
  {
    name: "El Gouna",
    subtitle: "Red Sea lagoons, kitesurfing & relaxed marinas",
    tag: "30 min north",
    gradient: "from-sky-400 via-cyan-700 to-slate-950",
  },
  {
    name: "Eastern Desert",
    subtitle: "Canyon trails, star-filled skies & Bedouin hospitality",
    tag: "20 min inland",
    gradient: "from-amber-400 via-orange-600 to-stone-900",
  },
];

const PERKS = [
  {
    title: "Certified Local Guides",
    description: "Experienced Red Sea skippers, dive instructors, and desert leaders.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing",
    description: "Clear per-person rates with gear, transfers, and park fees listed upfront.",
    icon: CheckCircle2,
  },
  {
    title: "Flexible Rescheduling",
    description: "Free date changes up to 24 hours before your excursion departs.",
    icon: Clock,
  },
  {
    title: "Year-Round Sunshine",
    description: "Over 320 sunny days a year and warm, crystal-clear water.",
    icon: Sun,
  },
];

const CATEGORIES: Category[] = ["All", "Sea", "Desert", "City"];

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tripNote, setTripNote] = useState("");

  const filteredExperiences =
    activeCategory === "All"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeCategory);

  const toggleSave = (item: Experience) => {
    setSavedIds((prev) => {
      const exists = prev.includes(item.id);
      if (exists) {
        toast.info(`Removed "${item.title}" from your wishlist.`);
        return prev.filter((id) => id !== item.id);
      }
      toast.success(`Saved "${item.title}" to your wishlist.`);
      return [...prev, item.id];
    });
  };

  const handleReserve = (item: Experience) => {
    toast.success(`Inquiry started for ${item.title}`, {
      description: `${item.price} per guest · ${item.duration}. Scroll down to share your dates.`,
    });
    const el = document.getElementById("plan-trip");
    el?.scrollIntoView({ behavior: "smooth" });
    setTripNote(`Interested in: ${item.title} (${item.price}/guest)`);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Please enter your name and email address.");
      return;
    }
    toast.success("Trip request received!", {
      description: `Thanks ${name.trim()}, our Hurghada team will reply to ${email.trim()} shortly.`,
    });
    setName("");
    setEmail("");
    setTripNote("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafb] text-[#072230]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-800 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#072230]">
              Discover <span className="text-cyan-600">Hurghada</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#experiences" className="transition hover:text-cyan-700">
              Experiences
            </a>
            <a href="#destinations" className="transition hover:text-cyan-700">
              Destinations
            </a>
            <a href="#why-us" className="transition hover:text-cyan-700">
              Why Us
            </a>
          </nav>

          <a
            href="#plan-trip"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#072230] px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-700"
          >
            Plan My Trip
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041e2d] via-[#073a52] to-[#0c6b7c] text-white">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Egypt&apos;s Premier Red Sea Coast Guide
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Sun-Drenched Islands, Coral Reefs &amp;{" "}
              <span className="bg-gradient-to-r from-cyan-200 to-amber-200 bg-clip-text text-transparent">
                Golden Desert Skies
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cyan-50/85">
              Curated boat trips to Giftun &amp; Orange Bay, guided Red Sea dives, and
              sunset Bedouin safaris—handpicked by locals who call Hurghada home.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experiences"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#072230] shadow-lg transition hover:bg-cyan-50"
              >
                Explore Experiences
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  toast.info("Live sea conditions in Hurghada", {
                    description: "Sunny · 27°C air · 24°C water · Great visibility today.",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Sun className="h-4 w-4 text-amber-300" />
                Check Today&apos;s Conditions
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/15 pt-8"
          >
            <div>
              <p className="text-2xl font-bold text-white sm:text-3xl">320+</p>
              <p className="mt-1 text-xs text-cyan-100/80 sm:text-sm">Sunny days yearly</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white sm:text-3xl">40+</p>
              <p className="mt-1 text-xs text-cyan-100/80 sm:text-sm">Reef &amp; wreck sites</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white sm:text-3xl">4.9★</p>
              <p className="mt-1 text-xs text-cyan-100/80 sm:text-sm">Guest satisfaction</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experiences */}
      <section id="experiences" className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-600">
              Top Experiences
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#072230] sm:text-4xl">
              Handpicked Hurghada Adventures
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-full bg-slate-200/70 p-1">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    isActive ? "text-white" : "text-slate-600 hover:text-[#072230]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilter"
                      className="absolute inset-0 rounded-full bg-[#072230]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((item) => {
              const Icon = item.icon;
              const isSaved = savedIds.includes(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${item.gradient} p-5 text-white`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                        {item.category}
                      </span>
                      <button
                        type="button"
                        aria-label={`Save ${item.title}`}
                        onClick={() => toggleSave(item)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/30"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isSaved ? "fill-rose-400 text-rose-400" : "text-white"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-end justify-between">
                      <Icon className="h-10 w-10 text-white/90 transition group-hover:scale-110" />
                      {item.highlight && (
                        <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-semibold text-stone-900">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{item.duration}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-[#072230]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <span className="text-lg font-bold text-[#072230]">
                          {item.price}
                        </span>
                        <span className="text-xs text-slate-500"> / guest</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleReserve(item)}
                        className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3.5 py-1.5 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-600 hover:text-white"
                      >
                        Inquire
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-600">
              Explore The Coast
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#072230] sm:text-4xl">
              Three Iconic Sides of Hurghada
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DESTINATIONS.map((dest, index) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${dest.gradient} p-6 text-white shadow-md`}
              >
                <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                  {dest.tag}
                </span>
                <h3 className="text-2xl font-bold">{dest.name}</h3>
                <p className="mt-1 text-sm text-white/85">{dest.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why-us" className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#072230]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {perk.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Plan Trip Form */}
      <section id="plan-trip" className="px-6 pb-20">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#06283a] via-[#0a4b63] to-[#0e7490] p-8 text-white shadow-xl md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-200">
                Start Planning
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Build Your Red Sea Itinerary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cyan-50/85">
                Tell us when you&apos;re visiting and which experiences catch your eye.
                We&apos;ll send back a tailored plan with clear pricing.
              </p>
              <div className="mt-6 space-y-2 text-sm text-cyan-100">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-cyan-300" />
                  +20 100 000 0000
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-cyan-300" />
                  hello@discoverhurghada.com
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl bg-white/10 p-6 backdrop-blur-md"
            >
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-cyan-100">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sara Ahmed"
                  className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-cyan-100/50 focus:border-cyan-300 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-cyan-100">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sara@example.com"
                  className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-cyan-100/50 focus:border-cyan-300 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="note" className="block text-xs font-medium text-cyan-100">
                  Preferred Dates or Experiences
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={tripNote}
                  onChange={(e) => setTripNote(e.target.value)}
                  placeholder="e.g. Orange Bay + Desert Safari in March"
                  className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-cyan-100/50 focus:border-cyan-300 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white py-3 text-sm font-semibold text-[#072230] transition hover:bg-cyan-50"
              >
                Send Trip Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <p className="font-semibold text-[#072230]">Discover Hurghada</p>
          <p>© 2026 Discover Hurghada. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
