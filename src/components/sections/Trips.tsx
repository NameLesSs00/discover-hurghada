"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "framer-motion";
import type { Trip, TripCategory } from "@/types/trip";
import { tripCategories } from "@/lib/trips";
import { TripCard } from "@/components/trips/TripCard";
import { BookingModal } from "@/components/trips/BookingModal";
import { TripDetailsModal } from "@/components/trips/TripDetailsModal";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

type FilterValue = "All" | TripCategory;
const FILTERS: FilterValue[] = ["All", ...tripCategories];

interface TripsProps {
  trips: Trip[];
}

export function Trips({ trips }: TripsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const [bookingTrip, setBookingTrip] = useState<Trip | null>(null);
  const [detailsTrip, setDetailsTrip] = useState<Trip | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [trackScope, animateTrack] = useAnimate();
  const hasNudgedRef = useRef(false);
  const isUserInteractingRef = useRef(false);

  const visibleTrips =
    activeFilter === "All"
      ? trips
      : trips.filter((trip) => trip.category === activeFilter);

  const updateScrollButtons = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  const triggerPeekNudge = useCallback(() => {
    const el = carouselRef.current;
    if (!el || hasNudgedRef.current || isUserInteractingRef.current) return;
    if (el.scrollWidth <= el.clientWidth + 10) return;

    hasNudgedRef.current = true;

    // Smooth GPU-accelerated peek: slide cards left to reveal the next card, hold briefly, slide back
    animateTrack(
      trackScope.current,
      { x: [0, -78, -78, 0] },
      {
        duration: 1.5,
        times: [0, 0.35, 0.65, 1],
        ease: "easeInOut",
      },
    );
  }, [animateTrack, trackScope]);

  // Trigger peek nudge once when Trips enters view on mobile/narrow screens
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    updateScrollButtons();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          window.setTimeout(() => {
            triggerPeekNudge();
          }, 300);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [triggerPeekNudge, updateScrollButtons]);

  useEffect(() => {
    updateScrollButtons();
  }, [visibleTrips.length, updateScrollButtons]);

  const handleFilterChange = (filter: FilterValue) => {
    setActiveFilter(filter);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollCarouselBy = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    isUserInteractingRef.current = true;
    const distance = Math.round(el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="trips"
      aria-labelledby="trips-heading"
      onMouseEnter={triggerPeekNudge}
      className="py-12 sm:py-20"
    >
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
                  onClick={() => handleFilterChange(filter)}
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

        {/* Mobile carousel controls + swipe hint */}
        {visibleTrips.length > 1 && (
          <div className="mt-6 flex items-center justify-between sm:hidden">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-600 px-3 py-1.5 text-xs font-bold leading-none text-white shadow-xs">
              Swipe to explore ({visibleTrips.length})
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous trip"
                disabled={!canScrollPrev}
                onClick={() => scrollCarouselBy("prev")}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${
                  canScrollPrev
                    ? "border-sea-900/15 bg-white text-ink-900 shadow-xs hover:bg-sea-50"
                    : "border-sea-900/10 bg-sand-100 text-ink-300"
                }`}
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next trip"
                disabled={!canScrollNext}
                onClick={() => scrollCarouselBy("next")}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition active:scale-95 ${
                  canScrollNext
                    ? "bg-coral-500 text-white shadow-md hover:bg-coral-600"
                    : "border border-sea-900/10 bg-sand-100 text-ink-300"
                }`}
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Horizontal swipe carousel on mobile, clean grid on tablet/desktop */}
        <div
          ref={carouselRef}
          onScroll={updateScrollButtons}
          onTouchStart={() => {
            isUserInteractingRef.current = true;
          }}
          onWheel={() => {
            isUserInteractingRef.current = true;
          }}
          className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pt-1 pb-4 sm:mx-0 sm:mt-9 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          <div
            ref={trackScope}
            className="flex flex-nowrap items-stretch gap-4 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="flex w-[84vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <TripCard
                    trip={trip}
                    onBook={setBookingTrip}
                    onViewDetails={setDetailsTrip}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <BookingModal trip={bookingTrip} onClose={() => setBookingTrip(null)} />
      <TripDetailsModal
        trip={detailsTrip}
        onClose={() => setDetailsTrip(null)}
      />
    </section>
  );
}
