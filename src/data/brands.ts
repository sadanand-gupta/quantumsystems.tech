/**
 * Brand repair pages for searches like "Dell laptop service center Pattabiram" or "HP laptop repair Avadi".
 * Quantum Systems is INDEPENDENT. Every page says so and points warranty repairs to the brand.
 * Brands are the ones the old site lists as sold and serviced. Model-line names are public facts.
 */
export type Brand = {
  slug: string;
  name: string;
  /** The company behind the brand, when it differs from `name` (warranty and trademark wording). */
  maker?: string;
  lines: string[];
  common: string[];
  note: string;
};

export const brands: Brand[] = [
  {
    slug: "dell-laptop-repair",
    name: "Dell",
    lines: ["Inspiron", "Vostro", "Latitude", "XPS", "G-series"],
    common: ["Not charging or battery not detected", "Hinge and palm-rest cracks", "Display lines or no display", "Keyboard failures", "Slow performance (SSD upgrade)"],
    note: "Dell Inspiron and Vostro laptops are very common in homes and small offices, and Latitude in businesses. We service all of them.",
  },
  {
    slug: "hp-laptop-repair",
    name: "HP",
    lines: ["Pavilion", "HP 14/15 series", "Victus", "OMEN", "EliteBook", "ProBook"],
    common: ["Hinge breaking the casing", "Overheating and fan noise", "Charging-port and adapter faults", "Screen replacement", "Windows and boot problems"],
    note: "Hinge damage on many consumer HP models can crack the casing if left alone. Bring it in early.",
  },
  {
    slug: "lenovo-laptop-repair",
    name: "Lenovo",
    lines: ["IdeaPad", "ThinkPad", "ThinkBook", "Legion", "Yoga"],
    common: ["Keyboard replacement", "Battery and charging problems", "Display and hinge faults", "Motherboard / no-power faults", "SSD and RAM upgrades"],
    note: "ThinkPads are popular as refurbished business laptops. Ask us about availability as well as repairs.",
  },
  {
    slug: "acer-laptop-repair",
    name: "Acer",
    lines: ["Aspire", "Nitro", "Swift", "Extensa", "TravelMate"],
    common: ["No power / no display", "Overheating on gaming models", "Screen and hinge repair", "Keyboard replacement", "Windows reinstallation"],
    note: "Acer Aspire and Extensa are common budget laptops, and Nitro gaming laptops often come in for overheating.",
  },
  {
    slug: "asus-laptop-repair",
    name: "ASUS",
    lines: ["VivoBook", "ZenBook", "TUF Gaming", "ROG", "ExpertBook"],
    common: ["Motherboard / dead-laptop faults", "Overheating on TUF and ROG models", "Screen replacement", "Battery and charging faults", "Keyboard replacement"],
    note: "Dead ASUS laptops can often be revived with chip-level motherboard repair instead of a full board replacement.",
  },
  {
    slug: "macbook-repair",
    name: "Apple MacBook",
    maker: "Apple",
    lines: ["MacBook Air", "MacBook Pro", "iMac"],
    common: ["Battery and charging problems", "Display problems", "Keyboard and trackpad faults", "Logic-board diagnosis", "macOS installation and data issues"],
    note: "Independent MacBook service. We are not an Apple Authorised Service Provider. For AppleCare or warranty repairs, contact Apple.",
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
