export type TripCategory = "Islands" | "Sea" | "Desert" | "History";

export interface TripPrice {
  amount: number;
  currency: "EUR";
  unit: "person";
}

export interface TripDuration {
  value: number;
  unit: "hours" | "days";
}

export interface ItineraryStep {
  time: string;
  title: string;
  description: string;
}

export interface Trip {
  id: string;
  slug: string;
  title: string;
  category: TripCategory;
  tagline: string;
  shortDescription: string;
  description: string[];
  price: TripPrice;
  startTime: string;
  duration: TripDuration;
  pickup: string;
  groupSize: string;
  rating: number;
  reviews: number;
  images: string[];
  highlights: string[];
  itinerary: ItineraryStep[];
  includes: string[];
  excludes: string[];
  whatToBring: string[];
  featured: boolean;
  badge: string | null;
}
