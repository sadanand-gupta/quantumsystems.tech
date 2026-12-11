import Link from "next/link";
import { Check, Laptop } from "lucide-react";
import { business } from "@/data/business";
import { products, refurbishedTypes } from "@/data/products";
import { salesFaqs } from "@/data/content";
import { salesSlides } from "@/data/gallery";
import { serviceAreas } from "@/data/areas";
import { faqLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { ImageSlider } from "@/components/ui/ImageSlider";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { BranchesStrip, CtaBand } from "@/components/home/blocks";
import { Catalog } from "@/components/products/Catalog";

export const metadata = pageMetadata({
  title: "Second-Hand & Refurbished Laptops, Chennai",
  description:
    "Second-hand, refurbished and new laptops in Chennai: HP, Dell, Lenovo, Acer, ASUS and Apple. Business, student and gaming laptops at Pattabiram & Ashok Nagar.",
  path: "/refurbished-laptops",
  image: "/images/services/refurbished-laptops.webp",
});

const STOCK_MSG = "Hello Quantum Systems, I would like to know which refurbished laptops are currently available. My budget is ___ and I need it for ___.";

export default function RefurbishedPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Refurbished Laptops", path: "/refurbished-laptops" }]}
        eyebrow="Sales: new & refurbished"
        title="Second-hand, refurbished & new laptops in Chennai"
        intro={`Carefully refurbished, cleaned and tested laptops, plus brand-new laptops and desktops from ${business.brandsSold.join(", ")}. Available at our Ashok Nagar and Pattabiram shops.`}
      >
        <ContactLink kind="whatsapp" href={whatsappLink(STOCK_MSG)} label="WhatsApp (refurbished header)" className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> Ask for current stock
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x">
          {products.length > 0 ? (
            <Catalog products={products} />
          ) : (
            <div className="grid items-center gap-10 rounded-3xl border border-line bg-soft p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)]">
                <ImageSlider slides={salesSlides} label="Laptops for sale" sizes="(min-width:1024px) 45vw, 100vw" aspect="aspect-[16/9]" />
              </div>
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><Laptop className="h-6 w-6" aria-hidden /></span>
                <h2 className="mt-5 text-2xl sm:text-3xl">Our online catalogue is being updated</h2>
                <p className="lead mt-3">
                  Refurbished stock moves quickly, so we share what's available directly. Send us your budget and what you'll use the laptop for (studies, office work, design, gaming), and we'll reply with current options, photos and specifications.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ContactLink kind="whatsapp" href={whatsappLink(STOCK_MSG)} label="WhatsApp (catalogue empty)" className={cx(btn.base, btn.whatsapp)}>
                    <WhatsAppIcon className="h-4.5 w-4.5" /> Check availability on WhatsApp
                  </ContactLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Choose by need" title="Types of laptops we sell" />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {refurbishedTypes.map((t) => (
              <li key={t.name} className="card card-hover reveal p-6">
                <h3 className="text-lg">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="card p-7">
              <h2 className="text-xl">Before you buy, ask us about</h2>
              <ul className="mt-4 space-y-2.5 text-slate-ink/90">
                {["Processor generation, RAM and storage type (SSD is faster)", "Battery health and charger included", "Screen and keyboard condition", "Windows / Office installation", "Warranty or after-sales support terms for that specific laptop"].map((i) => (
                  <li key={i} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{i}</li>
                ))}
              </ul>
            </div>
            <div className="card p-7">
              <h2 className="text-xl">Brands</h2>
              <p className="mt-2 text-muted">We sell and service laptops from:</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {business.brandsSold.map((b) => <li key={b} className="rounded-full border border-line bg-white px-4 py-2 font-semibold">{b}</li>)}
              </ul>
              <p className="mt-5 text-sm text-muted">We also sell computer accessories. Ask what's in stock at your nearest branch.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Where to buy" title="Buy a second-hand or new laptop at our Chennai shops" text="Visit a branch to see a laptop before you buy. Both branches sell refurbished, pre-owned and new laptops, and can upgrade the SSD or RAM." />
          <div className="mt-8"><BranchesStrip /></div>
          <p className="mt-6 text-muted">
            Looking for a used laptop near{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>{i > 0 && ", "}<Link href={`/service-areas/${a.slug}`} className="font-semibold text-brand-700 hover:underline">{a.name}</Link></span>
            ))}
            ? Each area page names the nearest branch. Need one only for a few days? See <Link href="/rentals" className="font-semibold text-brand-700 hover:underline">laptop rental</Link>.
          </p>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Buying a second-hand laptop: common questions" />
          <FaqList faqs={salesFaqs} />
        </div>
        <JsonLd data={faqLd(salesFaqs)} />
      </section>

      <CtaBand title="Looking for a laptop on a budget?" text="Tell us what you need it for and your budget. We'll suggest refurbished or new options that fit." message={STOCK_MSG} />
    </>
  );
}
