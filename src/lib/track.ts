"use client";

type GtagFn = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

/** Fire a GA4 conversion event if Analytics is configured. Safe no-op otherwise. */
export function track(event: "click_call" | "click_whatsapp" | "click_directions" | "generate_lead", params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  gtag?.("event", event, { ...params, page_path: window.location.pathname });
}
