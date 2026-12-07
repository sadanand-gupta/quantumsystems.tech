import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches, fullAddress } from "@/data/locations";
import { services } from "@/data/services";
import { serviceAreas } from "@/data/areas";
import { brands } from "@/data/brands";
import { ContactLink } from "@/components/ui/ContactLink";
import { telLink } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src="/images/brand/quantum-systems-logo.webp" alt={`${business.name} logo`} width={600} height={180} className="h-10 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Laptop and computer repair, chip-level motherboard service, new and refurbished laptops, software and IT rentals in Chennai, at our Ashok Nagar and Pattabiram shops.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <span>
                <ContactLink kind="call" href={telLink()} label="Call (footer)" className="hover:text-white">{business.phones.primary.display}</ContactLink>
                <br />
                <ContactLink kind="call" href={telLink(business.phones.secondary.tel)} label="Call secondary (footer)" className="hover:text-white">{business.phones.secondary.display}</ContactLink>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <a href={`mailto:${business.email}`} className="break-all hover:text-white">{business.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <span>{business.hours.summary}</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.navLabel}</Link></li>
            ))}
            <li><Link href="/refurbished-laptops" className="hover:text-white">Refurbished Laptops</Link></li>
            <li><Link href="/rentals" className="hover:text-white">Rentals</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white">All Services</Link></li>
            <li><Link href="/locations" className="hover:text-white">Our Locations</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">Areas we serve</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceAreas.map((a) => (
              <li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="hover:text-white">{a.name}</Link></li>
            ))}
          </ul>
          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">Brands we repair</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {brands.map((b) => (
              <li key={b.slug}><Link href={`/brands/${b.slug}`} className="hover:text-white">{b.name} repair</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Our branches</h2>
          <ul className="mt-4 space-y-6 text-sm">
            {publishedBranches.map((b) => (
              <li key={b.slug} className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                <div>
                  <Link href={`/locations/${b.slug}`} className="font-semibold text-white hover:text-brand">{b.shortName} <span className="font-normal text-white/60">· {b.role}</span></Link>
                  <address className="mt-1 not-italic leading-relaxed">{fullAddress(b)}</address>
                  <ContactLink kind="directions" href={b.directionsUrl} label={`Directions ${b.shortName} (footer)`} className="mt-1 inline-block text-brand hover:text-white">
                    Get directions →
                  </ContactLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {business.name}, Chennai. All rights reserved.</p>
          <p>
            Website by{" "}
            <a href={business.developer.url} target="_blank" rel="noopener" className="hover:text-white">{business.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
