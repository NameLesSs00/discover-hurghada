import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Trips } from "@/components/sections/Trips";
import { WhyUs } from "@/components/sections/WhyUs";
import { ImageBanner } from "@/components/sections/ImageBanner";
import { CTA } from "@/components/sections/CTA";
import { siteConfig } from "@/lib/site";
import { trips } from "@/lib/trips";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        breadcrumb: { "@id": `${siteConfig.url}/#breadcrumb` },
        mainEntity: { "@id": `${siteConfig.url}/#trips` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/sections/hero.jpg`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Discover Hurghada",
            item: siteConfig.mainSite,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hurghada Trips & Excursions",
            item: siteConfig.url,
          },
        ],
      },
      {
        "@type": "TravelAgency",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.mainSite,
        },
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/brand/logo-full.png`,
        },
        image: `${siteConfig.url}/images/og-best-tours-red-sea.jpg`,
        description: siteConfig.description,
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        priceRange: "€25 - €320",
        currenciesAccepted: "EUR",
        areaServed: {
          "@type": "City",
          name: "Hurghada",
          containedInPlace: {
            "@type": "Country",
            name: "Egypt",
          },
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hurghada",
          addressRegion: "Red Sea Governorate",
          addressCountry: "EG",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 27.2579,
          longitude: 33.8116,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phoneDisplay,
          email: siteConfig.contact.email,
          contactType: "reservations",
          availableLanguage: ["English"],
        },
        sameAs: siteConfig.socials.map((s) => s.href),
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#trips`,
        name: "Hurghada Trips & Excursions",
        numberOfItems: trips.length,
        itemListElement: trips.map((trip, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristTrip",
            name: trip.title,
            description: trip.shortDescription,
            image: trip.images.map((img) => `${siteConfig.url}${img}`),
            touristType: trip.category,
            provider: { "@id": `${siteConfig.url}/#organization` },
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
              url: `${siteConfig.url}/trips/${trip.slug}`,
            },
            itinerary: {
              "@type": "ItemList",
              itemListElement: trip.itinerary.map((step, stepIndex) => ({
                "@type": "ListItem",
                position: stepIndex + 1,
                name: `${step.time} — ${step.title}`,
                description: step.description,
              })),
            },
          },
        })),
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
        <Hero />
        <Trips trips={trips} />
        <WhyUs />
        <ImageBanner />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
