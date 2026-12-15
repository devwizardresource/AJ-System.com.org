"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { PILLARS, type PillarId } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { cn } from "@/lib/asset";
import { PILLAR_HEX } from "./pillar-style";

/** Slim card data (built on the server) — keeps the full service catalogue out of the client bundle. */
export type ServiceCardData = {
  slug: string;
  title: string;
  short: string;
  pillar: PillarId;
  photo: string;
};

type Filter = "todos" | PillarId;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...PILLARS.map((p) => ({ id: p.id as Filter, label: p.name })),
];

const pillarOf = (id: PillarId) => PILLARS.find((p) => p.id === id) ?? PILLARS[0];

export default function ServicesTabs({ services }: { services: ServiceCardData[] }) {
  const uid = `ajs${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [filter, setFilter] = useState<Filter>("todos");
  const list = filter === "todos" ? services : services.filter((s) => s.pillar === filter);
  const activeIdx = FILTERS.findIndex((f) => f.id === filter);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = FILTERS.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setFilter(FILTERS[next].id);
    document.getElementById(`${uid}-tab-${FILTERS[next].id}`)?.focus();
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <div
          role="tablist"
          aria-label="Filtrar servicios por línea de negocio"
          className="glass inline-flex min-w-max gap-1 rounded-full p-1.5 shadow-soft"
        >
          {FILTERS.map((f, i) => {
            const selected = i === activeIdx;
            const count = f.id === "todos" ? services.length : services.filter((s) => s.pillar === f.id).length;
            return (
              <button
                key={f.id}
                id={`${uid}-tab-${f.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setFilter(f.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 font-gothic text-sm font-semibold whitespace-nowrap transition-all duration-300 sm:px-5",
                  selected ? "bg-gradient-cta text-white shadow-soft" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "grid h-5 min-w-5 place-items-center rounded-full px-1 font-tech text-[0.6rem] font-bold",
                    selected ? "bg-white/20 text-white" : "bg-surface-2 text-fg-subtle",
                  )}
                >
                  {count}
                  <span className="sr-only"> servicios</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${filter}`} className="mt-10">
        {/* Phones: horizontal snap carousel (keeps the page short); sm+: grid */}
        <ul
          key={filter}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-1 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {list.map((s, i) => {
            const line = pillarOf(s.pillar);
            const tint = PILLAR_HEX[s.pillar];
            const ph = photo(s.photo);
            return (
              <li
                key={s.slug}
                className="w-[84%] max-w-[22rem] shrink-0 animate-fade-up snap-start sm:w-auto sm:max-w-none"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <article className="group glass relative flex h-full flex-col overflow-hidden rounded-2xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-border-strong hover:shadow-lift focus-within:shadow-lift">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoSrc(s.photo, "sm")}
                      alt={ph.alt}
                      width={720}
                      height={Math.round((720 * ph.h) / ph.w)}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-80"
                      style={{
                        background: `linear-gradient(155deg, ${tint}59 0%, transparent 48%), linear-gradient(to top, rgba(5,8,22,.6), rgba(5,8,22,0) 55%)`,
                      }}
                    />
                  </div>

                  {/* Business-line badge: sibling of the photo (not clipped by its overflow) */}
                  <span
                    aria-hidden
                    className="relative z-10 -mt-6 ml-5 grid h-12 w-12 place-items-center rounded-xl bg-surface-solid ring-1 ring-border transition-transform duration-500 group-hover:-translate-y-1"
                    style={{ boxShadow: `0 10px 26px -10px ${tint}` }}
                  >
                    <line.Icon gradient className="h-6 w-6" />
                  </span>

                  <div className="flex flex-1 flex-col p-5 pt-3">
                    <p className="inline-flex items-center gap-2 font-tech text-[0.6rem] font-semibold tracking-[0.12em] text-fg-subtle uppercase">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: tint }} />
                      {line.name}
                    </p>
                    <h3 className="mt-2 font-display text-lg leading-snug font-bold text-fg">
                      <Link
                        href={`/servicios/${s.slug}/`}
                        className="rounded-sm after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none"
                      >
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.short}</p>
                    <span
                      aria-hidden
                      className="mt-auto inline-flex items-center gap-2 pt-5 font-gothic text-sm font-semibold text-accent"
                    >
                      Ver servicio
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                  {/* visible focus ring for the stretched link */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-accent ring-offset-2 ring-offset-bg group-has-[a:focus-visible]:ring-2"
                  />
                </article>
              </li>
            );
          })}
        </ul>
        {list.length > 1 ? (
          <p aria-hidden className="mt-1 flex items-center gap-2 font-gothic text-xs text-fg-subtle sm:hidden">
            <span className="h-px w-6 bg-gradient-brand" />
            Desliza para ver los {list.length} servicios
          </p>
        ) : null}
      </div>
    </div>
  );
}
