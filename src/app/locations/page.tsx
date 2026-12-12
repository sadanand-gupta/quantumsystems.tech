import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { branchLd, pageMetadata } from "@/lib/seo";
import { JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { BranchCard, CtaBand } from "@/components/home/blocks";

export const metadata = pageMetadata({
  title: "Laptop Shops in Pattabiram & Ashok Nagar",
  description:
    "Laptop and computer repair at our two Chennai branches: Ashok Nagar head office (53rd Street, 7th Avenue) and Pattabiram (478, CTH Road). Hours and directions.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Locations", path: "/locations" }]}
        eyebrow="Our locations"
        title="Our laptop shops & service centers in Pattabiram & Ashok Nagar"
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
            title="Neighbourhoods served by each branch"
            text="These neighbourhoods are close to one of our two shops. Each page tells you which branch is nearest."
          />
          {publishedBranches.map((b) => (
            <div key={b.slug} className="mt-10">
              <h3 className="text-lg">Near our {b.shortName} {b.role === "Head office" ? "head office" : "branch"}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {serviceAreas.filter((a) => a.branch === b.slug).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/service-areas/${a.slug}`} className="card card-hover flex items-center justify-between p-5 font-semibold">
                      Laptop service near {a.name} <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
      <JsonLd data={publishedBranches.map(branchLd)} />
    </>
  );
}
