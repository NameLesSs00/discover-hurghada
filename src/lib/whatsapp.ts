import { siteConfig } from "@/lib/site";
import { formatDuration, formatPrice } from "@/lib/format";
import type { Trip } from "@/types/trip";

export interface BookingDetails {
  fullName: string;
  phone: string;
  email?: string;
  pickupLocation?: string;
  hotelName?: string;
  roomNumber?: string;
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const generalWhatsappUrl = whatsappUrl(
  "Hello Discover Hurghada, I would like more information about your trips.",
);

export function buildBookingMessage(trip: Trip, details: BookingDetails): string {
  const lines = [
    "Hello Discover Hurghada! I would like to book a trip.",
    "",
    `*Trip:* ${trip.title}`,
    `*Price:* ${formatPrice(trip.price)} per ${trip.price.unit}`,
    `*Start time:* ${trip.startTime} (${formatDuration(trip.duration)})`,
    "",
    `*Full name:* ${details.fullName}`,
    `*Phone:* ${details.phone}`,
  ];
  if (details.email) lines.push(`*Email:* ${details.email}`);
  if (details.pickupLocation) lines.push(`*Pick-up location:* ${details.pickupLocation}`);
  if (details.hotelName) lines.push(`*Hotel name:* ${details.hotelName}`);
  if (details.roomNumber) lines.push(`*Room number:* ${details.roomNumber}`);
  lines.push("", "Please confirm availability. Thank you!");
  return lines.join("\n");
}

export function bookingWhatsappUrl(trip: Trip, details: BookingDetails): string {
  return whatsappUrl(buildBookingMessage(trip, details));
}
