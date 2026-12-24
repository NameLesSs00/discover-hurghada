import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { trips } from "@/lib/trips";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: "2026-12-24",
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.url}/images/sections/hero.jpg`,
        `${siteConfig.url}/images/sections/banner.jpg`,
        `${siteConfig.url}/images/sections/cta.jpg`,
        `${siteConfig.url}/images/og-best-tours-red-sea.jpg`,
        ...trips.map((trip) => `${siteConfig.url}${trip.images[0]}`),
      ],
    },
    ...trips.map((trip) => ({
      url: `${siteConfig.url}/trips/${trip.slug}`,
      lastModified: "2026-12-24",
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: trip.images.map((img) => `${siteConfig.url}${img}`),
    })),
  ];
}
