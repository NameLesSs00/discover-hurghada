"use client";

import Image from "next/image";
import Link from "next/link";
import type { Trip } from "@/types/trip";
import { formatDuration, formatPrice } from "@/lib/format";
import { Gallery } from "@/components/trips/Gallery";
import { BookingForm } from "@/components/trips/BookingForm";
import {
  BackpackIcon,
  CalendarIcon,
  CheckIcon,
  ChevronLeftIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/ui/Icons";

interface TripDetailsViewProps {
  trip: Trip;
  relatedTrips: Trip[];
}

export function TripDetailsView({ trip, relatedTrips }: TripDetailsViewProps) {
  return (
    <div className="bg-sand-50 pb-24 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Breadcrumb / Back link */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 text-sm"
        >
          <Link
            href="/#trips"
            className="inline-flex items-center gap-1.5 rounded-full border border-sea-900/10 bg-white px-4 py-2 font-semibold text-ink-800 shadow-2xs transition hover:border-sea-500/40 hover:bg-sea-50 hover:text-sea-700"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Back to All Trips</span>
          </Link>

          <ol className="hidden items-center gap-2 text-xs text-ink-500 sm:flex">
            <li>
              <Link href="/" className="transition hover:text-sea-700">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#trips" className="transition hover:text-sea-700">
                Trips
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-ink-900">{trip.title}</li>
          </ol>
        </nav>

        {/* Title Header */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-sea-600 px-3 py-1 text-xs font-bold leading-none text-white">
              {trip.category}
            </span>
            {trip.badge && (
              <span className="inline-flex items-center rounded-full bg-coral-500 px-3 py-1 text-xs font-bold leading-none text-white">
                {trip.badge}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold leading-none text-ink-900 shadow-2xs border border-sea-900/10">
              <StarIcon className="h-3.5 w-3.5 text-sun-500" />
              {trip.rating.toFixed(1)} ({trip.reviews} reviews)
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {trip.title}
          </h1>
          <p className="mt-2 max-w-3xl text-base text-ink-600 sm:text-lg">
            {trip.tagline}
          </p>
        </div>

        {/* Main 2-column Layout */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Gallery & Trip Information */}
          <div className="space-y-8 lg:col-span-7 xl:col-span-8">
            <Gallery key={trip.id} images={trip.images} title={trip.title} />

            {/* Key Facts */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-sea-900/10 bg-white p-3.5 shadow-2xs sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sea-100/80 text-sea-700 sm:h-10 sm:w-10">
                  <ClockIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Start Time
                  </p>
                  <p className="text-sm font-bold leading-snug text-ink-900">
                    {trip.startTime}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-sea-900/10 bg-white p-3.5 shadow-2xs sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sun-100 text-coral-600 sm:h-10 sm:w-10">
                  <CalendarIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Duration
                  </p>
                  <p className="text-sm font-bold leading-snug text-ink-900">
                    {formatDuration(trip.duration)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-sea-900/10 bg-white p-3.5 shadow-2xs sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral-100/80 text-coral-600 sm:h-10 sm:w-10">
                  <MapPinIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Pick-Up
                  </p>
                  <p className="text-sm font-bold leading-snug text-ink-900">
                    {trip.pickup}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-sea-900/10 bg-white p-3.5 shadow-2xs sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sea-100/80 text-sea-700 sm:h-10 sm:w-10">
                  <UsersIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Group Size
                  </p>
                  <p className="text-sm font-bold leading-snug text-ink-900">
                    {trip.groupSize}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="rounded-3xl border border-sea-900/10 bg-white p-6 shadow-2xs sm:p-8">
              <h2 className="text-xl font-bold text-ink-900">About This Trip</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                {trip.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section className="rounded-3xl border border-sea-900/10 bg-white p-6 shadow-2xs sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink-900">
                <SparklesIcon className="h-5 w-5 text-sun-500" />
                Highlights
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {trip.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-sea-50/70 px-3.5 py-3 text-sm text-ink-900"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Itinerary */}
            {trip.itinerary.length > 0 && (
              <section className="rounded-3xl border border-sea-900/10 bg-white p-6 shadow-2xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xl font-bold text-ink-900">
                    <ClockIcon className="h-5 w-5 text-sea-600" />
                    Trip Schedule
                  </h2>
                  <span className="inline-flex items-center rounded-full bg-sea-600 px-3 py-1 text-xs font-bold leading-none text-white">
                    {trip.itinerary.length} stops · {formatDuration(trip.duration)}
                  </span>
                </div>

                <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {trip.itinerary.map((step, i) => {
                    const isLast = i === trip.itinerary.length - 1;
                    return (
                      <li
                        key={i}
                        className="flex items-start gap-3.5 rounded-2xl border border-sea-900/10 bg-sand-50/70 p-4 transition hover:border-sea-400/50 hover:shadow-xs"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                            isLast
                              ? "bg-coral-500 text-white"
                              : "bg-sea-100 text-sea-800"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold leading-none text-sea-800 border border-sea-900/10">
                            {step.time}
                          </span>
                          <p className="mt-1.5 text-sm font-bold text-ink-900">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink-600 sm:text-sm">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* Includes & Excludes */}
            <div className="grid gap-5 md:grid-cols-2">
              <section className="rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-6">
                <h2 className="text-lg font-bold text-emerald-950">What&apos;s Included</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-900">
                  {trip.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-3xl border border-coral-100 bg-coral-50/60 p-6">
                <h2 className="text-lg font-bold text-coral-700">What&apos;s Excluded</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-900">
                  {trip.excludes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* What to Bring */}
            <section className="rounded-3xl border border-sea-900/10 bg-white p-6 shadow-2xs sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink-900">
                <BackpackIcon className="h-5 w-5 text-sea-600" />
                What to Bring
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {trip.whatToBring.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-sea-900/15 bg-sand-100 px-3.5 py-1.5 text-xs font-semibold leading-none text-ink-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            {/* Guest Reviews */}
            {trip.guestReviews && trip.guestReviews.length > 0 && (
              <section
                id="reviews"
                className="scroll-mt-24 rounded-3xl border border-sea-900/10 bg-white p-6 shadow-2xs sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-extrabold leading-none tracking-tight text-ink-900">
                      {trip.rating.toFixed(1)}
                    </span>
                    <div>
                      <div className="flex items-center gap-0.5" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.round(trip.rating)
                                ? "text-sun-500"
                                : "text-ink-300/40"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-ink-500">
                        Based on {trip.reviews} reviews
                      </p>
                    </div>
                  </div>
                  <h2 className="text-sm font-bold tracking-widest text-sea-600 uppercase">
                    What Guests Say
                  </h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {trip.guestReviews.map((review, i) => (
                    <article
                      key={`${review.author}-${i}`}
                      className="flex h-full flex-col justify-between rounded-2xl bg-sand-50/90 p-5 transition hover:bg-sea-50/50"
                    >
                      <div>
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, starIndex) => (
                            <StarIcon
                              key={starIndex}
                              className={`h-3.5 w-3.5 ${
                                starIndex < review.rating
                                  ? "text-sun-500"
                                  : "text-ink-300/35"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-ink-700">
                          &ldquo;{review.comment}&rdquo;
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2.5 border-t border-sea-900/8 pt-3.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sea-600 text-xs font-bold text-white">
                          {review.author.charAt(0)}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className="truncate text-xs font-bold text-ink-900">
                            {review.author}
                          </p>
                          <p className="truncate text-[11px] text-ink-500">
                            {review.country} · {review.date}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Full-Width Compact Booking Form */}
            <section
              id="booking"
              className="scroll-mt-24 rounded-3xl border border-sea-500/25 bg-white p-5 shadow-[var(--shadow-card)] sm:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-sea-900/10 pb-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-sea-600 px-3 py-1 text-[11px] font-bold leading-none text-white uppercase">
                    Instant Booking
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">
                    Reserve {trip.title}
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-ink-500">From</p>
                  <p className="text-2xl font-extrabold leading-none text-coral-600">
                    {formatPrice(trip.price)}
                    <span className="text-xs font-medium text-ink-500">
                      {" "}/ {trip.price.unit}
                    </span>
                  </p>
                </div>
              </div>

              <BookingForm
                key={trip.id}
                trip={trip}
                idPrefix="page-book"
                compact
                layout="grid"
              />
            </section>
          </div>

          {/* Right: Compact Sticky Summary Card */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
            <div className="rounded-3xl border border-sea-500/20 bg-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-start justify-between gap-3 border-b border-sea-900/10 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                    Price per {trip.price.unit}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold leading-none text-coral-600">
                    {formatPrice(trip.price)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-sea-900/10 bg-sand-50 px-3 py-1.5 text-xs font-bold text-ink-900">
                  <StarIcon className="h-3.5 w-3.5 text-sun-500" />
                  {trip.rating.toFixed(1)}
                </span>
              </div>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-ink-600">
                    <ClockIcon className="h-4 w-4 text-sea-600" />
                    Start time
                  </dt>
                  <dd className="font-semibold text-ink-900">{trip.startTime}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-ink-600">
                    <CalendarIcon className="h-4 w-4 text-sea-600" />
                    Duration
                  </dt>
                  <dd className="font-semibold text-ink-900">{formatDuration(trip.duration)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-ink-600">
                    <UsersIcon className="h-4 w-4 text-sea-600" />
                    Group
                  </dt>
                  <dd className="text-right font-semibold text-ink-900">{trip.groupSize}</dd>
                </div>
              </dl>

              <a
                href="#booking"
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-md transition hover:bg-whatsapp-hover active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Book on WhatsApp</span>
              </a>

              <ul className="mt-4 space-y-2 border-t border-sea-900/10 pt-4 text-xs text-ink-600">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Instant confirmation via WhatsApp</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>No upfront payment required</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{trip.pickup}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Trips */}
        {relatedTrips.length > 0 && (
          <section className="mt-16 border-t border-sea-900/10 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-sea-600 uppercase">
                  Keep Exploring
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
                  More Hurghada Experiences
                </h2>
              </div>
              <Link
                href="/#trips"
                className="text-sm font-semibold text-sea-700 transition hover:text-sea-900"
              >
                View all trips →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTrips.map((item) => (
                <Link
                  key={item.id}
                  href={`/trips/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-sea-900/10 bg-white shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sea-950">
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute right-3 bottom-3 rounded-2xl bg-white/95 px-3 py-1.5 text-right shadow-md backdrop-blur-xs">
                      <span className="block text-[10px] font-medium text-ink-500 uppercase">
                        From
                      </span>
                      <span className="text-base font-extrabold leading-none text-coral-600">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-bold text-sea-600 uppercase">
                      {item.category}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-ink-900 transition group-hover:text-sea-700">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-600 line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-sea-900/10 bg-white/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(16_39_44/0.08)] backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[11px] font-medium text-ink-500">
            Price per {trip.price.unit}
          </p>
          <p className="text-xl font-extrabold leading-none text-ink-900">
            {formatPrice(trip.price)}
          </p>
        </div>
        <a
          href="#booking"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-md transition hover:bg-whatsapp-hover active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
