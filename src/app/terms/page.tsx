import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/primitives";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms for using the Quantum Systems website and making enquiries.",
  path: "/terms",
});

// Website-use terms only. Repair/sales terms (warranty, unclaimed devices, etc.) need the client's own wording.
export default function TermsPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Terms & Conditions", path: "/terms" }]} title="Terms & Conditions" intro="Last updated: December 2026" />
      <section className="section">
        <div className="container-x prose-qs max-w-3xl">
          <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
          <h2>Information on this website</h2>
          <p>We try to keep service and product information accurate and up to date, but availability, specifications and stock change. Product listings and service descriptions are not binding offers. Please confirm details with us before visiting or buying.</p>
          <h2>Prices and estimates</h2>
          <p>Repair costs depend on diagnosis. Any estimate is given after inspecting the device, and work starts only after you approve it. Where prices are shown for products, they may change without notice and are confirmed at the time of purchase.</p>
          <h2>Warranty and service terms</h2>
          <p>Any warranty or service terms for a specific repair or product are those communicated to you by {business.name} at the time of the repair or sale.</p>
          <h2>Enquiries</h2>
          <p>Submitting an enquiry doesn't create a contract. We'll contact you to confirm the next steps.</p>
          <h2>Third-party links</h2>
          <p>This website links to services such as Google Maps and WhatsApp. We are not responsible for their content or policies.</p>
          <h2>Trademarks</h2>
          <p>Brand names such as HP, Dell, Lenovo, Acer, ASUS, Apple, MacBook, Microsoft and Adobe belong to their owners and are used only to describe the products we sell or service. {business.name} is an independent business, not an authorised service provider for these brands unless stated.</p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India, and the courts of Chennai have jurisdiction.</p>
          <h2>Contact</h2>
          <p>Questions? Email <a href={`mailto:${business.email}`}>{business.email}</a> or call {business.phones.primary.display}.</p>
        </div>
      </section>
    </>
  );
}
