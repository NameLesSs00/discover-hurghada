"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Trip } from "@/types/trip";
import { formatDuration, formatPrice } from "@/lib/format";
import { bookingWhatsappUrl } from "@/lib/whatsapp";
import { Modal } from "@/components/ui/Modal";
import { ClockIcon, UsersIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface BookingModalProps {
  trip: Trip | null;
  onClose: () => void;
}

export function BookingModal({ trip, onClose }: BookingModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [email, setEmail] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; email?: string }>({});

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setGuests(2);
    setEmail("");
    setPickupLocation("");
    setHotelName("");
    setRoomNumber("");
    setNotes("");
    setErrors({});
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trip) return;

    const nextErrors: { fullName?: string; phone?: string; email?: string } = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[+\d\s()-]{7,22}$/.test(trimmedPhone)) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please check the highlighted fields before continuing.");
      return;
    }

    const url = bookingWhatsappUrl(trip, {
      fullName: trimmedName,
      phone: trimmedPhone,
      guests,
      email: trimmedEmail || undefined,
      pickupLocation: pickupLocation.trim() || undefined,
      hotelName: hotelName.trim() || undefined,
      roomNumber: roomNumber.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your booking details!", {
      description: `${trip.title} for ${guests} ${guests === 1 ? "guest" : "guests"}.`,
    });
    resetForm();
    onClose();
  };

  const totalEstimate = trip ? `€${trip.price.amount * guests}` : "";

  return (
    <Modal open={Boolean(trip)} onClose={handleClose} title={trip ? `Book ${trip.title}` : "Book Trip"} size="md">
      {trip && (
        <div className="flex flex-col overflow-y-auto">
          <div className="border-b border-sea-900/10 bg-sand-100 px-6 py-5 pr-14">
            <span className="inline-block rounded-full bg-sea-500/15 px-2.5 py-0.5 text-xs font-semibold text-sea-700">
              WhatsApp Booking
            </span>
            <h2 className="mt-1.5 text-xl font-bold text-ink-900">{trip.title}</h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-ink-700">
              <span className="font-bold text-coral-600">
                {formatPrice(trip.price)}{" "}
                <span className="font-normal text-ink-500">/ {trip.price.unit}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-ink-500">
                <ClockIcon className="h-3.5 w-3.5 text-sea-600" />
                {trip.startTime} · {formatDuration(trip.duration)}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
            {/* Number of Guests Stepper */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-sea-900/10 bg-sea-50/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sea-600 shadow-xs">
                  <UsersIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Number of Guests</p>
                  <p className="text-xs text-ink-500">
                    Estimated total: <strong className="text-coral-600">{totalEstimate}</strong>
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sea-900/10 bg-white p-1 shadow-xs">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  disabled={guests <= 1}
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-sand-100 text-base font-bold text-ink-900 transition hover:bg-sea-100 hover:text-sea-800 disabled:opacity-40"
                >
                  −
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[2ch] text-center text-sm font-extrabold text-ink-900"
                >
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  disabled={guests >= 20}
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-sea-500 text-base font-bold text-white transition hover:bg-sea-600 disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="book-name" className="block text-sm font-medium text-ink-900">
                Full Name <span className="text-coral-500">*</span>
              </label>
              <input
                id="book-name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                }}
                placeholder="e.g. Sarah Johnson"
                className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-ink-900 transition outline-none ${
                  errors.fullName
                    ? "border-coral-500 bg-coral-50/40 focus:ring-2 focus:ring-coral-500/20"
                    : "border-ink-300/60 bg-white focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-coral-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="book-phone" className="block text-sm font-medium text-ink-900">
                Phone / WhatsApp Number <span className="text-coral-500">*</span>
              </label>
              <input
                id="book-phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
                placeholder="e.g. +44 7700 900123"
                className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-ink-900 transition outline-none ${
                  errors.phone
                    ? "border-coral-500 bg-coral-50/40 focus:ring-2 focus:ring-coral-500/20"
                    : "border-ink-300/60 bg-white focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-coral-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="book-email" className="block text-sm font-medium text-ink-900">
                Email <span className="text-xs font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="book-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="you@example.com"
                className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-ink-900 transition outline-none ${
                  errors.email
                    ? "border-coral-500 bg-coral-50/40 focus:ring-2 focus:ring-coral-500/20"
                    : "border-ink-300/60 bg-white focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-coral-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="book-pickup" className="block text-sm font-medium text-ink-900">
                Pick-Up Location{" "}
                <span className="text-xs font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="book-pickup"
                type="text"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder="e.g. Hurghada Marina, El Mamsha, Makadi Bay"
                className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="book-hotel" className="block text-sm font-medium text-ink-900">
                  Hotel Name{" "}
                  <span className="text-xs font-normal text-ink-500">(optional)</span>
                </label>
                <input
                  id="book-hotel"
                  type="text"
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  placeholder="e.g. Sunrise Holidays Resort"
                  className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                />
              </div>
              <div>
                <label htmlFor="book-room" className="block text-sm font-medium text-ink-900">
                  Room No.{" "}
                  <span className="text-xs font-normal text-ink-500">(optional)</span>
                </label>
                <input
                  id="book-room"
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="e.g. 214"
                  className="mt-1.5 h-11 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="book-notes" className="block text-sm font-medium text-ink-900">
                Extra Notes{" "}
                <span className="text-xs font-normal text-ink-500">(optional)</span>
              </label>
              <textarea
                id="book-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Preferred date, dietary requests, children ages, or questions..."
                className="mt-1.5 w-full rounded-xl border border-ink-300/60 bg-white px-3.5 py-2.5 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-md transition hover:bg-coral-600 active:scale-[0.99]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Send Booking on WhatsApp ({totalEstimate})</span>
            </button>
            <p className="text-center text-xs text-ink-500">
              No upfront payment required. Your message opens directly in WhatsApp.
            </p>
          </form>
        </div>
      )}
    </Modal>
  );
}
