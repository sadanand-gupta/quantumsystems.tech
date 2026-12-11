import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { rentalFaqs, rentals } from "@/data/content";
import { rentalSlides } from "@/data/gallery";
import { serviceAreas } from "@/data/areas";
import { faqLd, offeringLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ImageSlider } from "@/components/ui/ImageSlider";
import { BranchesStrip, CtaBand } from "@/components/home/blocks";

const DESCRIPTION =
  "Laptop rental in Chennai: laptops, desktops, MacBooks, servers and HD projectors on rent for offices, training and events. WhatsApp Quantum Systems for a quote.";

export const metadata = pageMetadata({
  title: "Laptop & Projector Rental in Chennai",
  description: DESCRIPTION,
  path: "/rentals",
  image: "/images/services/laptop-rental.webp",
});

const msgFor = (item: string) =>
  `Hello Quantum Systems, I would like to enquire about ${item.toLowerCase()}. Quantity: ___, from ___ to ___, location: ___.`;

export default function RentalsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Rentals", path: "/rentals" }]}
        eyebrow="Rentals"
        title="Laptop and IT equipment rental in Chennai"
        intro="Laptops, desktops, Macs, servers and projectors on rent for offices, training sessions, events, exams and classrooms, from our Pattabiram and Ashok Nagar branches. Tell us what you need, how many, and for how long."
      >
        <ContactLink kind="whatsapp" href={whatsappLink(msgFor("rentals"))} label="WhatsApp (rentals header)" className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> Get a rental quote
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="ring-gradient overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-[var(--shadow-lift)]">
            <ImageSlider slides={rentalSlides} label="Equipment available on rent" sizes="(min-width:1024px) 55vw, 100vw" className="rounded-[1.4rem]" />
          </div>
          <div>
            <SectionHeading eyebrow="Rent instead of buying" title="Laptops on rent for short-term needs" text="Renting makes sense for a training batch, an event, an exam centre, a project team or while your own laptop is being repaired." />
            <ul className="mt-6 grid gap-2.5">
              {rentals.map((r) => (
                <li key={r.name} className="flex gap-2.5 font-semibold text-slate-ink"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{r.name}</li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              Prefer to own one? See our <Link href="/refurbished-laptops" className="font-semibold text-brand-700 hover:underline">second-hand and refurbished laptops</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rentals.map((r) => (
            <article key={r.name} className="group card card-hover reveal flex flex-col overflow-hidden">
              <div className="shine relative aspect-[16/10] overflow-hidden bg-soft">
                <Image src={r.image} alt={r.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl">{r.name}</h2>
                <p className="mt-2 flex-1 text-muted">{r.text}</p>
                <ContactLink kind="whatsapp" href={whatsappLink(msgFor(r.name))} label={`WhatsApp rental ${r.name}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-whatsapp-700 hover:underline">
                  <WhatsAppIcon className="h-4.5 w-4.5" /> Enquire
                </ContactLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Rental enquiry" title="Help us quote quickly" text="Include these details in your message:" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Equipment type and quantity", "Rental start and end dates", "Minimum specification needed (if any)", "Delivery location in Chennai", "Software you need pre-installed", "Your name and contact number"].map((i) => (
              <li key={i} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Where to enquire" title="Laptop rental from our two Chennai branches" />
          <div className="mt-8"><BranchesStrip /></div>
          <p className="mt-6 text-muted">
            Renting a laptop or projector near{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>{i > 0 && ", "}<Link href={`/service-areas/${a.slug}`} className="font-semibold text-brand-700 hover:underline">{a.name}</Link></span>
            ))}
            ? Each area page tells you which branch is closest.
          </p>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Laptop and projector rental: common questions" text="Can't find your answer? Call or WhatsApp us with your requirement." />
          <FaqList faqs={rentalFaqs} />
        </div>
      </section>

      <CtaBand title="Need equipment for an event or office?" text="Share the quantity and dates and we'll get back to you with availability." message={msgFor("rentals")} />
      <JsonLd
        data={[
          offeringLd({ name: "Laptop and IT equipment rental", serviceType: "Computer equipment rental", description: DESCRIPTION, path: "/rentals", items: rentals.map((r) => r.name) }),
          faqLd(rentalFaqs),
        ]}
      />
    </>
  );
}
