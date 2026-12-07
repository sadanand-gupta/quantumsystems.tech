import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Cpu, Layers, MapPin, Navigation, Phone, Quote, Receipt, ShieldCheck, Store, Wrench } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches } from "@/data/locations";
import { serviceCategories } from "@/data/services";
import { generalFaqs, processSteps, strengths, testimonials } from "@/data/content";
import { refurbishedTypes, products } from "@/data/products";
import { serviceAreas } from "@/data/areas";
import { pageMetadata, faqLd } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { FaqList, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { BranchCard, CtaBand, ImageCard } from "@/components/home/blocks";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = pageMetadata({
  title: "Laptop Service Centre Pattabiram & Ashok Nagar | Quantum Systems",
  description:
    "Laptop and computer repair, chip-level motherboard service, refurbished laptops and IT support in Chennai. Visit Quantum Systems in Ashok Nagar or Pattabiram, or call / WhatsApp us.",
  path: "/",
  absoluteTitle: true,
});

const strengthIcons = [Cpu, Receipt, Layers, Wrench, Store, ShieldCheck];

export default function HomePage() {
  const featured = products.filter((p) => p.availability !== "sold_out").slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50 via-white to-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> Ashok Nagar · Pattabiram · Chennai
            </p>
            <h1 className="mt-5 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              Laptop &amp; computer service centre in <span className="text-brand-700">Chennai</span>
            </h1>
            <p className="lead mt-5 max-w-xl">
              Reliable laptop repairs, computer servicing, hardware upgrades, refurbished laptops and IT support from Quantum Systems, with chip-level motherboard expertise for HP, Dell, Lenovo, Acer, ASUS and Apple.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={cx(btn.base, btn.primary, "px-6")}>Book a Service <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/refurbished-laptops" className={cx(btn.base, btn.outline, "px-6")}>Explore Refurbished Laptops</Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
              <ContactLink kind="call" href={telLink()} label="Call (hero)" className="inline-flex items-center gap-2 text-ink hover:text-brand-700">
                <Phone className="h-4 w-4 text-brand-700" aria-hidden /> {business.phones.primary.display}
              </ContactLink>
              <ContactLink kind="whatsapp" href={whatsappLink("Hello Quantum Systems, I would like to enquire about laptop repair services.")} label="WhatsApp (hero)" className="inline-flex items-center gap-2 text-ink hover:text-whatsapp-700">
                <WhatsAppIcon className="h-4.5 w-4.5 text-whatsapp-700" /> WhatsApp
              </ContactLink>
              <Link href="/locations" className="inline-flex items-center gap-2 text-ink hover:text-brand-700">
                <Navigation className="h-4 w-4 text-brand-700" aria-hidden /> Get directions
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)]">
              <Image
                src="/images/business/laptops-hero.webp"
                alt="Laptops serviced and sold at Quantum Systems"
                width={1600}
                height={800}
                priority
                fetchPriority="high"
                sizes="(min-width:1024px) 46vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white/95 text-center shadow-[var(--shadow-card)] backdrop-blur sm:left-8 sm:right-8">
              {["Sales", "Service", "Rentals"].map((t) => (
                <div key={t} className="px-2 py-3">
                  <p className="text-sm font-bold text-ink">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="What we offer" className="border-b border-line bg-white">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-4 py-8 text-sm font-semibold text-slate-ink sm:grid-cols-3 lg:grid-cols-6">
          {["Hardware diagnostics", "Laptop & desktop repair", "Chip-level service", "Refurbished laptops", "Software & IT support", "2 branches in Chennai"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf-50 text-leaf-700"><Check className="h-3.5 w-3.5" aria-hidden /></span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="What we do" title="Repairs, sales and support for every computer you own" text="From a cracked screen to a dead motherboard, slow software or a laptop for your next semester." />
            <Link href="/services" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">All services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((c) => <ImageCard key={c.href} {...c} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section bg-soft">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Why Quantum Systems" title="Honest diagnosis. Repairs done properly." text="We find the actual fault, explain it in plain language and agree the estimate with you before we touch the device." />
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
              <Image src="/images/services/chip-level-repair.webp" alt="Chip-level motherboard repair" width={626} height={417} sizes="(min-width:1024px) 40vw, 100vw" className="h-auto w-full" />
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {strengths.map((s, i) => {
              const Icon = strengthIcons[i % strengthIcons.length];
              return (
                <li key={s.title} className="card p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon className="h-5 w-5" aria-hidden /></span>
                  <h3 className="mt-4 text-lg">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* REFURBISHED */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Refurbished & new laptops" title="Cleaned, tested laptops ready for work and study" text={`Refurbished and pre-owned laptops from ${business.brandsSold.join(", ")}, plus new laptops and desktops.`} />
            <Link href="/refurbished-laptops" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">Browse the catalogue <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          {featured.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => <ProductCard key={p.slug} p={p} />)}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
              <div className="card overflow-hidden">
                <Image src="/images/services/refurbished-laptops.webp" alt="Refurbished laptops at Quantum Systems" width={900} height={501} sizes="(min-width:1024px) 50vw, 100vw" className="h-auto w-full" />
              </div>
              <div className="card flex flex-col p-7">
                <h3 className="text-xl">Stock changes every week</h3>
                <p className="mt-2 text-muted">Tell us your budget and what you'll use the laptop for. We'll share what's currently available, with photos and specifications.</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {refurbishedTypes.map((t) => (
                    <li key={t.name} className="flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4 text-leaf-700" aria-hidden />{t.name}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <ContactLink kind="whatsapp" href={whatsappLink("Hello Quantum Systems, I would like to know which refurbished laptops are currently available.")} label="WhatsApp (refurbished home)" className={cx(btn.base, btn.whatsapp)}>
                    <WhatsAppIcon className="h-4.5 w-4.5" /> Ask for current stock
                  </ContactLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-ink text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">How a repair works</p>
            <h2 className="mt-2 text-3xl text-white sm:text-[2.1rem]">Six clear steps, no surprises</h2>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <li key={s.title} className="bg-ink p-6">
                <span className="text-sm font-bold text-leaf">Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg text-white">{s.title}</h3>
                <p className="mt-1.5 text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS (from client's own website) */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="What customers say" title="Feedback from our customers" center />
            <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="card p-7">
                  <Quote className="h-7 w-7 text-brand" aria-hidden />
                  <blockquote className="mt-4 text-lg leading-relaxed text-ink">{t.text}</blockquote>
                  <figcaption className="mt-5 text-sm font-semibold text-muted">— {t.name}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a href={business.reviewsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">Read our reviews on Google →</a>
            </p>
          </div>
        </section>
      )}

      {/* LOCATIONS */}
      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Visit us" title="Two shops in Chennai" text="Walk in during working hours, or call or WhatsApp first so we're ready for your device." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publishedBranches.map((b) => <BranchCard key={b.slug} b={b} />)}
          </div>
        </div>
      </section>

      {/* LOCAL COVERAGE */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Areas we serve"
            title="Laptop service for Pattabiram and nearby areas"
            text="Our Pattabiram branch on CTH Road is the nearest Quantum Systems shop for customers in Hindu College, Nemilichery, Thiruninravur and Avadi. These are service areas, not separate branches. For central Chennai, visit our Ashok Nagar head office."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {publishedBranches.map((b) => (
              <li key={b.slug}>
                <Link href={`/locations/${b.slug}`} className="card flex items-center justify-between gap-3 border-brand-100 p-4 font-semibold hover:border-brand">
                  <span><span className="block text-xs font-semibold uppercase tracking-wider text-leaf-700">Branch</span>{b.shortName}</span>
                  <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="card flex items-center justify-between gap-3 p-4 font-semibold hover:border-brand">
                  <span><span className="block text-xs font-semibold uppercase tracking-wider text-muted">Service area</span>{a.name}</span>
                  <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Questions customers ask us" text="Can't find your answer? Call or WhatsApp. We're happy to help." />
          <FaqList faqs={generalFaqs.slice(2, 10)} />
        </div>
        <JsonLd data={faqLd(generalFaqs.slice(2, 10))} />
      </section>

      <CtaBand />
    </>
  );
}
