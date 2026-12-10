import { business } from "./business";

export type Branch = {
  slug: string;
  name: string;
  shortName: string;
  role: string;
  published: boolean;
  street: string;
  locality: string;
  city: string;
  region: string;
  postalCode: string;
  country: "IN";
  geo?: { lat: number; lng: number };
  phone: { display: string; tel: string };
  hours: string;
  mapEmbed: string;
  /** Google Business Profile URL (maps.google.com/?cid=…). Add Pattabiram's once known. */
  gbpUrl?: string;
  directionsUrl: string;
  intro: string;
  nearby: string[];
  directionsNote: string;
  faqs: { q: string; a: string }[];
};

const q = (s: string) => encodeURIComponent(s);

/**
 * Verified physical branches. The owner mentions four locations; only these two have
 * confirmed addresses. Add the other two here with `published: false` until verified.
 */
export const branches: Branch[] = [
  {
    slug: "ashok-nagar",
    name: "Quantum Systems, Ashok Nagar (Head Office)",
    shortName: "Ashok Nagar",
    role: "Head office",
    published: true,
    // Agreement: "No. 83/2, 53rd Street, 1st Floor, 7th Avenue". Old sales page says 83/1: verify.
    street: "No. 83/2, 1st Floor, 53rd Street, 7th Avenue",
    locality: "Ashok Nagar",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600083",
    country: "IN",
    // From the Google Maps embed on quantumsystems.tech ("Quantum systems" listing).
    geo: { lat: 13.0337252, lng: 80.2156925 },
    gbpUrl: "https://maps.google.com/?cid=8062607197606008123",
    phone: business.phones.primary,
    hours: business.hours.summary,
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d326.5687407479964!2d80.21569252575613!3d13.033725191385667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267e67c429569%3A0x6fe4228758d0553b!2sQuantum%20systems!5e1!3m2!1sen!2sin!4v1754226901337!5m2!1sen!2sin",
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q("Quantum Systems, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083")}`,
    intro:
      "Our Ashok Nagar head office is on 53rd Street, off 7th Avenue, on the first floor. Bring in a laptop, desktop, MacBook or printer for diagnosis and repair, ask about new and refurbished laptops, or arrange software installation and equipment rentals.",
    nearby: ["K.K. Nagar", "West Mambalam", "Vadapalani", "Kodambakkam", "T. Nagar", "Saidapet"],
    directionsNote:
      "The shop is on the first floor at No. 83/2, 53rd Street, 7th Avenue, Ashok Nagar. Use the Get Directions button for turn-by-turn navigation, or call us and we will guide you in.",
    faqs: [
      {
        q: "Where exactly is the Ashok Nagar shop?",
        a: "No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083. The map on this page points to our Google Maps listing.",
      },
      {
        q: "Can I bring my laptop in without an appointment?",
        a: "You can walk in during working hours. Calling or messaging on WhatsApp first lets us tell you whether a technician is free and whether we need anything from you (charger, passwords, purchase details).",
      },
      {
        q: "Do you also sell laptops at Ashok Nagar?",
        a: "Yes. We sell new laptops and desktops and refurbished laptops. Stock changes often, so message us with your budget and requirement to check what is available.",
      },
      { q: "Is there a chip-level laptop repair shop in Ashok Nagar?", a: "Yes. Our Ashok Nagar head office, No. 83/2, 1st Floor, 53rd Street, 7th Avenue, does chip-level motherboard repair for all major laptop brands, along with screen, keyboard, battery and charging repairs." },
      { q: "Do you repair MacBooks in Ashok Nagar?", a: "Yes, as an independent service (we are not Apple Authorised). We diagnose and repair MacBook Air and MacBook Pro screens, batteries, keyboards and boards, and help with macOS problems." },
    ],
  },
  {
    slug: "pattabiram",
    name: "Quantum Systems, Pattabiram",
    shortName: "Pattabiram",
    role: "Branch",
    published: true,
    street: "No. 478, CTH Road",
    locality: "Pattabiram",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600072",
    country: "IN",
    // From the Pattabiram Google Business Profile shared by the client (10-Dec-2026):
    // "Quantum Systems", 478, Chennai - Thiruvallur High Rd, Pattabiram 600072, kgmid /g/11n3ygn3w0.
    geo: { lat: 13.1194381, lng: 80.0797901 },
    gbpUrl: "https://maps.google.com/?cid=3434525573708135648",
    phone: business.phones.primary,
    hours: business.hours.summary,
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d326.5687407479964!2d80.0797901!3d13.1194381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5289e9207fed97%3A0x2fa9e2cff8de3ce0!2sQuantum%20Systems!5e1!3m2!1sen!2sin!4v1796906270730!5m2!1sen!2sin",
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q("Quantum Systems, 478 CTH Road, Pattabiram, Chennai 600072")}`,
    intro:
      "Our Pattabiram branch is at No. 478 on CTH Road (Chennai–Tiruvallur High Road). It serves customers from Pattabiram and nearby areas on the western side of Chennai, such as Hindu College, Nemilichery, Thiruninravur and Avadi, for laptop and desktop repair, upgrades, data recovery and refurbished laptops.",
    nearby: ["Hindu College", "Nemilichery", "Thiruninravur", "Avadi", "Veppampattu", "Paruthipattu", "Thirumullaivoyal", "Ambattur"],
    directionsNote:
      "The shop is on CTH Road, the main road through Pattabiram, so it is easy to reach from Avadi, Hindu College, Nemilichery and Thiruninravur. Use Get Directions for the exact route or call us for help finding the shop.",
    faqs: [
      {
        q: "What is the address of the Pattabiram branch?",
        a: "No. 478, CTH Road, Pattabiram, Chennai, Tamil Nadu 600072.",
      },
      {
        q: "I live in Avadi / Thiruninravur. Should I come to Pattabiram or Ashok Nagar?",
        a: "Pattabiram is the closer shop for Avadi, Hindu College, Nemilichery, Thiruninravur and nearby areas. Call or WhatsApp us first and we will confirm which branch can take up your repair.",
      },
      {
        q: "Can Pattabiram handle motherboard (chip-level) repairs?",
        a: "Chip-level repair is one of our core services. Share your laptop model and the problem on WhatsApp or by phone, and we will tell you how to get the laptop inspected and what the next steps are.",
      },
      { q: "Is there a laptop service centre in Pattabiram?", a: "Yes. Quantum Systems is a laptop and computer service centre at No. 478, CTH Road, Pattabiram, Chennai 600072, open Monday to Saturday, 10:30 AM to 8:00 PM." },
      { q: "Do you sell second-hand and refurbished laptops in Pattabiram?", a: "Yes. We sell refurbished, second-hand and new laptops at Pattabiram. Stock changes often, so message us your budget and what you need it for, and we'll tell you what's available." },
      { q: "Is Quantum Systems Pattabiram an authorised Dell, HP or Lenovo service center?", a: "No. We're an independent repair shop. We repair Dell, HP, Lenovo, Acer, ASUS and Apple laptops, usually after the warranty has ended. For warranty claims, go to the brand." },
    ],
  },
];

export const publishedBranches = branches.filter((b) => b.published);
export const getBranch = (slug: string) => publishedBranches.find((b) => b.slug === slug);
export const fullAddress = (b: Branch) => `${b.street}, ${b.locality}, ${b.city}, ${b.region} ${b.postalCode}`;
