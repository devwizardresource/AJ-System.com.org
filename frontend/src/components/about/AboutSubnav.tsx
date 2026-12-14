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
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        }
        if (visible.size === 0) return;
        // the section whose top is closest to the top of the viewport wins
        const [id] = [...visible.entries()].sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0];
        setActive(id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // keep the active chip visible on narrow screens
  useEffect(() => {
    if (!active) return;
    const bar = barRef.current;
    const link = bar?.querySelector<HTMLElement>(`[data-subnav="${active}"]`);
    if (!link || !bar) return;
    const b = bar.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    const left = bar.scrollLeft + (l.left - b.left) - b.width / 2 + l.width / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
                      ? "bg-gradient-brand text-white shadow-soft"
                      : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("font-tech text-[0.6rem] tracking-widest", isActive ? "text-white/80" : "text-fg-subtle")}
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
