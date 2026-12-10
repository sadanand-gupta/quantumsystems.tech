"use client";

import { usePathname } from "next/navigation";
import { MapPin } from "lucide-react";
import { ContactLink } from "@/components/ui/ContactLink";

type Props = {
  /** Branch slug → Google Maps directions URL. */
  branchDirections: Record<string, string>;
  /** Service-area slug → nearest branch slug. */
  areaBranch: Record<string, string>;
  className: string;
};

/**
 * Directions button in the mobile bar. On a branch page it opens Maps for that branch, and on a
 * service-area page for the area's nearest branch; elsewhere it lists the branches to choose from.
 */
export function DirectionsLink({ branchDirections, areaBranch, className }: Props) {
  const pathname = usePathname();
  const [, section, slug] = pathname.split("/");
  const branchSlug = section === "locations" ? slug : section === "service-areas" ? areaBranch[slug] : undefined;
  const url = branchSlug ? branchDirections[branchSlug] : undefined;

  if (url) {
    return (
      <ContactLink kind="directions" href={url} label="Directions (mobile bar)" className={className}>
        <MapPin className="h-5 w-5" aria-hidden /> Directions
      </ContactLink>
    );
  }
  return (
    <a href="/locations" className={className}>
      <MapPin className="h-5 w-5" aria-hidden /> Directions
    </a>
  );
}
