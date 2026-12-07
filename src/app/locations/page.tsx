import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { branchLd, pageMetadata } from "@/lib/seo";
import { JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { BranchCard, CtaBand } from "@/components/home/blocks";

export const metadata = pageMetadata({
  title: "Branches: Ashok Nagar & Pattabiram",
  description:
    "Visit Quantum Systems for laptop and computer repair at our Ashok Nagar head office (53rd Street, 7th Avenue) or our Pattabiram branch (478, CTH Road), Chennai. Addresses, hours and directions.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Locations", path: "/locations" }]}
        eyebrow="Our locations"
        title="Quantum Systems branches in Chennai"
        intro="Two shops, the same service: our head office in Ashok Nagar and our branch on CTH Road, Pattabiram."
      />
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {publishedBranches.map((b) => <BranchCard key={b.slug} b={b} showMap />)}
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading
            eyebrow="Nearby areas"
            title="Areas served from our Pattabiram branch"
            text="We don't have shops in these localities. They're nearby areas whose customers usually visit our Pattabiram branch."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="card flex items-center justify-between p-5 font-semibold hover:border-brand">
                  {a.name} <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={publishedBranches.map(branchLd)} />
    </>
  );
}
