import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/data/gallery";
import { cx } from "./styles";

/**
 * Endless, auto-scrolling image strip (pure CSS, no JS). Pauses on hover/focus.
 * The first copy is real content (images with alt text + descriptive links). The second copy
 * only makes the loop seamless, so it is hidden from screen readers and the keyboard.
 * With reduced motion the strip stops and becomes a normal horizontal scroller.
 */
export function ImageMarquee({ items, reverse = false }: { items: GalleryItem[]; reverse?: boolean }) {
  const card = (g: GalleryItem, copy: boolean) => (
    <li key={`${copy ? "b" : "a"}-${g.src}`} className="w-60 shrink-0 sm:w-72">
      <Link
        href={g.href}
        tabIndex={copy ? -1 : undefined}
        className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]"
      >
        <div className="shine relative aspect-[4/3] overflow-hidden bg-soft">
          {g.fit === "contain" && (
            <Image src={g.src} alt="" aria-hidden fill sizes="(min-width:640px) 288px, 240px" className="scale-125 object-cover opacity-70 blur-2xl" />
          )}
          <Image
            src={g.src}
            alt={copy ? "" : g.alt}
            fill
            sizes="(min-width:640px) 288px, 240px"
            className={cx("transition-transform duration-700 group-hover:scale-[1.06]", g.fit === "contain" ? "object-contain p-4" : "object-cover")}
          />
        </div>
        <span className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-ink group-hover:text-brand-700">
          {g.label}
          <span aria-hidden className="text-brand-700 transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Link>
    </li>
  );

  return (
    <div className="marquee group/marquee relative overflow-hidden motion-reduce:overflow-x-auto">
      <div className={cx("marquee-track flex w-max py-2", reverse && "marquee-reverse")}>
        <ul className="flex gap-5 pr-5">{items.map((g) => card(g, false))}</ul>
        <ul className="flex gap-5 pr-5 motion-reduce:hidden" aria-hidden>{items.map((g) => card(g, true))}</ul>
      </div>
    </div>
  );
}
