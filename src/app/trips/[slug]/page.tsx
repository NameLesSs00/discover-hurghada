import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TripDetailsView } from "@/components/trips/TripDetailsView";
import { siteConfig } from "@/lib/site";
import { getRelatedTrips, getTripBySlug, trips } from "@/lib/trips";

interface TripPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: TripPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    return { title: "Trip Not Found" };
  }

  const pageUrl = `${siteConfig.url}/trips/${trip.slug}`;

  return {
    title: trip.title,
    description: trip.shortDescription,
    alternates: {
      canonical: `/trips/${trip.slug}`,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: `${trip.title} | ${siteConfig.name}`,
      description: trip.shortDescription,
      images: [
        {
          url: trip.images[0],
          alt: trip.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${trip.title} | ${siteConfig.name}`,
      description: trip.shortDescription,
      images: [trip.images[0]],
    },
  };
}

export default async function TripPage({ params }: TripPageProps) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    notFound();
  }

  const relatedTrips = getRelatedTrips(trip, 3);
  const pageUrl = `${siteConfig.url}/trips/${trip.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Trips",
            item: `${siteConfig.url}/#trips`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: trip.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "TouristTrip",
        name: trip.title,
        description: trip.description.join(" "),
        image: trip.images.map((img) => `${siteConfig.url}${img}`),
        touristType: trip.category,
        url: pageUrl,
        provider: {
          "@type": "TravelAgency",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: trip.rating,
          reviewCount: trip.reviews,
          bestRating: 5,
          worstRating: 1,
        },
        offers: {
          "@type": "Offer",
          price: trip.price.amount,
          priceCurrency: trip.price.currency,
          availability: "https://schema.org/InStock",
          url: pageUrl,
        },
        itinerary: {
          "@type": "ItemList",
          itemListElement: trip.itinerary.map((step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${step.time} — ${step.title}`,
            description: step.description,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <TripDetailsView trip={trip} relatedTrips={relatedTrips} />
      </main>
      <Footer />
    </>
  );
}
