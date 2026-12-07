import Image from "next/image";
import { Check } from "lucide-react";
import { rentals } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/home/blocks";

export const metadata = pageMetadata({
  title: "Laptop & Projector Rental in Chennai",
  description:
    "Rent laptops, desktops, MacBooks and iMacs, network switches, servers and HD projectors in Chennai for offices, training, events and classrooms. Enquire with Quantum Systems.",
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
        intro="Short-term equipment for offices, training sessions, events, exams and classrooms. Tell us what you need, how many, and for how long."
      >
        <ContactLink kind="whatsapp" href={whatsappLink(msgFor("rentals"))} label="WhatsApp (rentals header)" className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> Get a rental quote
        </ContactLink>
      </PageHeader>
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rentals.map((r) => (
            <article key={r.name} className="card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] bg-soft">
                <Image src={r.image} alt={r.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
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
      <CtaBand title="Need equipment for an event or office?" text="Share the quantity and dates and we'll get back to you with availability." message={msgFor("rentals")} />
    </>
  );
}
