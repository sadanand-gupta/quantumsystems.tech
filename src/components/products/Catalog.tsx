"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { categoryLabels, type Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Filters = { category: string; brand: string; ram: string; processor: string; storage: string; maxPrice: string; condition: string };
const EMPTY: Filters = { category: "", brand: "", ram: "", processor: "", storage: "", maxPrice: "", condition: "" };

const uniq = <T,>(a: T[]) => [...new Set(a)].sort() as T[];
const cpuFamily = (p: string) => {
  const m = p.match(/(Core i\d|Core Ultra \d|Ryzen \d|Celeron|Pentium|Apple M\d|Athlon)/i);
  return m ? m[1] : "Other";
};

/** Client-side filtering over the typed product list (no database needed). */
export function Catalog({ products }: { products: Product[] }) {
  const [f, setF] = useState<Filters>(EMPTY);
  const set = (k: keyof Filters) => (e: React.ChangeEvent<HTMLSelectElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  const opts = useMemo(
    () => ({
      category: uniq(products.map((p) => p.category)),
      brand: uniq(products.map((p) => p.brand)),
      ram: uniq(products.map((p) => p.ramGb)).sort((a, b) => a - b),
      processor: uniq(products.map((p) => cpuFamily(p.processor))),
      storage: uniq(products.map((p) => p.storageType)),
      condition: uniq(products.map((p) => p.condition)),
      hasPrices: products.some((p) => p.price),
    }),
    [products],
  );

  const list = products.filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.brand || p.brand === f.brand) &&
      (!f.ram || p.ramGb === Number(f.ram)) &&
      (!f.processor || cpuFamily(p.processor) === f.processor) &&
      (!f.storage || p.storageType === f.storage) &&
      (!f.condition || p.condition === f.condition) &&
      (!f.maxPrice || (p.price !== undefined && p.price <= Number(f.maxPrice))),
  );

  const select = (id: keyof Filters, label: string, options: { v: string; l: string }[]) => (
    <label className="grid gap-1.5 text-sm font-semibold text-ink">
      {label}
      <select id={`f-${id}`} value={f[id]} onChange={set(id)} className="h-11 rounded-xl border border-line bg-white px-3 font-normal text-slate-ink focus:border-brand">
        <option value="">All</option>
        {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </label>
  );

  return (
    <div>
      <div className="card p-5">
        <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted"><SlidersHorizontal className="h-4 w-4" aria-hidden /> Filter laptops</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
          {select("category", "Category", opts.category.map((c) => ({ v: c, l: categoryLabels[c] })))}
          {select("brand", "Brand", opts.brand.map((b) => ({ v: b, l: b })))}
          {select("processor", "Processor", opts.processor.map((p) => ({ v: p, l: p })))}
          {select("ram", "RAM", opts.ram.map((r) => ({ v: String(r), l: `${r} GB` })))}
          {select("storage", "Storage", opts.storage.map((s) => ({ v: s, l: s })))}
          {select("condition", "Condition", opts.condition.map((c) => ({ v: c, l: c })))}
          {opts.hasPrices &&
            select("maxPrice", "Max price", [15000, 20000, 25000, 30000, 40000, 50000, 75000].map((n) => ({ v: String(n), l: `Up to ₹${n.toLocaleString("en-IN")}` })))}
        </div>
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">{list.length} laptop{list.length === 1 ? "" : "s"} found</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
      {list.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
          No laptops match these filters.{" "}
          <button type="button" onClick={() => setF(EMPTY)} className="font-semibold text-brand-700 underline">Clear filters</button>
        </div>
      )}
    </div>
  );
}
