export const siteConfig = {
  name: "Discover Hurghada",
  tagline: "Explore. Relax. Enjoy.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trips.discover-hurghada.com",
  mainSite: "https://discover-hurghada.com",
  title: "Hurghada Trips & Red Sea Excursions | Discover Hurghada",
  description:
    "Book the best Hurghada trips: island boat tours, Orange Bay snorkeling, dolphin trips, desert safaris and day trips to Luxor & Cairo. Free hotel pick-up and instant WhatsApp booking.",
  keywords: [
    "Hurghada trips",
    "Hurghada excursions",
    "Red Sea tours",
    "Orange Bay Hurghada",
    "Giftun Island trip",
    "Paradise Island Hurghada",
    "Mahmya Island",
    "Hurghada desert safari",
    "Luxor day trip from Hurghada",
    "Cairo trip from Hurghada",
    "Hurghada snorkeling",
    "Discover Hurghada",
  ],
  contact: {
    phoneDisplay: "+20 102 499 9332",
    phoneHref: "tel:+201024999332",
    whatsappNumber: "201024999332",
    email: "info@discover-hurghada.com",
    address: "Hurghada, Red Sea Governorate, Egypt",
  },
  socials: [
    { name: "Facebook", href: "https://web.facebook.com/profile.php?id=61560717026879", icon: "facebook" },
    { name: "Instagram", href: "https://www.instagram.com/discover_hurghada_/", icon: "instagram" },
    { name: "TikTok", href: "https://www.tiktok.com/@dh.tours", icon: "tiktok" },
    { name: "YouTube", href: "https://www.youtube.com/@DiscoverHurghada", icon: "youtube" },
  ],
  nav: [
    { label: "Trips", href: "#trips" },
    { label: "Why Us", href: "#why-us" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SocialIcon = (typeof siteConfig.socials)[number]["icon"];
