"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, nav } from "@/data/business";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { btn, cx } from "@/components/ui/styles";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  // Shadow once the page scrolls. Height never changes, so there is no layout shift.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // The mobile menu panel is rendered outside <header>: the header's backdrop-blur makes it the
  // containing block for position:fixed children, which squashed the panel to the header's height.
  return (
    <>
    {/* Solid white: a see-through header turned grey over dark sections (footer, process band)
        and showed the logo's white box. No backdrop-blur: cheaper to repaint while scrolling. */}
    <header
      className={cx(
        "sticky top-0 z-40 border-b bg-white transition-[box-shadow,border-color] duration-300",
        scrolled ? "border-line shadow-[0_6px_24px_-12px_rgb(11_18_32/0.25)]" : "border-line/70",
      )}
    >
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-[-1px] h-0.5 bg-gradient-to-r from-brand via-brand-600 to-leaf" />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label={`${business.name} home`}>
          <Image src="/images/brand/quantum-systems-logo.webp" alt={`${business.name} logo`} width={600} height={180} priority sizes="160px" className="h-11 w-auto lg:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={cx(
                    "rounded-full px-3.5 py-2 text-[0.9rem] font-semibold transition-colors",
                    isActive(n.href) ? "bg-brand-50 text-brand-800" : "text-slate-ink/80 hover:bg-soft hover:text-ink",
                  )}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (header)" className={cx(btn.base, btn.outline, "px-4 py-2.5")}>
            <WhatsAppIcon className="h-4.5 w-4.5 text-whatsapp-700" /> WhatsApp
          </ContactLink>
          <ContactLink kind="call" href={telLink()} label="Call (header)" className={cx(btn.base, btn.primary, "px-4 py-2.5")}>
            <Phone className="h-4 w-4" aria-hidden /> Call Now
          </ContactLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ContactLink kind="call" href={telLink()} label="Call (mobile header)" className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white">
            <Phone className="h-4.5 w-4.5" aria-hidden />
            <span className="sr-only">Call Quantum Systems</span>
          </ContactLink>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

    </header>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-x py-6">
            <ul className="divide-y divide-line">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={cx("block py-4 text-lg font-semibold", isActive(n.href) ? "text-brand-700" : "text-ink")}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <ContactLink kind="call" href={telLink()} label="Call (mobile menu)" className={cx(btn.base, btn.primary)}>
                <Phone className="h-4 w-4" aria-hidden /> Call {business.phones.primary.display}
              </ContactLink>
              <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (mobile menu)" className={cx(btn.base, btn.whatsapp)}>
                <WhatsAppIcon className="h-4.5 w-4.5" /> WhatsApp us
              </ContactLink>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
