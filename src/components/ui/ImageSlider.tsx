"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cx } from "./styles";

/** fit "contain" for logo-style artwork that must not be cropped. */
export type Slide = { src: string; alt: string; caption?: string; href?: string; fit?: "cover" | "contain" };

/**
 * Crossfading image slider with a slow zoom on the active slide.
 *
 * SEO / performance:
 * - Every slide is server-rendered as a real <img> with alt text, so crawlers see all of them.
 * - Slide 1 is visible from the first paint (no opacity fade-in) and can be `priority` for LCP.
 *   The rest are lazy with low fetch priority.
 * - Autoplay pauses on hover, keyboard focus, when off-screen or when the tab is hidden,
 *   and is off for users who prefer reduced motion.
 */
export function ImageSlider({
  slides,
  label,
  sizes,
  priority = false,
  interval = 5000,
  aspect = "aspect-[16/10]",
  className,
}: {
  slides: Slide[];
  label: string;
  sizes: string;
  priority?: boolean;
  interval?: number;
  aspect?: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = slides.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", onChange);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (n < 2 || paused || !visible || reduced) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") setActive((a) => (a + 1) % n);
    }, interval);
    return () => window.clearInterval(t);
  }, [n, paused, visible, reduced, interval]);

  if (n === 0) return null;

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cx("group/slider relative overflow-hidden bg-soft", aspect, className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {slides.map((s, i) => {
        const on = i === active;
        const first = i === 0;
        return (
          <figure
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={!on}
            inert={!on}
            className={cx("absolute inset-0 m-0 transition-opacity duration-1000 ease-out", on ? "z-10 opacity-100" : "z-0 opacity-0")}
          >
            {s.fit === "contain" && (
              // Blurred copy fills the frame behind uncropped artwork (same URL, so no extra download).
              <Image src={s.src} alt="" aria-hidden fill sizes={sizes} loading="lazy" className="scale-125 object-cover opacity-70 blur-2xl" />
            )}
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes={sizes}
              priority={first && priority}
              fetchPriority={first && priority ? "high" : "low"}
              loading={first && priority ? undefined : "lazy"}
              className={cx(s.fit === "contain" ? "object-contain p-6 pb-16" : "object-cover", on && !reduced && "animate-kenburns")}
              style={{ animationDuration: `${interval + 1500}ms` }}
            />
            {s.caption && (
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent px-5 pb-11 pt-16 text-white sm:px-6">
                {s.href ? (
                  <Link href={s.href} className="text-base font-bold drop-shadow hover:underline sm:text-lg">{s.caption}</Link>
                ) : (
                  <span className="text-base font-bold drop-shadow sm:text-lg">{s.caption}</span>
                )}
              </figcaption>
            )}
          </figure>
        );
      })}

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(active - 1)}
            className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink opacity-0 shadow-md backdrop-blur transition-opacity hover:bg-white focus-visible:opacity-100 group-hover/slider:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
            <span className="sr-only">Previous image</span>
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink opacity-0 shadow-md backdrop-blur transition-opacity hover:bg-white focus-visible:opacity-100 group-hover/slider:opacity-100"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
            <span className="sr-only">Next image</span>
          </button>
          <div className="absolute bottom-3.5 left-5 z-20 flex gap-1.5 sm:left-6">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "true" : undefined}
                className="group/dot grid h-6 place-items-center"
              >
                <span className={cx("block h-1.5 rounded-full transition-all duration-500", i === active ? "w-7 bg-white" : "w-1.5 bg-white/55 group-hover/dot:bg-white/85")} />
                <span className="sr-only">Show image {i + 1} of {n}{s.caption ? `: ${s.caption}` : ""}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
