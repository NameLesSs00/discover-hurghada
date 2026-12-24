"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Trip } from "@/types/trip";
import { formatDuration, formatPrice } from "@/lib/format";
import { CalendarIcon, ClockIcon, StarIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface TripCardProps {
  trip: Trip;
  onBook: (trip: Trip) => void;
}

export function TripCard({ trip, onBook }: TripCardProps) {
  const tripHref = `/trips/${trip.slug}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-sea-900/10 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
    >
      <Link href={tripHref} className="relative block aspect-[16/10] w-full overflow-hidden bg-sea-950">
        <Image
          src={trip.images[0]}
          alt={trip.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-xs font-bold leading-none text-sea-800 shadow-sm">
            {trip.category}
          </span>
          {trip.badge && (
            <span className="inline-flex items-center rounded-full bg-coral-500 px-3 py-1.5 text-xs font-bold leading-none text-white shadow-sm">
              {trip.badge}
            </span>
          )}
        </div>

        <div className="absolute right-3 bottom-3 rounded-2xl bg-white/95 px-3 py-1.5 text-right shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
          <span className="block text-[10px] font-medium text-ink-500 uppercase">From</span>
          <span className="text-lg font-extrabold leading-none text-coral-600">
            {formatPrice(trip.price)}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <ClockIcon className="h-3.5 w-3.5 text-sea-600" />
              {trip.startTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarIcon className="h-3.5 w-3.5 text-sea-600" />
              {formatDuration(trip.duration)}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-ink-900">
            <StarIcon className="h-3.5 w-3.5 text-sun-400" />
            {trip.rating.toFixed(1)}
          </span>
        </div>

        <Link href={tripHref} className="mt-2.5 block">
          <h3 className="text-lg font-bold tracking-tight text-ink-900 transition group-hover:text-sea-700">
            {trip.title}
          </h3>
        </Link>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-700">
          {trip.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-sea-900/10 pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onBook(trip)}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-whatsapp-hover active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Book on WhatsApp</span>
          </button>
          <Link
            href={tripHref}
            className="inline-flex h-11 items-center justify-center rounded-full border border-sea-500/40 bg-sea-50/50 px-4 text-xs font-semibold text-sea-700 transition hover:border-sea-600 hover:bg-sea-500 hover:text-white active:scale-[0.97]"
          >
            View Trip Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
