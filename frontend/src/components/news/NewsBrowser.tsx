"use client";

import { useState } from "react";
import { NEWS_CATEGORIES, type NewsCategory } from "@/content/news";
import { cn } from "@/lib/asset";
import { NewsCard, type NewsSummary } from "./NewsCard";

type Filter = "all" | NewsCategory;

/**
 * Category chips (toggle buttons) + article grid.
 * "Todas" shows every article except the featured one (already shown above);
 * a category shows every article in it.
 */
export default function NewsBrowser({ articles, featuredSlug }: { articles: NewsSummary[]; featuredSlug?: string }) {
  const [filter, setFilter] = useState<Filter>("all");

  const categories = (Object.keys(NEWS_CATEGORIES) as NewsCategory[]).filter((c) => articles.some((a) => a.category === c));
  const visible =
    filter === "all" ? articles.filter((a) => a.slug !== featuredSlug) : articles.filter((a) => a.category === filter);

  const chips: { id: Filter; label: string; count: number; color?: string }[] = [
    { id: "all", label: "Todas", count: articles.length },
    ...categories.map((c) => ({
      id: c,
      label: NEWS_CATEGORIES[c].label,
      count: articles.filter((a) => a.category === c).length,
      color: NEWS_CATEGORIES[c].color,
    })),
  ];

  return (
    <div>
      <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2.5">
        {chips.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-tech text-[0.65rem] font-semibold tracking-[0.14em] uppercase transition-all duration-300",
                active
                  ? "border-transparent bg-gradient-cta text-white shadow-soft"
                  : "glass text-fg-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {c.color ? (
                <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", active && "bg-white")} style={active ? undefined : { background: c.color }} />
              ) : null}
              {c.label}
              <span className={cn("tabular-nums", active ? "text-white/80" : "text-fg-subtle")}>{c.count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length === 1 ? "1 artículo" : `${visible.length} artículos`}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a) => (
            <li key={a.slug}>
              <NewsCard article={a} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-fg-muted">No hay más artículos en esta categoría por ahora.</p>
      )}
    </div>
  );
}
