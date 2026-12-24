import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { MailIcon, MapPinIcon, PhoneIcon, SocialSvg, WhatsAppIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-sea-900/10 bg-sea-950 text-sand-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="rounded-2xl bg-white p-2 shadow-sm">
                <Image
                  src="/brand/logo-full.png"
                  alt={siteConfig.name}
                  width={84}
                  height={92}
                  className="h-20 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-sand-200/80">
              Handpicked Hurghada experiences across ancient Egypt, desert safaris,
              Cleopatra Spa wellness, and private airport transfers — with instant
              local support on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-sand-200/85">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex w-fit items-center gap-2 transition hover:text-sun-400"
              >
                <PhoneIcon className="h-4 w-4 text-sea-300" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex w-fit items-center gap-2 transition hover:text-sun-400"
              >
                <MailIcon className="h-4 w-4 text-sea-300" />
                {siteConfig.contact.email}
              </a>
              <p className="inline-flex items-center gap-2 text-sand-200/75">
                <MapPinIcon className="h-4 w-4 text-sea-300" />
                {siteConfig.contact.address}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="text-sand-200/80 transition hover:text-sun-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sand-200/80 transition hover:text-sun-400"
                >
                  Hurghada Travel Guide
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
              Follow Us
            </h2>
            <p className="mt-4 text-sm text-sand-200/75">
              Daily Red Sea moments, island clips, and local travel tips.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${siteConfig.name} on ${social.name}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sand-100 transition hover:border-sun-400 hover:bg-sun-400 hover:text-ink-900"
                >
                  <SocialSvg name={social.icon} className="h-5 w-5" />
                </a>
              ))}
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Discover Hurghada on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white shadow-sm transition hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand-200/65 sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>
            Powered by{" "}
            <a
              href="https://tech-gear.net/en"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sand-100 underline decoration-white/30 underline-offset-4 transition hover:text-sun-300 hover:decoration-sun-300"
            >
              Tech Gear Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
