import { Clock, Mail, Phone } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { PageHeader } from "@/components/ui/primitives";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { BranchesStrip } from "@/components/home/blocks";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromQuery } from "@/components/contact/EnquiryForm";

export const metadata = pageMetadata({
  title: "Contact Us: Book a Laptop Repair",
  description:
    `Call ${business.phones.primary.display}, WhatsApp or email Quantum Systems for laptop and computer repair, refurbished laptops and rentals. Ashok Nagar & Pattabiram.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact us"
        title="Book a service or ask a question"
        intro="WhatsApp is usually the quickest way to reach us. Send the device model and a photo of the problem. Or fill in the form and we'll get back to you."
      />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="space-y-4">
            <ContactLink kind="call" href={telLink()} label="Call (contact page)" className="card card-hover flex items-center gap-4 p-5 hover:border-brand-100">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Phone className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-sm text-muted">Call us</span><span className="text-lg font-bold">{business.phones.primary.display}</span></span>
            </ContactLink>
            <ContactLink kind="call" href={telLink(business.phones.secondary.tel)} label="Call secondary (contact page)" className="card card-hover flex items-center gap-4 p-5 hover:border-brand-100">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Phone className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-sm text-muted">Alternate number</span><span className="text-lg font-bold">{business.phones.secondary.display}</span></span>
            </ContactLink>
            <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (contact page)" className="card flex items-center gap-4 p-5 hover:border-whatsapp">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e8f8ee] text-whatsapp-700"><WhatsAppIcon className="h-5 w-5" /></span>
              <span><span className="block text-sm text-muted">WhatsApp</span><span className="text-lg font-bold">Chat with us</span></span>
            </ContactLink>
            <a href={`mailto:${business.email}`} className="card card-hover flex items-center gap-4 p-5 hover:border-brand-100">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Mail className="h-5 w-5" aria-hidden /></span>
              <span className="min-w-0"><span className="block text-sm text-muted">Email</span><span className="block break-all font-bold">{business.email}</span><span className="block break-all text-sm text-muted">also {business.emailAlt}</span></span>
            </a>
            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-700"><Clock className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-sm text-muted">Working hours</span>{publishedBranches.map((b) => <span key={b.slug} className="block"><span className="font-bold">{b.shortName}:</span> {b.hours}</span>)}<span className="block text-sm text-muted">WhatsApp &amp; online enquiries 24/7</span></span>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl">Send an enquiry</h2>
            <p className="mt-1 text-muted">We'll call you back on your mobile number.</p>
            <div className="mt-6"><Suspense fallback={<EnquiryForm />}><EnquiryFormFromQuery /></Suspense></div>
          </div>
        </div>
      </section>
      <section className="section bg-soft pt-16">
        <div className="container-x">
          <h2 className="text-2xl sm:text-3xl">Visit a branch</h2>
          <div className="mt-8"><BranchesStrip /></div>
        </div>
      </section>
    </>
  );
}
