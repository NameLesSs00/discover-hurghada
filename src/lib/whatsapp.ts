import { siteConfig } from "@/lib/site";
import { formatDuration, formatPrice } from "@/lib/format";
import type { Trip } from "@/types/trip";

export interface BookingDetails {
  fullName: string;
  phone: string;
  tripDate?: string;
  guests?: number;
  email?: string;
  pickupLocation?: string;
  hotelName?: string;
  roomNumber?: string;
  notes?: string;
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const generalWhatsappUrl = whatsappUrl(
  "Hello Discover Hurghada, I would like more information about your trips.",
);

export function buildBookingMessage(trip: Trip, details: BookingDetails): string {
  const guestCount = Math.max(1, details.guests ?? 1);
  const symbol = trip.price.currency === "EUR" ? "€" : trip.price.currency;
  const totalAmount =
    trip.price.unit === "transfer" ? trip.price.amount : trip.price.amount * guestCount;
  const total = `${symbol}${totalAmount}`;

  const lines = [
    "Hello Discover Hurghada! I would like to book a trip.",
    "",
    `*Trip:* ${trip.title}`,
    ...(details.tripDate ? [`*Preferred date:* ${details.tripDate}`] : []),
    `*Price:* ${formatPrice(trip.price)} per ${trip.price.unit}`,
    `*Guests:* ${guestCount}`,
    `*Estimated total:* ${total}`,
    `*Start time:* ${trip.startTime} (${formatDuration(trip.duration)})`,
    "",
    `*Full name:* ${details.fullName}`,
    `*Phone:* ${details.phone}`,
  ];
  if (details.email) lines.push(`*Email:* ${details.email}`);
  if (details.pickupLocation) lines.push(`*Pick-up location:* ${details.pickupLocation}`);
  if (details.hotelName) lines.push(`*Hotel name:* ${details.hotelName}`);
  if (details.roomNumber) lines.push(`*Room number:* ${details.roomNumber}`);
  if (details.notes) lines.push(`*Extra notes:* ${details.notes}`);
  lines.push("", "Please confirm availability. Thank you!");
  return lines.join("\n");
}

export function bookingWhatsappUrl(trip: Trip, details: BookingDetails): string {
  return whatsappUrl(buildBookingMessage(trip, details));
}

export function buildInquiryMessage(
  tripLabel: string,
  details: BookingDetails,
): string {
  const guestCount = Math.max(1, details.guests ?? 1);
  const lines = [
    "Hello Discover Hurghada! I have a trip inquiry.",
    "",
    `*Trip interest:* ${tripLabel}`,
    `*Guests:* ${guestCount}`,
    `*Full name:* ${details.fullName}`,
    `*Phone:* ${details.phone}`,
  ];
  if (details.email) lines.push(`*Email:* ${details.email}`);
  if (details.pickupLocation) lines.push(`*Pick-up location:* ${details.pickupLocation}`);
  if (details.hotelName) lines.push(`*Hotel name:* ${details.hotelName}`);
  if (details.notes) lines.push(`*Extra notes:* ${details.notes}`);
  lines.push("", "Please get back to me with details and availability. Thank you!");
  return lines.join("\n");
}

export function inquiryWhatsappUrl(
  tripLabel: string,
  details: BookingDetails,
): string {
  return whatsappUrl(buildInquiryMessage(tripLabel, details));
}
