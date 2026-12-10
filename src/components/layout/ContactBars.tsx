import { Phone } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { DirectionsLink } from "@/components/layout/DirectionsLink";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { telLink, whatsappLink } from "@/lib/whatsapp";

/** Fixed bottom bar on phones: Call | WhatsApp | Directions. Body has matching bottom padding. */
export function MobileContactBar() {
  // Only the slugs and URLs go to the browser, not the area page content.
  const branchDirections = Object.fromEntries(publishedBranches.map((b) => [b.slug, b.directionsUrl]));
  const areaBranch = Object.fromEntries(serviceAreas.map((a) => [a.slug, a.branch]));
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-3 text-[0.8rem] font-semibold">
        <ContactLink kind="call" href={telLink()} label="Call (mobile bar)" className="flex flex-col items-center gap-1 py-2.5 text-brand-700">
          <Phone className="h-5 w-5" aria-hidden /> Call
        </ContactLink>
        <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (mobile bar)" className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-whatsapp-700">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </ContactLink>
        <DirectionsLink branchDirections={branchDirections} areaBranch={areaBranch} className="flex flex-col items-center gap-1 py-2.5 text-ink" />
      </div>
    </div>
  );
}

/** Floating Call + WhatsApp buttons for tablets/desktops (phones use the bottom bar). */
export function WhatsAppFloat() {
  const fab = "group relative grid h-14 w-14 place-items-center rounded-full text-white shadow-lg shadow-black/15 transition-transform hover:scale-105";
  const tip = "pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100";
  return (
    <div className="fixed bottom-6 right-6 z-30 hidden flex-col gap-3 md:flex">
      <ContactLink kind="call" href={telLink()} label="Call (floating)" className={`${fab} bg-brand-700`}>
        <Phone className="h-6 w-6" aria-hidden />
        <span className={tip} aria-hidden>Call {business.phones.primary.display}</span>
        <span className="sr-only">Call Quantum Systems on {business.phones.primary.display}</span>
      </ContactLink>
      <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (floating)" className={`${fab} bg-whatsapp`}>
        <WhatsAppIcon className="h-7 w-7" />
        <span className={tip} aria-hidden>Chat on WhatsApp</span>
        <span className="sr-only">Chat with Quantum Systems on WhatsApp</span>
      </ContactLink>
    </div>
  );
}
