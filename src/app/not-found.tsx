import Link from "next/link";
import { btn, cx } from "@/components/ui/styles";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-4xl">This page isn't available</h1>
        <p className="lead mt-4">The page may have moved. Try one of these instead:</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cx(btn.base, btn.primary)}>Home</Link>
          <Link href="/services" className={cx(btn.base, btn.outline)}>Services</Link>
          <Link href="/refurbished-laptops" className={cx(btn.base, btn.outline)}>Refurbished laptops</Link>
          <Link href="/contact" className={cx(btn.base, btn.outline)}>Contact</Link>
        </div>
      </div>
    </section>
  );
}
