/**
 * Refurbished / pre-owned / new laptop catalogue.
 *
 * EMPTY ON PURPOSE: no verified stock, specs or prices have been supplied yet.
 * The catalogue page shows an "ask for current stock" state until products are added.
 * Add ONLY real, in-stock items approved by the client. Put photos in
 * /public/images/products/<slug>-1.webp etc. Pages, filters, sitemap entries and
 * Product JSON-LD are generated from this list automatically.
 *
 * Example (copy, fill in, uncomment):
 *
 * {
 *   slug: "dell-latitude-5490-i5-8gb-256gb",
 *   title: "Dell Latitude 5490",
 *   brand: "Dell",
 *   model: "Latitude 5490",
 *   category: "business",
 *   condition: "Refurbished",
 *   processor: "Intel Core i5 (8th Gen)",
 *   ramGb: 8,
 *   storage: "256 GB SSD",
 *   storageType: "SSD",
 *   displayInches: 14,
 *   price: 0,              // rupees; leave undefined to show "Ask for price"
 *   warranty: undefined,   // e.g. "3 months shop warranty". Only if confirmed in writing
 *   availability: "in_stock",
 *   images: ["/images/products/dell-latitude-5490-1.webp"],
 *   description: "…",
 * },
 */

export type ProductCategory = "business" | "student" | "gaming" | "ultrabook" | "2-in-1" | "budget" | "desktop" | "accessory";
export type Availability = "in_stock" | "limited" | "sold_out";

export type Product = {
  slug: string;
  title: string;
  brand: string;
  model: string;
  category: ProductCategory;
  condition: "Refurbished" | "Pre-owned" | "New";
  processor: string;
  ramGb: number;
  storage: string;
  storageType: "SSD" | "HDD" | "SSD + HDD";
  displayInches?: number;
  price?: number;
  warranty?: string;
  availability: Availability;
  images: string[];
  description: string;
};

export const products: Product[] = [];

export const categoryLabels: Record<ProductCategory, string> = {
  business: "Business laptops",
  student: "Student laptops",
  gaming: "Gaming laptops",
  ultrabook: "Ultrabooks",
  "2-in-1": "2-in-1 laptops",
  budget: "Budget laptops",
  desktop: "Desktops",
  accessory: "Accessories",
};

/** Refurbished laptop types listed on the old sales page. */
export const refurbishedTypes = [
  { name: "Budget Laptops", text: "Dependable everyday laptops for browsing, online classes and office documents." },
  { name: "Business Laptops", text: "Sturdy business-class models suited to office work and long working days." },
  { name: "Ultrabooks", text: "Thin, light laptops for people who carry their laptop everywhere." },
  { name: "Gaming Laptops", text: "Laptops with dedicated graphics for gaming and heavier creative work." },
  { name: "2-in-1 Laptops", text: "Touch-screen convertibles that work as a laptop or a tablet." },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const formatPrice = (n?: number) => (n ? `₹${n.toLocaleString("en-IN")}` : "Ask for price");
