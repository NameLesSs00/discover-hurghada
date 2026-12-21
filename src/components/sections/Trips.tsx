"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Trip, TripCategory } from "@/types/trip";
import { tripCategories } from "@/lib/trips";
import { TripCard } from "@/components/trips/TripCard";
import { BookingModal } from "@/components/trips/BookingModal";
import { TripDetailsModal } from "@/components/trips/TripDetailsModal";

type FilterValue = "All" | TripCategory;
const FILTERS: FilterValue[] = ["All", ...tripCategories];

interface TripsProps {
  trips: Trip[];
}

export function Trips({ trips }: TripsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const [bookingTrip, setBookingTrip] = useState<Trip | null>(null);
  const [detailsTrip, setDetailsTrip] = useState<Trip | null>(null);

  const visibleTrips =
    activeFilter === "All"
      ? trips
      : trips.filter((trip) => trip.category === activeFilter);

  const handleBookFromDetails = (trip: Trip) => {
    setDetailsTrip(null);
    setBookingTrip(trip);
  };

  return (
    <section id="trips" aria-labelledby="trips-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-sea-600 uppercase">
              Curated Excursions
            </span>
            <h2
              id="trips-heading"
              className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl"
            >
              Popular Hurghada Trips
            </h2>
            <p className="mt-2 text-sm text-ink-700 sm:text-base">
              Choose an island escape, snorkeling adventure, desert safari, or historic
              day tour. Tap any trip for full details or book instantly on WhatsApp.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter trips by category"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full border border-sea-900/10 bg-white p-1.5 shadow-xs"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive ? "text-white" : "text-ink-700 hover:text-sea-700"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTripCategory"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-sea-500"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleTrips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onBook={setBookingTrip}
                onViewDetails={setDetailsTrip}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <BookingModal trip={bookingTrip} onClose={() => setBookingTrip(null)} />
      <TripDetailsModal
        trip={detailsTrip}
        onClose={() => setDetailsTrip(null)}
        onBook={handleBookFromDetails}
      />
    </section>
  );
}
