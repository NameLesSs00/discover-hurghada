"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Trip } from "@/types/trip";
import { bookingWhatsappUrl } from "@/lib/whatsapp";
import { UsersIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { DatePicker } from "@/components/ui/DatePicker";

function getTomorrowIso(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface BookingFormProps {
  trip: Trip;
  idPrefix?: string;
  onSuccess?: () => void;
  compact?: boolean;
  layout?: "grid" | "stacked";
}

export function BookingForm({
  trip,
  idPrefix = "book",
  onSuccess,
  compact = true,
  layout = "grid",
}: BookingFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [tripDate, setTripDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [email, setEmail] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{
    fullName?: string;
    phone?: string;
    tripDate?: string;
    email?: string;
  }>({});

  const isTransfer = trip.price.unit === "transfer";
  const maxGuests = isTransfer ? 4 : 20;
  const totalEstimate = isTransfer
    ? `€${trip.price.amount}`
    : `€${trip.price.amount * guests}`;

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setTripDate("");
    setGuests(2);
    setEmail("");
    setPickupLocation("");
    setHotelName("");
    setRoomNumber("");
    setNotes("");
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: {
      fullName?: string;
      phone?: string;
      tripDate?: string;
      email?: string;
    } = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const earliestDate = getTomorrowIso();

    if (trimmedName.length < 2) {
      nextErrors.fullName = "Required (min 2 letters).";
    }
    if (!/^[+\d\s()-]{7,22}$/.test(trimmedPhone)) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (!tripDate) {
      nextErrors.tripDate = "Please choose a trip date.";
    } else if (tripDate < earliestDate) {
      nextErrors.tripDate = "Please choose a future date (tomorrow or later).";
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please check the highlighted fields before continuing.");
      return;
    }

    const url = bookingWhatsappUrl(trip, {
      fullName: trimmedName,
      phone: trimmedPhone,
      tripDate,
      guests,
      email: trimmedEmail || undefined,
      pickupLocation: pickupLocation.trim() || undefined,
      hotelName: hotelName.trim() || undefined,
      roomNumber: roomNumber.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your booking details!", {
      description: `${trip.title} on ${tripDate} for ${guests} ${guests === 1 ? "guest" : "guests"}.`,
    });
    resetForm();
    onSuccess?.();
  };

  const inputBase =
    "mt-1 h-9.5 w-full rounded-xl border border-ink-300/60 bg-white px-3 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20";
  const inputError =
    "mt-1 h-9.5 w-full rounded-xl border border-coral-500 bg-coral-50/40 px-3 text-sm text-ink-900 transition outline-none focus:ring-2 focus:ring-coral-500/20";

  const isStacked = layout === "stacked";
  const twoCol = isStacked
    ? "grid grid-cols-1 gap-2.5"
    : "grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:items-end";
  const hotelRow = isStacked
    ? "grid grid-cols-1 gap-2.5"
    : "grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:items-end";

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-3" : "space-y-4"}>
      {/* Guests stepper + Trip Date (matching symmetrical cards) */}
      <div className={twoCol}>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-sea-900/10 bg-sea-50/70 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sea-600 shadow-2xs">
              <UsersIcon className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-xs font-semibold text-ink-900">
                {isTransfer ? "Passengers" : "Guests"}
              </p>
              <p className="text-[11px] text-ink-500">
                {isTransfer ? "Flat rate: " : "Total: "}
                <strong className="text-coral-600">{totalEstimate}</strong>
              </p>
            </div>
          </div>
          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sea-900/10 bg-white p-0.5 shadow-xs">
            <button
              type="button"
              aria-label="Decrease guests"
              disabled={guests <= 1}
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-sand-100 text-sm font-bold text-ink-900 transition hover:bg-sea-100 hover:text-sea-800 disabled:opacity-40"
            >
              −
            </button>
            <span
              aria-live="polite"
              className="min-w-[2ch] text-center text-xs font-extrabold text-ink-900"
            >
              {guests}
            </span>
            <button
              type="button"
              aria-label="Increase guests"
              disabled={guests >= maxGuests}
              onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-sea-500 text-sm font-bold text-white transition hover:bg-sea-600 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        <DatePicker
          id={`${idPrefix}-date`}
          label="Trip Date"
          required
          value={tripDate}
          onChange={(nextDate) => {
            setTripDate(nextDate);
            if (errors.tripDate) setErrors((p) => ({ ...p, tripDate: undefined }));
          }}
          error={errors.tripDate}
        />
      </div>

      {/* Name + Phone */}
      <div className={twoCol}>
        <div>
          <label htmlFor={`${idPrefix}-name`} className="block text-xs font-semibold text-ink-900">
            Full Name <span className="text-coral-500">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
            }}
            placeholder="Sarah Johnson"
            className={errors.fullName ? inputError : inputBase}
          />
          {errors.fullName && (
            <p className="mt-0.5 text-[11px] font-medium text-coral-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-xs font-semibold text-ink-900">
            Phone / WhatsApp <span className="text-coral-500">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            placeholder="+44 7700 900123"
            className={errors.phone ? inputError : inputBase}
          />
          {errors.phone && (
            <p className="mt-0.5 text-[11px] font-medium text-coral-600">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Email + Pick-Up */}
      <div className={twoCol}>
        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-xs font-semibold text-ink-900">
            Email <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="you@example.com"
            className={errors.email ? inputError : inputBase}
          />
          {errors.email && (
            <p className="mt-0.5 text-[11px] font-medium text-coral-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-pickup`} className="block text-xs font-semibold text-ink-900">
            Pick-Up Location <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-pickup`}
            type="text"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder="Marina, El Mamsha..."
            className={inputBase}
          />
        </div>
      </div>

      {/* Hotel + Room */}
      <div className={hotelRow}>
        <div className={isStacked ? "" : "sm:col-span-2"}>
          <label htmlFor={`${idPrefix}-hotel`} className="block text-xs font-semibold text-ink-900">
            Hotel Name <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-hotel`}
            type="text"
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
            placeholder="Sunrise Holidays Resort"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-room`} className="block text-xs font-semibold text-ink-900">
            Room No. <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-room`}
            type="text"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            placeholder="214"
            className={inputBase}
          />
        </div>
      </div>

      {/* Extra Notes */}
      <div>
        <label htmlFor={`${idPrefix}-notes`} className="block text-xs font-semibold text-ink-900">
          Extra Notes <span className="font-normal text-ink-500">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Preferred date, kids ages, or special requests..."
          className="mt-1 w-full rounded-xl border border-ink-300/60 bg-white px-3 py-2 text-sm text-ink-900 transition outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-center text-xs font-semibold leading-tight text-white shadow-md transition hover:bg-whatsapp-hover active:scale-[0.99] sm:px-5 sm:text-sm"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-4.5 sm:w-4.5" />
        <span className="whitespace-nowrap">
          Book on WhatsApp ({totalEstimate})
        </span>
      </button>
      <p className="text-center text-[11px] text-ink-500">
        No upfront payment required. Opens directly in WhatsApp.
      </p>
    </form>
  );
}
