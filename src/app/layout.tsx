import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL, business } from "@/data/business";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar, WhatsAppFloat } from "@/components/layout/ContactBars";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/components/ui/primitives";
import { organizationLd, websiteLd } from "@/lib/seo";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Laptop Service Centre Pattabiram & Ashok Nagar | Quantum Systems",
    template: "%s | Quantum Systems",
  },
  description: business.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
  // Search Console / Bing Webmaster verification tokens, set in Vercel env vars.
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileContactBar />
        <JsonLd data={[websiteLd(), organizationLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
