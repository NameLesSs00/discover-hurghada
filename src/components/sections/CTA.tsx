"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Trip } from "@/types/trip";
import { siteConfig } from "@/lib/site";
import { generalWhatsappUrl, inquiryWhatsappUrl } from "@/lib/whatsapp";
import { MailIcon, PhoneIcon, UsersIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface CTAProps {
  trips: Trip[];
}

export function CTA({ trips }: CTAProps) {
  const [selectedTrip, setSelectedTrip] = useState("General Inquiry — Help Me Choose");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [email, setEmail] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!/^[+\d\s()-]{7,22}$/.test(trimmedPhone)) {
      toast.error("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const url = inquiryWhatsappUrl(selectedTrip, {
      fullName: trimmedName,
      phone: trimmedPhone,
      guests,
      email: trimmedEmail || undefined,
      hotelName: hotelName.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your trip inquiry!", {
      description: `Our Hurghada team will reply shortly to confirm availability.`,
    });

    setFullName("");
    setPhone("");
    setGuests(2);
    setEmail("");
    setHotelName("");
    setNotes("");
  };

  return (
    <section id="contact" aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-sea-950 px-6 py-12 shadow-2xl sm:px-10 sm:py-16 lg:px-14">
          {/* Hurghada Marina background photo with subtle motion */}
          <motion.div
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 -z-20"
          >
            <Image
              src="/images/sections/cta.jpg"
              alt="Hurghada Marina boats and palm trees at golden hour"
              fill
              sizes="(max-width: 1280px) 100vw, 1216px"
              quality={85}
              className="object-cover object-center opacity-45"
            />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sea-950/92 via-sea-900/82 to-sea-800/75" />

          {/* Ambient animated glow */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-sun-400/25 blur-3xl"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-left lg:col-span-5"
            >
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-sun-300 uppercase backdrop-blur-xs">
                Book Directly From Here
              </span>
              <h2
                id="cta-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Ready for Your Red Sea Adventure?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sand-100/90 sm:text-base">
                Send us your trip interest straight from this form — no pop-ups needed.
                Our Hurghada team replies quickly on WhatsApp with availability, family
                rates, and your hotel pick-up time.
              </p>

              <div className="mt-7 space-y-3 text-sm text-sand-100">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex w-fit items-center gap-2.5 transition hover:text-sun-300"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sun-300">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex w-fit items-center gap-2.5 transition hover:text-sun-300"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sun-300">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                  <span>Quick WhatsApp Chat</span>
                </a>
              </div>
            </motion.div>

            {/* Right Inline Booking Form */}
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-3xl border border-white/20 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sea-900/10 pb-3">
                <h3 className="text-lg font-bold text-ink-900">
                  Quick Trip Inquiry
                </h3>
                <span className="rounded-full bg-sea-50 px-3 py-1 text-xs font-semibold text-sea-700">
                  No upfront payment
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="cta-trip" className="block text-xs font-semibold text-ink-700 uppercase">
                    Choose Trip
                  </label>
                  <select
                    id="cta-trip"
                    value={selectedTrip}
                    onChange={(e) => setSelectedTrip(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  >
                    <option value="General Inquiry — Help Me Choose">
                      Not sure yet — Help me choose
                    </option>
                    {trips.map((trip) => (
                      <option key={trip.id} value={`${trip.title} (€${trip.price.amount}/person)`}>
                        {trip.title} — €{trip.price.amount} / person
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cta-name" className="block text-xs font-semibold text-ink-700 uppercase">
                    Full Name <span className="text-coral-500">*</span>
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="cta-phone" className="block text-xs font-semibold text-ink-700 uppercase">
                    Phone / WhatsApp <span className="text-coral-500">*</span>
                  </label>
                  <input
                    id="cta-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+20 / +44 ..."
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="cta-email" className="block text-xs font-semibold text-ink-700 uppercase">
                    Email <span className="font-normal text-ink-500 normal-case">(optional)</span>
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-ink-700 uppercase">
                    Guests
                  </span>
                  <div className="mt-1.5 flex h-11 items-center justify-between rounded-xl border border-ink-300/60 bg-white px-2">
                    <span className="inline-flex items-center gap-1.5 pl-1.5 text-sm text-ink-700">
                      <UsersIcon className="h-4 w-4 text-sea-600" />
                      {guests} {guests === 1 ? "Guest" : "Guests"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease inquiry guests"
                        disabled={guests <= 1}
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-sand-100 text-sm font-bold text-ink-900 transition hover:bg-sea-100 disabled:opacity-40"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        aria-label="Increase inquiry guests"
                        disabled={guests >= 20}
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-sea-500 text-sm font-bold text-white transition hover:bg-sea-600 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cta-hotel" className="block text-xs font-semibold text-ink-700 uppercase">
                    Hotel Name / Pick-Up{" "}
                    <span className="font-normal text-ink-500 normal-case">(optional)</span>
                  </label>
                  <input
                    id="cta-hotel"
                    type="text"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    placeholder="e.g. Steigenberger Al Dau Beach Hotel"
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cta-notes" className="block text-xs font-semibold text-ink-700 uppercase">
                    Extra Notes{" "}
                    <span className="font-normal text-ink-500 normal-case">(optional)</span>
                  </label>
                  <textarea
                    id="cta-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Travel dates, questions, or special requests..."
                    className="mt-1.5 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 py-2.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral-500 px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-coral-600 active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Send Inquiry on WhatsApp</span>
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
