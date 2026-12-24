import tripsData from "@/data/trips.json";
import type { Trip, TripCategory } from "@/types/trip";

export const trips = tripsData as unknown as Trip[];

export const tripCategories: TripCategory[] = ["History", "Desert", "Spa", "Transfer"];

export function getTripBySlug(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

export function getRelatedTrips(currentTrip: Trip, limit = 3): Trip[] {
  const sameCategory = trips.filter(
    (trip) => trip.slug !== currentTrip.slug && trip.category === currentTrip.category,
  );
  const others = trips.filter(
    (trip) => trip.slug !== currentTrip.slug && trip.category !== currentTrip.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
