import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import { getArea, serviceAreas } from "@/data/areas";
import { business } from "@/data/business";
import { getBranch } from "@/data/locations";
import { services } from "@/data/services";
import { brands } from "@/data/brands";
import { areaServiceLd, faqLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { BranchCard, CtaBand } from "@/components/home/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/service-areas/${a.slug}` });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const branch = getBranch(a.branch)!;
  const msg = `Hello Quantum Systems, I'm in ${a.name} and would like to enquire about a laptop/computer repair.`;
  const top = services;
  const faqs = [
    ...a.faqs,
    { q: `Why do ${a.name} customers choose Quantum Systems?`, a: `Expert chip-level technicians and multi-brand laptop specialists with ${business.expertiseYears} years of computer repair experience (shop established ${business.foundedDisplay}). Every type of laptop repair and all desktop services, with the diagnosis and estimate before any work starts. Online enquiries are open 24/7 on WhatsApp.` },
    { q: `Where can I get a laptop battery replaced or a charging problem fixed near ${a.name}?`, a: `At our ${branch.shortName} branch, ${branch.street}. Send your laptop model on WhatsApp first and we'll check battery availability.` },
    { q: `Is there a laptop shop near ${a.name} that sells second-hand laptops?`, a: `Yes. Our ${branch.shortName} shop sells refurbished, pre-owned and new laptops. Stock changes often, so message us your budget and needs and we'll share what's available at ${branch.shortName}.` },
    { q: `Is there a Dell, HP or Lenovo laptop service center near ${a.name}?`, a: `Quantum Systems is an independent repair shop, not a brand-authorised center. We repair Dell, HP, Lenovo, Acer, ASUS and Apple laptops that are out of warranty. For warranty claims, contact the brand.` },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Locations", path: "/locations" }, { name: a.name, path: `/service-areas/${a.slug}` }]}
        eyebrow={`Service area · nearest branch: ${branch.shortName}`}
        title={a.title}
        intro={a.description}
      >
        <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp area ${a.slug}`} className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> WhatsApp us
        </ContactLink>
        <ContactLink kind="directions" href={branch.directionsUrl} label={`Directions area ${a.slug}`} className={cx(btn.base, btn.outline)}>
          Directions to {branch.shortName}
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-6 flex gap-3 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden />
              Quantum Systems doesn't have a shop in {a.name}. Customers from {a.name} are served at our <Link href={`/locations/${branch.slug}`} className="font-semibold underline underline-offset-2">laptop service center in {branch.shortName}</Link>, {branch.street}.
            </p>
            <div className="prose-qs">
              {a.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <h2>What {a.name} customers usually bring us</h2>
              <ul className="!list-none !pl-0 space-y-2.5">
                {a.commonNeeds.map((n) => <li key={n} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{n}</li>)}
              </ul>
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <BranchCard b={branch} showMap />
          </aside>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`Laptop & computer services for ${a.name} customers`} text={`All available at our ${branch.shortName} branch.`} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {top.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card card-hover flex h-full items-center justify-between gap-3 p-5 hover:border-brand-100">
                  <span><span className="block font-semibold">{s.name}</span><span className="text-sm text-muted">{s.summary}</span></span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-lg">Brands we repair</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {brands.map((br) => (
              <li key={br.slug}><Link href={`/brands/${br.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand-700">{br.slug === "macbook-repair" ? "MacBook repair" : `${br.name} laptop repair`}</Link></li>
            ))}
            <li><Link href="/refurbished-laptops" className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand-700">Second-hand &amp; refurbished laptops</Link></li>
          </ul>
          <h3 className="mt-12 text-lg">Other areas served from {branch.shortName}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {serviceAreas.filter((o) => o.branch === a.branch && o.slug !== a.slug).map((o) => (
              <li key={o.slug}><Link href={`/service-areas/${o.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand-700">Laptop service near {o.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={`${a.name}: questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand message={msg} />
      <JsonLd data={[areaServiceLd(a.name, a.slug, branch), faqLd(faqs)]} />
    </>
  );
}
