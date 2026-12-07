import Image from "next/image";
import Link from "next/link";
import { Laptop } from "lucide-react";
import { formatPrice, type Product } from "@/data/products";

const availabilityLabel = { in_stock: "In stock", limited: "Limited stock", sold_out: "Sold out" } as const;

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/refurbished-laptops/${p.slug}`} className="group card flex flex-col overflow-hidden hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-soft">
        {p.images[0] ? (
          <Image src={p.images[0]} alt={`${p.title}, ${p.condition.toLowerCase()} laptop`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain p-4" />
        ) : (
          <Laptop className="absolute inset-0 m-auto h-14 w-14 text-line" aria-hidden />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">{p.condition}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{p.brand}</p>
        <h3 className="mt-1 text-lg group-hover:text-brand-700">{p.title}</h3>
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-slate-ink/90">
          <dt className="sr-only">Processor</dt><dd className="col-span-2">{p.processor}</dd>
          <dt className="sr-only">RAM</dt><dd>{p.ramGb} GB RAM</dd>
          <dt className="sr-only">Storage</dt><dd>{p.storage}</dd>
          {p.displayInches && (<><dt className="sr-only">Display</dt><dd>{p.displayInches}″ display</dd></>)}
          {p.warranty && (<><dt className="sr-only">Warranty</dt><dd>{p.warranty}</dd></>)}
        </dl>
        <div className="mt-auto flex items-end justify-between pt-5">
          <p className="text-lg font-bold text-ink">{formatPrice(p.price)}</p>
          <p className={p.availability === "sold_out" ? "text-sm font-semibold text-muted" : "text-sm font-semibold text-leaf-700"}>{availabilityLabel[p.availability]}</p>
        </div>
      </div>
    </Link>
  );
}
