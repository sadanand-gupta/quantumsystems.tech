import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/primitives";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Quantum Systems collects, uses and protects information submitted through this website.",
  path: "/privacy-policy",
});

// Draft for client approval: the agreement says the client approves the privacy notice before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} title="Privacy Policy" intro="Last updated: December 2026" />
      <section className="section">
        <div className="container-x prose-qs max-w-3xl">
          <p>This policy explains how {business.name} (&quot;we&quot;, &quot;us&quot;) handles information you share with us through this website.</p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Enquiry form:</strong> your name, mobile number, the service you need, your preferred branch, device details and problem description.</li>
            <li><strong>WhatsApp, phone and email:</strong> when you contact us through these channels, the providers (for example WhatsApp) process your messages under their own privacy policies.</li>
            <li><strong>Analytics:</strong> if enabled, Google Analytics collects anonymous usage data such as pages visited, device type and approximate location, using cookies.</li>
          </ul>
          <h2>How we use it</h2>
          <p>We use your details only to respond to your enquiry, arrange a service, and follow up about that service. We do not sell your information or use it for unrelated marketing.</p>
          <h2>Devices and data left with us for repair</h2>
          <p>We access data on your device only as far as needed to diagnose and repair it, or to perform a data recovery you asked for. We recommend backing up important data before handing over any device.</p>
          <h2>Sharing</h2>
          <p>Enquiry details may pass through service providers that deliver form submissions to us (such as an email-forwarding service). They process the data only to deliver it to us.</p>
          <h2>Retention</h2>
          <p>We keep enquiry details only as long as needed to handle the enquiry and any resulting service, and for our normal business records.</p>
          <h2>Your choices</h2>
          <p>You can ask us to correct or delete the details you submitted by emailing <a href={`mailto:${business.email}`}>{business.email}</a> or calling {business.phones.primary.display}.</p>
          <h2>Contact</h2>
          <p>{business.name}, No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083. Email: <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
