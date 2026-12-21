"use client";

import type { Trip } from "@/types/trip";
import { formatDuration, formatPrice } from "@/lib/format";
import { Modal } from "@/components/ui/Modal";
import { Gallery } from "@/components/trips/Gallery";
import {
  BackpackIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/ui/Icons";

interface TripDetailsModalProps {
  trip: Trip | null;
  onClose: () => void;
  onBook: (trip: Trip) => void;
}

export function TripDetailsModal({ trip, onClose, onBook }: TripDetailsModalProps) {
  return (
    <Modal open={Boolean(trip)} onClose={onClose} title={trip?.title ?? "Trip Details"} size="xl">
      {trip && (
        <div className="flex h-full min-h-0 flex-col">
          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-4 pt-5 pb-6 sm:px-8 sm:pt-7">
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-sea-50 px-3 py-1 text-xs font-semibold text-sea-700">
                  {trip.category}
                </span>
                {trip.badge && (
                  <span className="rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold text-coral-700">
                    {trip.badge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700">
                  <StarIcon className="h-3.5 w-3.5 text-sun-400" />
                  {trip.rating.toFixed(1)} ({trip.reviews} reviews)
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
                {trip.title}
              </h2>
              <p className="mt-1 text-sm text-ink-500 sm:text-base">{trip.tagline}</p>
            </div>

            <div className="mt-5">
              <Gallery key={trip.id} images={trip.images} title={trip.title} />
            </div>

            {/* Key Facts */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-sea-900/10 bg-sand-100/70 p-4 sm:grid-cols-4">
              <div className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                <div>
                  <p className="text-xs font-medium text-ink-500">Start Time</p>
                  <p className="text-sm font-semibold text-ink-900">{trip.startTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                <div>
                  <p className="text-xs font-medium text-ink-500">Duration</p>
                  <p className="text-sm font-semibold text-ink-900">
                    {formatDuration(trip.duration)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                <div>
                  <p className="text-xs font-medium text-ink-500">Pick-Up</p>
                  <p className="text-sm font-semibold text-ink-900">{trip.pickup}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <UsersIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                <div>
                  <p className="text-xs font-medium text-ink-500">Group Size</p>
                  <p className="text-sm font-semibold text-ink-900">{trip.groupSize}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h3 className="text-lg font-bold text-ink-900">About This Trip</h3>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                {trip.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-7">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                <SparklesIcon className="h-5 w-5 text-sun-500" />
                Highlights
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {trip.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-sea-50/70 px-3.5 py-2.5 text-sm text-ink-900"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary */}
            {trip.itinerary.length > 0 && (
              <div className="mt-7">
                <h3 className="text-lg font-bold text-ink-900">Trip Schedule</h3>
                <ol className="mt-3 space-y-3 border-l-2 border-sea-200 pl-5">
                  {trip.itinerary.map((step, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-sea-500" />
                      <p className="text-xs font-semibold text-sea-700 uppercase">
                        {step.time}
                      </p>
                      <p className="text-sm font-bold text-ink-900">{step.title}</p>
                      <p className="mt-0.5 text-sm text-ink-700">{step.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Includes & Excludes */}
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5">
                <h3 className="text-base font-bold text-emerald-950">What&apos;s Included</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink-900">
                  {trip.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-coral-100 bg-coral-50/50 p-5">
                <h3 className="text-base font-bold text-coral-700">What&apos;s Excluded</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink-900">
                  {trip.excludes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* What to Bring */}
            <div className="mt-7">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                <BackpackIcon className="h-5 w-5 text-sea-600" />
                What to Bring
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {trip.whatToBring.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-sea-900/10 bg-sand-100 px-3.5 py-1.5 text-xs font-medium text-ink-900 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sea-900/10 bg-white px-4 py-4 shadow-[0_-4px_16px_rgb(16_39_44/0.06)] sm:px-8">
            <div>
              <p className="text-xs font-medium text-ink-500">Price per {trip.price.unit}</p>
              <p className="text-2xl font-extrabold text-ink-900">
                {formatPrice(trip.price)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBook(trip)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-md transition hover:bg-coral-600 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book Now on WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
