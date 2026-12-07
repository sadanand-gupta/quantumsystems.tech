/**
 * Service areas: localities we serve from a nearby branch. These are NOT physical shops,
 * and every page must say which branch is nearest. Each needs genuinely local content;
 * don't clone a page and swap the name.
 */
export type ServiceArea = {
  slug: string;
  name: string;
  branch: "pattabiram" | "ashok-nagar";
  title: string;
  description: string;
  paragraphs: string[];
  commonNeeds: string[];
  faqs: { q: string; a: string }[];
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "avadi",
    name: "Avadi",
    branch: "pattabiram",
    title: "Laptop Service Centre near Avadi",
    description:
      "Laptop and computer repair, upgrades and refurbished laptops for Avadi customers, at our nearby Pattabiram branch on CTH Road. Call or WhatsApp Quantum Systems.",
    paragraphs: [
      "Avadi is one of the larger residential and institutional areas in western Chennai, with homes, colleges, offices and defence establishments. Many laptops here are used every day for office work, online classes and small businesses, so a dead screen or a laptop that won't charge causes real trouble.",
      "Quantum Systems doesn't have a shop in Avadi. Our nearest branch is in Pattabiram, at No. 478, CTH Road, just west of Avadi along the same road and suburban rail line (Avadi → Hindu College → Pattabiram). Avadi customers can bring devices to Pattabiram, or call first to describe the problem and check before travelling.",
      "We handle laptop and desktop repair, chip-level motherboard repair, screen and keyboard replacement, SSD and RAM upgrades, data recovery and Windows/software problems, and we sell refurbished and new laptops.",
    ],
    commonNeeds: [
      "Laptops for students and online classes: SSD upgrades to speed up older machines",
      "Office laptops and desktops that need software reinstallation or virus removal",
      "Broken screens, keyboards and charging problems",
      "Budget refurbished laptops for home or business use",
    ],
    faqs: [
      { q: "Is there a Quantum Systems shop in Avadi?", a: "No. Our nearest branch for Avadi is in Pattabiram at No. 478, CTH Road. Our head office is in Ashok Nagar." },
      { q: "How do I get a quote before travelling from Avadi?", a: "Send your laptop brand, model and a short description of the problem (photos help) on WhatsApp. We can give initial guidance; an exact estimate needs a hands-on diagnosis." },
    ],
  },
  {
    slug: "hindu-college",
    name: "Hindu College",
    branch: "pattabiram",
    title: "Laptop Service Centre near Hindu College",
    description:
      "Laptop repair, upgrades and refurbished laptops for students and residents near Hindu College, at our Pattabiram branch on CTH Road. Quantum Systems, Chennai.",
    paragraphs: [
      "The Hindu College area, between Avadi and Pattabiram, has many students and families who depend on a working laptop for classes, projects and exams. When a laptop slows down, overheats or stops booting, it needs to be sorted out quickly.",
      "Our Pattabiram branch at No. 478, CTH Road is next door to Hindu College: one stop away on the suburban line, or a short ride along CTH Road. There's no Quantum Systems shop in Hindu College itself, so we serve the area from Pattabiram.",
      "Students often need SSD upgrades for slow laptops, battery or charging repairs, keyboard replacement, Windows reinstallation and data recovery before a deadline. If you need a laptop on a tight budget, ask about our refurbished laptops.",
    ],
    commonNeeds: [
      "Slow laptops: SSD and RAM upgrades",
      "Windows, MS Office and software installation for coursework",
      "Charging, battery and keyboard problems",
      "Affordable refurbished laptops for students",
    ],
    faqs: [
      { q: "Which Quantum Systems branch is nearest to Hindu College?", a: "Pattabiram: No. 478, CTH Road, Pattabiram, Chennai 600072." },
      { q: "Can you recover my project files from a laptop that won't start?", a: "Data recovery is one of our services. Whether the files can be recovered depends on the drive's condition, and we will tell you after inspecting it. Don't keep trying to power on a drive that is clicking or failing." },
    ],
  },
  {
    slug: "nemilichery",
    name: "Nemilichery",
    branch: "pattabiram",
    title: "Laptop Service Centre near Nemilichery",
    description:
      "Laptop and desktop repair, data recovery and refurbished laptops for Nemilichery customers, from Quantum Systems' Pattabiram branch on CTH Road.",
    paragraphs: [
      "Nemilichery lies just west of Pattabiram, between Pattabiram and Thiruninravur, and is a growing residential area. Homes and small offices there rely on laptops and desktops for work, billing and school.",
      "Quantum Systems serves Nemilichery from our Pattabiram branch at No. 478, CTH Road, close by on the same corridor. There is no Quantum Systems shop in Nemilichery.",
      "Bring us laptops and desktops that won't power on, have cracked or flickering screens, or have become too slow to use. We also do chip-level motherboard repair, which can sometimes save a board that would otherwise need replacing, and we sell refurbished laptops if a repair isn't worth it.",
    ],
    commonNeeds: [
      "Laptops that won't turn on: motherboard diagnosis",
      "Desktop repair for homes and small offices",
      "Screen replacement and hinge problems",
      "Refurbished laptops when a repair isn't economical",
    ],
    faqs: [
      { q: "Do you have a shop in Nemilichery?", a: "No. The nearest Quantum Systems branch is in Pattabiram at No. 478, CTH Road." },
      { q: "Is it worth repairing an old laptop?", a: "It depends on the fault and the laptop's age. After diagnosis we'll explain the repair estimate so you can compare it with buying a refurbished or new laptop." },
    ],
  },
  {
    slug: "thiruninravur",
    name: "Thiruninravur",
    branch: "pattabiram",
    title: "Laptop Service Centre near Thiruninravur",
    description:
      "Laptop and computer repair, upgrades and refurbished laptops for Thiruninravur customers, from Quantum Systems' Pattabiram branch on CTH Road.",
    paragraphs: [
      "Thiruninravur is further west along the suburban line and CTH Road (Pattabiram → Nemilichery → Thiruninravur). For many residents, the nearest specialist laptop repair means travelling towards Pattabiram or Avadi.",
      "Quantum Systems' Pattabiram branch at No. 478, CTH Road is on that same route. We don't have a shop in Thiruninravur, so please call or WhatsApp first: describe the problem and we'll tell you what to bring and when to come, so you make one trip instead of two.",
      "We repair laptops and desktops, replace screens, keyboards and batteries, upgrade SSDs and RAM, recover data and install Windows and software. We also sell refurbished laptops.",
    ],
    commonNeeds: [
      "Diagnosis over WhatsApp first, to save a trip",
      "Battery, charging port and power problems",
      "SSD upgrades and Windows reinstallation",
      "Refurbished laptops for home and work",
    ],
    faqs: [
      { q: "Which branch should Thiruninravur customers visit?", a: "Pattabiram, at No. 478, CTH Road, Chennai 600072. Call or WhatsApp before you travel." },
      { q: "What should I bring?", a: "The laptop and its charger. If you need data kept or recovered, tell us in advance, and remove any passwords you're comfortable removing, or be ready to share them with the technician." },
    ],
  },
];

export const getArea = (slug: string) => serviceAreas.find((a) => a.slug === slug);
