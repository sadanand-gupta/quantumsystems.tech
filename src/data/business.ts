/**
 * Single source of truth for Quantum Systems business details.
 * Sources: quantumsystems.tech (fetched 7-Dec-2026) and the Speedolive x Quantum Systems
 * service agreement (5-Dec-2026). Anything marked `verify` must be confirmed by the client
 * before launch: see /docs/UNVERIFIED.md.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://quantumsystems.store").replace(/\/$/, "");

export const business = {
  name: "Quantum Systems",
  legalType: "Proprietorship",
  tagline: "Laptop & computer sales, service and IT support in Chennai",
  description:
    "Quantum Systems is a Chennai laptop and computer service business with shops in Ashok Nagar and Pattabiram. We repair laptops, desktops, MacBooks and printers (including chip-level motherboard work), sell new and refurbished laptops, install software and rent out laptops, desktops and IT equipment.",
  email: "contact@quantumsystems.store",
  /** Older address, still monitored. */
  emailAlt: "quantumsystemsch@gmail.com",
  phones: {
    primary: { display: "+91 98405 15740", tel: "+919840515740" },
    secondary: { display: "+91 98405 15741", tel: "+919840515741" },
  },
  /** WhatsApp number without "+" (wa.me format). Old site uses this number for WhatsApp. */
  whatsapp: "919840515740",
  /** Old site footer: "Monday – Saturday: 10:30 AM to 8:00 PM, Sunday – Closed". verify per branch. */
  hours: {
    summary: "Mon–Sat 10:30 AM – 8:00 PM · Sunday closed",
    schema: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:30", closes: "20:00" }],
  },
  oldWebsite: "https://www.quantumsystems.tech/",
  /** Ashok Nagar Google Business Profile (shows its reviews). Was a plain Google search link. */
  reviewsUrl: "https://maps.google.com/?cid=8062607197606008123",
  brandsSold: ["HP", "Dell", "Lenovo", "Acer", "ASUS", "Apple"],
  /** Confirmed by the client 8-Dec-2026. */
  founded: "2023-01-26",
  foundedDisplay: "January 2023",
  expertiseYears: 7,
  /**
   * Marketing claim requested by the client (8-Dec-2026). Change or remove it here in one place.
   * ASCI expects "No.1 / best" claims to be substantiated; keep it out of structured data.
   */
  claim: "No.1",
  developer: { name: "Speedolive", url: "https://speedolive.in" },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/refurbished-laptops", label: "Refurbished Laptops" },
  { href: "/rentals", label: "Rentals" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
] as const;
