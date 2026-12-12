/**
 * Service areas: neighbourhoods around our two real branches (Pattabiram, Ashok Nagar). These are NOT physical shops,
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
    title: "Laptop Service Center near Avadi",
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
      { q: "Where is the nearest laptop and computer service center to Avadi?", a: "Our nearest shop to Avadi is at No. 478, CTH Road, Pattabiram: west along CTH Road, or two stops on the suburban line (Avadi → Hindu College → Pattabiram). We repair laptops and desktops of every major brand there." },
      { q: "How do I get a quote before travelling from Avadi?", a: "Send your laptop brand, model and a short description of the problem (photos help) on WhatsApp. We can give initial guidance; an exact estimate needs a hands-on diagnosis." },
    ],
  },
  {
    slug: "hindu-college",
    name: "Hindu College",
    branch: "pattabiram",
    title: "Laptop Service Center near Hindu College",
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
      { q: "Where can I get a laptop screen replaced near Hindu College?", a: "At our Pattabiram branch, No. 478, CTH Road, one stop from Hindu College. We replace cracked, flickering, lined or blank laptop screens for major brands. Send your laptop model on WhatsApp so we can check the right display is available." },
      { q: "Is there a chip-level laptop service center near Hindu College?", a: "Yes. Chip-level motherboard repair is a core service at our Pattabiram branch on CTH Road. A laptop that won't turn on can often be fixed at component level instead of replacing the whole board." },
      { q: "Can I get an SSD upgrade for a slow laptop near Hindu College?", a: "Yes. An SSD and, where it helps, a RAM upgrade is the most common fix for slow student laptops. We check what your model supports and can move your files and Windows across to the new drive." },
    ],
  },
  {
    slug: "nemilichery",
    name: "Nemilichery",
    branch: "pattabiram",
    title: "Laptop Service Center near Nemilichery",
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
      { q: "Where is the nearest computer service center to Nemilichery?", a: "Our Pattabiram branch at No. 478, CTH Road, a short ride east along CTH Road. We repair laptops and desktops for homes, shops and small offices in Nemilichery." },
      { q: "I spilled water or tea on my laptop in Nemilichery. What should I do?", a: "Switch it off, unplug the charger, don't try to turn it on or dry it with a hair dryer, and bring it to our Pattabiram branch as soon as you can. Liquid-damage repair works best when the laptop is cleaned before corrosion sets in." },
      { q: "Where can I get a laptop keyboard replaced near Nemilichery?", a: "At Quantum Systems, Pattabiram. We replace keyboards with dead or sticky keys, keyboards damaged by spills, and worn-out keyboards, and we repair touchpads." },
    ],
  },
  {
    slug: "thiruninravur",
    name: "Thiruninravur",
    branch: "pattabiram",
    title: "Laptop Service Center near Thiruninravur",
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
      { q: "Is there a laptop service center near Thiruninravur?", a: "Our nearest shop to Thiruninravur is Quantum Systems, No. 478, CTH Road, Pattabiram, on the same road and rail line. We repair all laptop brands and desktops there, including chip-level motherboard work." },
      { q: "Where can I get Windows installed or a virus removed near Thiruninravur?", a: "At our Pattabiram branch. We install Windows and MS Office, remove viruses and pop-ups, and fix slow or crashing laptops. Back up your files first if you can, or tell us which data must be kept." },
      { q: "Who repairs desktop computers near Thiruninravur?", a: "Quantum Systems repairs home and office desktops at our Pattabiram branch on CTH Road: no power, no display, slow PCs, power-supply and motherboard faults, and upgrades." },
    ],
  },
  {
    slug: "kk-nagar",
    name: "K.K. Nagar",
    branch: "ashok-nagar",
    title: "Laptop Service Center near K.K. Nagar",
    description:
      "Expert laptop and desktop repair for K.K. Nagar, next door at our Ashok Nagar head office: chip-level repair, screens, batteries and refurbished laptops.",
    paragraphs: [
      "K.K. Nagar sits right beside Ashok Nagar, and it's a busy mix of homes, schools, colleges and small offices. Laptops here work hard: online classes, office work, accounts and billing. When one fails, it needs to be fixed quickly.",
      "Our Ashok Nagar head office (No. 83/2, 1st Floor, 53rd Street, 7th Avenue) is only a short ride from anywhere in K.K. Nagar, and it's the nearest Quantum Systems shop for K.K. Nagar customers. We don't have a separate shop in K.K. Nagar itself.",
      "Our technicians handle everything from a broken screen or dead battery to chip-level motherboard repair, liquid damage and data recovery, for every major brand. Students and families also come to us for budget refurbished laptops and SSD upgrades that make older laptops fast again.",
    ],
    commonNeeds: [
      "Student laptops: SSD upgrades, battery and keyboard replacement",
      "Office laptops and desktops: Windows, virus removal, MS Office",
      "Dead laptops: chip-level motherboard diagnosis",
      "Refurbished laptops on a budget",
    ],
    faqs: [
      { q: "Which Quantum Systems shop is closest to K.K. Nagar?", a: "Our Ashok Nagar head office at No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083, right next to K.K. Nagar." },
      { q: "Is there a laptop service center near KK Nagar, Chennai?", a: "Yes. Our Ashok Nagar head office is right beside K.K. Nagar. It's a multi-brand laptop and computer service center and laptop shop, open Monday to Saturday, 10:30 AM to 8:00 PM." },
      { q: "Can I send my laptop details before coming from K.K. Nagar?", a: "Yes. Send the model and a photo of the problem on WhatsApp (open 24/7 for messages) and we'll reply with guidance during working hours." },
    ],
  },
  {
    slug: "west-mambalam",
    name: "West Mambalam",
    branch: "ashok-nagar",
    title: "Laptop Service Center near West Mambalam",
    description:
      "Laptop and computer repair for West Mambalam at our nearby Ashok Nagar head office: chip-level service, screen and battery replacement and refurbished laptops.",
    paragraphs: [
      "West Mambalam is one of Chennai's most densely packed residential neighbourhoods, with narrow streets, family homes and plenty of home offices. Many households share one or two laptops for work and school, so a breakdown affects the whole family.",
      "Quantum Systems' Ashok Nagar head office is a few minutes from West Mambalam, so you don't need to fight T. Nagar traffic to get your laptop looked at. We don't have a separate shop in West Mambalam; Ashok Nagar is the nearest branch.",
      "We repair all major laptop brands and desktops: displays, keyboards, hinges, charging problems, overheating and chip-level motherboard faults. We also recover data, install Windows and software, and sell refurbished and new laptops.",
    ],
    commonNeeds: [
      "Home-office laptops that have become slow or noisy",
      "Screen, hinge and keyboard damage",
      "Data recovery from failing hard disks",
      "Upgrading a family laptop with SSD and RAM",
    ],
    faqs: [
      { q: "Is there a Quantum Systems shop in West Mambalam?", a: "No. The nearest branch is our Ashok Nagar head office, a few minutes away at No. 83/2, 1st Floor, 53rd Street, 7th Avenue." },
      { q: "Where can I get a laptop or computer serviced near West Mambalam?", a: "At our Ashok Nagar head office, a few minutes away. Bring the laptop and its charger, or send the model and a photo of the problem on WhatsApp before you leave home." },
      { q: "Do you repair desktops as well?", a: "Yes. We repair all types of desktops: no power or no display, SMPS and motherboard faults, upgrades, cleaning and Windows problems." },
    ],
  },
  {
    slug: "vadapalani",
    name: "Vadapalani",
    branch: "ashok-nagar",
    title: "Laptop Service Center near Vadapalani",
    description:
      "Laptop repair for Vadapalani at our Ashok Nagar head office, one Metro stop away: chip-level repair, screen, battery, keyboard and refurbished laptops.",
    paragraphs: [
      "Vadapalani is a busy commercial and residential hub around the 100 Feet Road junction, home to offices, studios, students and families. Creative work and media editing push laptops hard, and heat and dust take their toll.",
      "Our Ashok Nagar head office is the next stop on the Chennai Metro Green Line (Vadapalani → Ashok Nagar), or a short drive along 100 Feet Road. Quantum Systems doesn't have a separate shop in Vadapalani; Ashok Nagar is the nearest branch.",
      "We fix overheating and fan problems, failing batteries, broken screens and dead motherboards at chip level, for Windows laptops and MacBooks alike. If your machine is too slow, an SSD and RAM upgrade or a clean Windows install often brings it back to speed.",
    ],
    commonNeeds: [
      "Overheating and fan noise in laptops used for editing and design",
      "MacBook battery, display and logic-board problems",
      "SSD and RAM upgrades for heavier software",
      "Refurbished business and gaming laptops",
    ],
    faqs: [
      { q: "How do I reach Quantum Systems from Vadapalani?", a: "Take the Metro Green Line one stop to Ashok Nagar, or drive along 100 Feet Road. Our head office is at No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar." },
      { q: "Is there a laptop service center near Vadapalani for all brands?", a: "Yes. Our Ashok Nagar head office, one Metro stop from Vadapalani, repairs Lenovo, Acer, HP, ASUS, Dell and Apple laptops. We're an independent shop, so for repairs under warranty, contact the brand." },
      { q: "Do you service MacBooks?", a: "Yes. We are an independent MacBook service (not Apple-authorised), handling batteries, displays, keyboards, logic-board diagnosis and macOS." },
    ],
  },
  {
    slug: "t-nagar",
    name: "T. Nagar",
    branch: "ashok-nagar",
    title: "Laptop Service Center near T. Nagar",
    description:
      "Skip the T. Nagar crowds: expert laptop and desktop repair, chip-level service and refurbished laptops at our nearby Ashok Nagar head office. Call or WhatsApp.",
    paragraphs: [
      "T. Nagar is Chennai's busiest shopping district, full of shops, offices and traders who run their business on laptops and desktops for billing, accounts and inventory. When a system goes down, it costs sales.",
      "Quantum Systems' Ashok Nagar head office is a short drive west of T. Nagar, away from the main shopping-street traffic. We don't have a shop in T. Nagar itself; Ashok Nagar is the nearest branch.",
      "We repair laptops and desktops of every major brand, recover data, remove viruses, reinstall Windows and set up MS Office. We also handle chip-level motherboard work that many shops send elsewhere. Shop owners can also ask about refurbished business laptops and desktops.",
    ],
    commonNeeds: [
      "Billing and accounts desktops that won't start",
      "Virus removal and Windows reinstallation",
      "Data recovery from business systems",
      "Refurbished business laptops and desktops",
    ],
    faqs: [
      { q: "Which branch should T. Nagar customers visit?", a: "Our Ashok Nagar head office: No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083." },
      { q: "Is there a laptop service center near T. Nagar?", a: "Yes. Our Ashok Nagar head office is a short drive west of T. Nagar. We repair every major laptop brand and desktops there, including chip-level motherboard work." },
      { q: "Can my shop's desktop be repaired quickly?", a: "Message us on WhatsApp with the problem and system details. We'll advise what to bring, diagnose it on arrival and give you an estimate before starting." },
    ],
  },
  {
    slug: "veppampattu",
    name: "Veppampattu",
    branch: "pattabiram",
    title: "Laptop Service Center near Veppampattu",
    description:
      "Laptop and desktop repair for Veppampattu customers at our Pattabiram branch on CTH Road: chip-level repair, battery, screen, upgrades and refurbished laptops.",
    paragraphs: [
      "Veppampattu lies further west along the suburban rail line, just past Thiruninravur, with growing residential layouts and many families who commute into the city. Specialist laptop repair usually means travelling east.",
      "Our Pattabiram branch at No. 478, CTH Road is the nearest Quantum Systems shop, a straight run along the same rail line and road (Veppampattu → Thiruninravur → Nemilichery → Pattabiram). There is no Quantum Systems shop in Veppampattu itself.",
      "Send us the problem on WhatsApp first and we'll tell you what to bring, so one trip is enough. We handle battery and charging faults, screens, keyboards, hinges, overheating, water damage, data recovery and chip-level motherboard repair for every brand.",
    ],
    commonNeeds: [
      "WhatsApp guidance first, to save a trip",
      "Charging and battery problems",
      "Slow laptops: SSD upgrade and Windows reinstall",
      "Budget refurbished laptops",
    ],
    faqs: [
      { q: "Which branch is nearest to Veppampattu?", a: "Pattabiram: No. 478, CTH Road, Pattabiram, Chennai 600072." },
      { q: "Can I send enquiries outside shop hours?", a: "Yes. WhatsApp and the website form accept enquiries 24/7, and we reply during working hours (Pattabiram: Mon–Sat 10:00 AM–7:00 PM)." },
    ],
  },
  {
    slug: "thirumullaivoyal",
    name: "Thirumullaivoyal",
    branch: "pattabiram",
    title: "Laptop Service Center near Thirumullaivoyal",
    description:
      "Laptop and computer repair for Thirumullaivoyal at our Pattabiram branch on CTH Road: chip-level service, screens, batteries and refurbished laptops.",
    paragraphs: [
      "Thirumullaivoyal sits between Ambattur and Avadi, close to the Ambattur industrial belt, and is home to many working families and small businesses that depend on their laptops and desktops.",
      "Quantum Systems' Pattabiram branch at No. 478, CTH Road is a short trip west along CTH Road or the suburban line (Thirumullaivoyal → Avadi → Hindu College → Pattabiram). We don't have a shop in Thirumullaivoyal.",
      "We repair laptops and desktops of every major brand, from screen, keyboard and battery replacement to chip-level motherboard repair, liquid-damage recovery and data recovery. We also sell refurbished laptops for home and office.",
    ],
    commonNeeds: [
      "Office desktops and laptops for small businesses",
      "Chip-level repair for laptops that won't power on",
      "Screen and keyboard replacement",
      "Refurbished laptops for home and office",
    ],
    faqs: [
      { q: "How far is your shop from Thirumullaivoyal?", a: "Our nearest branch is in Pattabiram, No. 478, CTH Road, a short trip west via Avadi along CTH Road or the suburban line." },
      { q: "Do you repair all laptop brands?", a: "Yes. We repair Dell, HP, Lenovo, Acer, ASUS, Apple MacBook and other brands, plus all types of desktops." },
    ],
  },
];

export const getArea = (slug: string) => serviceAreas.find((a) => a.slug === slug);
