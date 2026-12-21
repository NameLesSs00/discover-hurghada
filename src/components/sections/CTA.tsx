import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function CTA() {
  return (
    <section id="contact" aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-sea-900 px-6 py-14 text-center shadow-xl sm:px-14 sm:py-20">
          <Image
            src="/images/sections/cta.jpg"
            alt="Golden sunset over the Red Sea in Hurghada"
            fill
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="-z-20 object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sea-950/90 via-sea-800/80 to-sea-600/75" />

          <div className="mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-sun-300 uppercase">
              Instant Local Booking
            </span>
            <h2
              id="cta-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Ready for Your Red Sea Adventure?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sand-100/90 sm:text-base">
              Not sure which island or safari fits your holiday best? Chat with our
              Hurghada team on WhatsApp for quick recommendations, family rates, and
              instant pick-up confirmation.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-coral-600 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book on WhatsApp</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 active:scale-[0.98]"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
