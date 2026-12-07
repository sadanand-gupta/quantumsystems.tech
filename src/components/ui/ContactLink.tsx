"use client";

import { track } from "@/lib/track";

type Kind = "call" | "whatsapp" | "directions";
const EVENT = { call: "click_call", whatsapp: "click_whatsapp", directions: "click_directions" } as const;

/**
 * Anchor for call / WhatsApp / directions that records a conversion event.
 * Kept tiny so pages stay server-rendered.
 */
export function ContactLink({
  kind,
  href,
  label,
  className,
  children,
}: {
  kind: Kind;
  href: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = kind !== "call";
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      onClick={() => track(EVENT[kind], { location: label })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
