import tripsData from "@/data/trips.json";
import type { Trip, TripCategory } from "@/types/trip";

export const trips = tripsData as unknown as Trip[];

export const tripCategories: TripCategory[] = ["Islands", "Sea", "Desert", "History"];
