"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_SECTIONS } from "@/content/about";
import { cn } from "@/lib/asset";

/**
 * Sticky in-page navigation (below the fixed navbar) with scroll-spy.
 * Plain anchor links: works without JS; JS only highlights the active one.
 */
export default function AboutSubnav() {
  const [active, setActive] = useState<string>("");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = ABOUT_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        if (visible.size === 0) {
          // above the first section (hero): nothing is active
          const first = els[0];
          if (first && first.getBoundingClientRect().top > 140) setActive("");
          return;
        }
        // the lowest section that has entered the band (its heading is in the upper half) wins;
        // read live positions, the values stored at intersection time go stale while scrolling
        const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? 0;
        const [id] = [...visible.keys()].sort((a, b) => top(b) - top(a));
        setActive(id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // keep the active chip visible on narrow screens
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!active) {
      bar.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    const link = bar.querySelector<HTMLElement>(`[data-subnav="${active}"]`);
    if (!link) return;
    const b = bar.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    const left = bar.scrollLeft + (l.left - b.left) - b.width / 2 + l.width / 2;
    bar.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Secciones de Nosotros"
      className="glass sticky top-18 z-30 border-x-0 border-t-0 shadow-soft"
    >
      <div ref={barRef} className="mx-auto max-w-7xl overflow-x-auto px-5 [scrollbar-width:none] sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden">
        <ul className="flex w-max items-center gap-1 py-2.5">
          {ABOUT_SECTIONS.map((s, i) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  data-subnav={s.id}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-gothic text-sm whitespace-nowrap transition-colors duration-300",
                    isActive
                      ? "bg-gradient-cta text-white shadow-soft"
                      : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("font-tech text-[0.6rem] tracking-[0.08em]", isActive ? "text-white/80" : "text-fg-subtle")}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
