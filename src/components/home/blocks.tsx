import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import type { Branch } from "@/data/locations";
import { fullAddress, publishedBranches } from "@/data/locations";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { btn, cx } from "@/components/ui/styles";
import { telLink, whatsappLink } from "@/lib/whatsapp";

export function ImageCard({ title, text, href, image, cta = "Learn more" }: { title: string; text: string; href: string; image: string; cta?: string }) {
  return (
    <Link href={href} className="group card card-hover reveal flex flex-col overflow-hidden">
      <div className="shine relative aspect-[16/10] overflow-hidden bg-soft">
        <Image src={image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg">{title}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{text}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function BranchCard({ b, showMap = false }: { b: Branch; showMap?: boolean }) {
  return (
    <article className="card card-hover reveal flex flex-col overflow-hidden">
      {showMap && (
        <iframe
          title={`Map of ${b.name}`}
          src={b.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-56 w-full border-0 bg-soft"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow w-fit text-[0.68rem]">{b.role}</p>
        <h3 className="mt-1 text-xl">
          <Link href={`/locations/${b.slug}`} className="hover:text-brand-700">Quantum Systems, {b.shortName}</Link>
        </h3>
        <ul className="mt-4 space-y-2.5 text-[0.95rem] text-slate-ink/90">
          <li className="flex gap-3"><MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-700" aria-hidden /><address className="not-italic">{fullAddress(b)}</address></li>
          <li className="flex gap-3"><Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-700" aria-hidden />{b.phone.display}</li>
          <li className="flex gap-3"><Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-700" aria-hidden />{b.hours}</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-2 pt-1">
          <ContactLink kind="directions" href={b.directionsUrl} label={`Directions ${b.shortName}`} className={cx(btn.base, btn.primary, "px-4 py-2.5 text-sm")}>
            <Navigation className="h-4 w-4" aria-hidden /> Get directions
          </ContactLink>
          <ContactLink kind="call" href={telLink(b.phone.tel)} label={`Call ${b.shortName}`} className={cx(btn.base, btn.outline, "px-4 py-2.5 text-sm")}>
            <Phone className="h-4 w-4" aria-hidden /> Call
          </ContactLink>
          <Link href={`/locations/${b.slug}`} className={cx(btn.base, "px-3 py-2.5 text-sm text-brand-700 hover:underline")}>Branch details</Link>
          {b.gbpUrl && (
            <ContactLink kind="directions" href={b.gbpUrl} label={`Google profile ${b.shortName}`} className={cx(btn.base, "px-3 py-2.5 text-sm text-brand-700 hover:underline")}>
              View on Google Maps
            </ContactLink>
          )}
        </div>
      </div>
    </article>
  );
}

export function CtaBand({
  title = "Having trouble with your laptop? Quantum Systems is here to help.",
  text = "Tell us the model and the problem. We'll diagnose it and explain your options before any work starts.",
  message,
}: { title?: string; text?: string; message?: string }) {
  return (
    <section className="section pt-0">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-white sm:px-14 sm:py-16">
          <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0" />
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-leaf/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl text-white sm:text-[2.5rem] sm:leading-[1.1]">{title}</h2>
            <p className="mt-3 text-white/75">{text}</p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <ContactLink kind="call" href={telLink()} label="Call (CTA band)" className={cx(btn.base, "bg-white text-ink hover:bg-brand-50")}>
              <Phone className="h-4 w-4" aria-hidden /> Call Now
            </ContactLink>
            <ContactLink kind="whatsapp" href={whatsappLink(message)} label="WhatsApp (CTA band)" className={cx(btn.base, btn.whatsapp)}>
              <WhatsAppIcon className="h-4.5 w-4.5" /> WhatsApp Us
            </ContactLink>
            <Link href="/locations" className={cx(btn.base, btn.ghostLight)}>
              <MapPin className="h-4 w-4" aria-hidden /> Find our branches
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BranchesStrip() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {publishedBranches.map((b) => <BranchCard key={b.slug} b={b} />)}
    </div>
  );
}
