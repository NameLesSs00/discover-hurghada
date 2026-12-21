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
        "@type": "TravelAgency",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/logo-full.png`,
        image: `${siteConfig.url}/images/og-best-tours-red-sea.jpg`,
        description: siteConfig.description,
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hurghada",
          addressRegion: "Red Sea Governorate",
          addressCountry: "EG",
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
            image: `${siteConfig.url}${trip.images[0]}`,
            touristType: trip.category,
            offers: {
              "@type": "Offer",
              price: trip.price.amount,
              priceCurrency: trip.price.currency,
              availability: "https://schema.org/InStock",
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
        <CTA trips={trips} />
      </main>
      <Footer />
    </>
  );
}
