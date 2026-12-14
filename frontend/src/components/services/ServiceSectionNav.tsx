"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/asset";

export type SectionNavItem = { id: string; label: string };

/**
 * In-page navigation for a service detail page with scroll-spy.
 * - Mobile/tablet: horizontal, scrollable pill bar (sticky under the navbar).
 * - Desktop (lg+): vertical list with a progress rail.
 * Plain anchor links, so it works without JS; JS only highlights the
 * current section.
 */
export default function ServiceSectionNav({ items }: { items: SectionNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const barRef = useRef<HTMLOListElement | null>(null);

  // Scroll-spy: the active section is the last one whose top crossed the offset line.
  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      const offset = window.innerWidth >= 1024 ? 140 : 180;
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = it.id;
      }
      // At the very bottom of the page, highlight the last item.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the active pill visible in the horizontal (mobile) bar without moving the page.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar || bar.scrollWidth <= bar.clientWidth) return;
    const link = bar.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!link) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2;
    bar.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.id === active),
  );

  return (
    <nav aria-label="Secciones del servicio">
      {/* Mobile / tablet: horizontal bar */}
      <div className="glass border-x-0 border-t-0 lg:hidden">
        <ol ref={barRef} className="mask-fade-x flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {items.map((it, i) => {
            const isActive = it.id === active;
            return (
              <li key={it.id} className="shrink-0">
                <a
                  href={`#${it.id}`}
                  data-id={it.id}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-gothic text-xs font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "border-transparent bg-gradient-brand text-white"
                      : "border-border bg-surface-solid text-fg-muted hover:text-fg",
                  )}
                >
                  <span className={cn("font-tech text-[0.6rem]", isActive ? "text-white/80" : "text-fg-subtle")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {it.label}
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop: vertical list with progress rail */}
      <div className="glass hidden rounded-2xl p-5 shadow-soft lg:block">
        <p className="kicker mb-4">En esta página</p>
        <div className="relative">
          <span aria-hidden className="absolute top-1 bottom-1 left-[5px] w-px bg-border" />
          <span
            aria-hidden
            className="absolute top-1 left-[5px] w-px bg-gradient-brand transition-[height] duration-500"
            style={{ height: `calc(${(activeIndex / Math.max(1, items.length - 1)) * 100}% - 0.5rem)` }}
          />
          <ol className="relative space-y-1">
            {items.map((it, i) => {
              const isActive = it.id === active;
              const passed = i <= activeIndex;
              return (
                <li key={it.id}>
                  <a
                    href={`#${it.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg py-1.5 pr-2 font-gothic text-sm transition-colors",
                      isActive ? "font-semibold text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "relative h-[11px] w-[11px] shrink-0 rounded-full border-2 transition-all duration-300",
                        passed ? "border-transparent bg-gradient-brand" : "border-border-strong bg-surface-solid",
                        isActive && "scale-125 shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-azure)_20%,transparent)]",
                      )}
                    />
                    <span className="font-tech text-[0.6rem] text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                    {it.label}
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </nav>
  );
}
