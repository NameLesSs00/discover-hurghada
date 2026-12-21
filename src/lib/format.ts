import type { TripDuration, TripPrice } from "@/types/trip";

const CURRENCY_SYMBOL: Record<TripPrice["currency"], string> = { EUR: "€" };

export function formatPrice(price: TripPrice): string {
  return `${CURRENCY_SYMBOL[price.currency]}${price.amount}`;
}

export function formatDuration(duration: TripDuration): string {
  const { value, unit } = duration;
  const singular = unit === "hours" ? "hour" : "day";
  return `${value} ${value === 1 ? singular : unit}`;
}
