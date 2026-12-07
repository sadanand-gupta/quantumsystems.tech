import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { categoryLabels, formatPrice, getProduct, products } from "@/data/products";
import { pageMetadata, productLd } from "@/lib/seo";
import { productMessage, telLink, whatsappLink } from "@/lib/whatsapp";
import { JsonLd, PageHeader } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/home/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title} (${p.condition}) | ${p.ramGb}GB, ${p.storage}`,
    description: `${p.condition} ${p.title}: ${p.processor}, ${p.ramGb} GB RAM, ${p.storage}. Available at Quantum Systems, Chennai. Enquire on WhatsApp.`,
    path: `/refurbished-laptops/${p.slug}`,
    image: p.images[0],
  });
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const specs: [string, string | undefined][] = [
    ["Brand", p.brand],
    ["Model", p.model],
    ["Category", categoryLabels[p.category]],
    ["Condition", p.condition],
    ["Processor", p.processor],
    ["RAM", `${p.ramGb} GB`],
    ["Storage", p.storage],
    ["Display", p.displayInches ? `${p.displayInches} inch` : undefined],
    ["Warranty", p.warranty],
    ["Availability", p.availability === "sold_out" ? "Sold out" : p.availability === "limited" ? "Limited stock" : "In stock"],
  ];
  const msg = productMessage(`${p.title} (${p.processor}, ${p.ramGb}GB, ${p.storage})`);

  return (
    <>
      <PageHeader crumbs={[{ name: "Refurbished Laptops", path: "/refurbished-laptops" }, { name: p.title, path: `/refurbished-laptops/${p.slug}` }]} eyebrow={`${p.condition} · ${p.brand}`} title={p.title} />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="grid gap-4">
            {p.images.map((src, i) => (
              <div key={src} className="card relative aspect-[4/3] overflow-hidden bg-soft">
                <Image src={src} alt={`${p.title}, photo ${i + 1}`} fill priority={i === 0} sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-6" />
              </div>
            ))}
          </div>
          <div>
            <p className="text-3xl font-bold">{formatPrice(p.price)}</p>
            <p className="mt-4 leading-relaxed text-slate-ink/90">{p.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp product ${p.slug}`} className={cx(btn.base, btn.whatsapp)}>
                <WhatsAppIcon className="h-4.5 w-4.5" /> Enquire on WhatsApp
              </ContactLink>
              <ContactLink kind="call" href={telLink()} label={`Call product ${p.slug}`} className={cx(btn.base, btn.outline)}>
                <Phone className="h-4 w-4" aria-hidden /> Call
              </ContactLink>
            </div>
            <dl className="mt-8 divide-y divide-line rounded-2xl border border-line">
              {specs.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 px-5 py-3 text-sm">
                  <dt className="font-semibold text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <CtaBand title="Want to see this laptop?" text="Message us to check it's still available and which branch has it." message={msg} />
      <JsonLd data={productLd(p)} />
    </>
  );
}
