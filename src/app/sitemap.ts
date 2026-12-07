import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { products } from "@/data/products";
import { brands } from "@/data/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const e = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path), lastModified: now, changeFrequency, priority,
  });
  return [
    e("/", 1, "weekly"),
    e("/services", 0.9),
    ...services.map((s) => e(`/services/${s.slug}`, 0.8)),
    ...brands.map((b) => e(`/brands/${b.slug}`, 0.7)),
    e("/refurbished-laptops", 0.9, "weekly"),
    ...products.filter((p) => p.availability !== "sold_out").map((p) => e(`/refurbished-laptops/${p.slug}`, 0.6, "weekly")),
    e("/locations", 0.9),
    ...publishedBranches.map((b) => e(`/locations/${b.slug}`, 0.9)),
    ...serviceAreas.map((a) => e(`/service-areas/${a.slug}`, 0.7)),
    e("/rentals", 0.6),
    e("/about", 0.6),
    e("/contact", 0.8),
    e("/privacy-policy", 0.2, "yearly"),
    e("/terms", 0.2, "yearly"),
  ];
}
