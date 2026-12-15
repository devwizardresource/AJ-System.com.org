"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { BrandRing } from "@/components/brand/Brand";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/BrandIcons";
import { AREAS, area as getArea, type AreaId } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { cn } from "@/lib/asset";
import LogoCore from "./LogoCore";

/* ------------------------------------------------------------------ */
/* Geometry (SVG user units)                                           */
/* ------------------------------------------------------------------ */
const VB = 600;
const C = VB / 2;
const R = 212; // orbit radius of the area nodes
const CORE_R = 78; // where spokes start (edge of the logo core)
const NODE_R = 40; // where spokes end (edge of a node)
const N = AREAS.length;

const angle = (i: number) => ((-90 + (360 / N) * i) * Math.PI) / 180;
const pt = (i: number, r = R) => ({ x: C + r * Math.cos(angle(i)), y: C + r * Math.sin(angle(i)) });
const pct = (v: number) => `${(v / VB) * 100}%`;
const mod = (i: number) => ((i % N) + N) % N;

const ORBIT_TEXT = "INTEGRACIÓN · SEIS ÁREAS · UNA MISMA VISIÓN · UN SOLO ESTÁNDAR DE EXCELENCIA · ";

/** Relations of each area, precomputed on the server from the service portfolio. */
export type AreaLinks = Record<AreaId, { partners: AreaId[]; leads: { slug: string; title: string }[] }>;

/** Area colour pulled toward the text colour: keeps ≥3:1 for rings/icons on light and dark surfaces. */
const strong = (color: string) => `color-mix(in srgb, ${color} 72%, var(--fg))`;

export default function IntegrationDiagram({ links }: { links: AreaLinks }) {
  const uid = `ajs${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const focusIdx = hover ?? active;
  const a = AREAS[active];
  const panelId = `${uid}-panel`;

  const isLinked = (i: number, j: number) => i === focusIdx || j === focusIdx;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = mod(i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = mod(i - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = N - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    const tabs = e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs?.[next]?.focus();
  };

  const tabProps = (i: number, prefix: string) => ({
    id: `${uid}-${prefix}-${AREAS[i].id}`,
    role: "tab" as const,
    type: "button" as const,
    "aria-selected": i === active,
    "aria-controls": panelId,
    tabIndex: i === active ? 0 : -1,
    onClick: () => setActive(i),
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => onKeyDown(e, i),
  });

  const { leads, partners } = links[a.id];
  const ph = photo(a.photo);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
      {/* ------------------------------------------------------------ */}
      {/* Mobile: tab list                                              */}
      {/* ------------------------------------------------------------ */}
      <div className="md:hidden">
        <div className="relative mx-auto mb-8 w-40">
          <BrandRing spin strokeWidth={4} className="absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] opacity-80" />
          <LogoCore className="w-full" />
        </div>
        <div
          role="tablist"
          aria-label="Áreas de AJ System"
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]"
        >
          {AREAS.map((ar, i) => (
            <button
              key={ar.id}
              {...tabProps(i, "m")}
              className={cn(
                "flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 font-gothic text-sm font-semibold transition-all",
                i === active ? "border-transparent bg-surface-solid text-fg" : "glass text-fg-muted",
              )}
              style={
                i === active
                  ? { boxShadow: `inset 0 0 0 2px ${strong(ar.color)}, 0 8px 22px -10px ${ar.color}` }
                  : undefined
              }
            >
              <ar.Icon className="h-4 w-4" style={{ color: strong(ar.color) }} />
              {ar.short}
            </button>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------ */}
      {/* Desktop/tablet: hub-and-spoke + ring diagram                  */}
      {/* ------------------------------------------------------------ */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[600px] md:block">
        <svg viewBox={`0 0 ${VB} ${VB}`} aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id={`${uid}-halo`}>
              <stop offset="0" stopColor="var(--brand-azure)" stopOpacity=".22" />
              <stop offset=".6" stopColor="var(--brand-violet)" stopOpacity=".06" />
              <stop offset="1" stopColor="var(--brand-violet)" stopOpacity="0" />
            </radialGradient>
            {AREAS.map((ar, i) => {
              const p1 = pt(i);
              const p2 = pt(mod(i + 1));
              return (
                <linearGradient
                  key={ar.id}
                  id={`${uid}-arc-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                >
                  <stop offset="0" stopColor={ar.color} />
                  <stop offset="1" stopColor={AREAS[mod(i + 1)].color} />
                </linearGradient>
              );
            })}
            <path
              id={`${uid}-orbit-text`}
              d={`M ${C} ${C} m -262 0 a 262 262 0 1 1 524 0 a 262 262 0 1 1 -524 0`}
            />
          </defs>

          <circle cx={C} cy={C} r={R + 10} fill={`url(#${uid}-halo)`} />

          {/* rotating outer text orbit */}
          <g className="animate-spin-slower" style={{ transformOrigin: `${C}px ${C}px` }}>
            <circle cx={C} cy={C} r={278} fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="2 6" />
            <text className="font-tech" fontSize="10.5" letterSpacing="5" fill="var(--fg-subtle)" fontWeight={600}>
              <textPath href={`#${uid}-orbit-text`}>{ORBIT_TEXT + ORBIT_TEXT.slice(0, 40)}</textPath>
            </text>
          </g>

          {/* guide orbits */}
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--border)" strokeWidth="1" />
          <circle cx={C} cy={C} r={R - 96} fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="1 5" />

          {/* cross links (hexagram): every area with the ones two steps away */}
          <g fill="none">
            {AREAS.map((_, i) => {
              const j = mod(i + 2);
              const p1 = pt(i, R - NODE_R + 6);
              const p2 = pt(j, R - NODE_R + 6);
              const on = isLinked(i, j);
              return (
                <line
                  key={`x-${i}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={on ? AREAS[focusIdx].color : "var(--border-strong)"}
                  strokeWidth={on ? 1.4 : 1}
                  strokeDasharray="3 7"
                  opacity={on ? 0.75 : 0.45}
                  className="transition-all duration-500"
                />
              );
            })}
          </g>

          {/* ring arcs between neighbouring areas */}
          <g fill="none" strokeLinecap="round">
            {AREAS.map((_, i) => {
              const j = mod(i + 1);
              const p1 = pt(i);
              const p2 = pt(j);
              const on = isLinked(i, j);
              return (
                <path
                  key={`a-${i}`}
                  d={`M ${p1.x} ${p1.y} A ${R} ${R} 0 0 1 ${p2.x} ${p2.y}`}
                  stroke={`url(#${uid}-arc-${i})`}
                  strokeWidth={on ? 3 : 2}
                  strokeDasharray="2 8"
                  opacity={on ? 1 : 0.4}
                  style={{ animation: "dash 9s linear infinite" }}
                  className="transition-[opacity,stroke-width] duration-500"
                />
              );
            })}
          </g>

          {/* spokes: core ↔ each area */}
          <g fill="none" strokeLinecap="round">
            {AREAS.map((ar, i) => {
              const p1 = pt(i, CORE_R);
              const p2 = pt(i, R - NODE_R);
              const on = i === focusIdx;
              const d = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
              return (
                <g key={`s-${ar.id}`} className="transition-opacity duration-500" opacity={on ? 1 : 0.38}>
                  <path d={d} stroke={ar.color} strokeWidth="1" opacity=".35" />
                  <path
                    d={d}
                    stroke={ar.color}
                    strokeWidth={on ? 2.6 : 1.8}
                    strokeDasharray="8 12"
                    style={{ animation: `dash ${on ? 4 : 8}s linear infinite` }}
                    filter={on ? `url(#${uid}-glow)` : undefined}
                  />
                  {/* travelling data pulse */}
                  <path
                    d={d}
                    stroke={ar.color}
                    strokeWidth={on ? 5 : 3.5}
                    strokeDasharray="5 195"
                    style={{ animation: `dash ${on ? 1.6 : 3.2}s linear infinite`, animationDelay: `${-i * 0.45}s` }}
                  />
                  <circle cx={p1.x} cy={p1.y} r="2.6" fill={ar.color} />
                </g>
              );
            })}
          </g>
        </svg>

        {/* core */}
        <div className="absolute top-1/2 left-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2">
          <BrandRing spin strokeWidth={3.2} className="absolute -inset-[16%] h-[132%] w-[132%] opacity-85" />
          <LogoCore className="w-full" />
        </div>

        {/* area nodes */}
        <div role="tablist" aria-label="Áreas de AJ System" aria-orientation="horizontal" className="absolute inset-0">
          {AREAS.map((ar, i) => {
            const p = pt(i);
            const selected = i === active;
            const lit = i === focusIdx;
            const below = p.y >= C - 1; // labels sit outside the orbit: above for the upper half, below for the lower half
            return (
              <button
                key={ar.id}
                {...tabProps(i, "d")}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(null)}
                className="group absolute flex w-[15%] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl outline-offset-4"
                style={{ left: pct(p.x), top: pct(p.y) }}
              >
                <span
                  className={cn(
                    "relative grid aspect-square w-full max-w-[88px] place-items-center rounded-full border bg-surface-solid transition-all duration-500",
                    lit ? "scale-110 border-transparent" : "border-border group-hover:border-border-strong",
                  )}
                  style={{
                    color: strong(ar.color),
                    boxShadow: lit
                      ? `0 0 0 2px ${ar.color}, 0 0 0 8px ${ar.color}22, 0 16px 40px -10px ${ar.color}`
                      : `0 10px 28px -14px ${ar.color}`,
                  }}
                >
                  {selected ? (
                    <span aria-hidden className="absolute -inset-2 animate-spin-slow rounded-full border border-dashed" style={{ borderColor: `${ar.color}88` }} />
                  ) : null}
                  <ar.Icon className="h-[42%] w-[42%]" />
                </span>
                <span
                  className={cn(
                    "pointer-events-none absolute left-1/2 flex -translate-x-1/2 flex-col items-center whitespace-nowrap",
                    below ? "top-[calc(100%+0.6rem)]" : "bottom-[calc(100%+0.6rem)] flex-col-reverse",
                  )}
                >
                  <span className="font-tech text-[0.55rem] font-semibold tracking-[0.16em] text-fg-subtle">0{i + 1}</span>
                  <span
                    className={cn(
                      "rounded-full bg-surface px-2 font-gothic text-sm font-semibold transition-colors lg:text-[0.95rem]",
                      lit ? "text-fg" : "text-fg-muted",
                    )}
                  >
                    {ar.short}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------ */}
      {/* Detail panel                                                  */}
      {/* ------------------------------------------------------------ */}
      <div
        id={panelId}
        role="tabpanel"
        aria-label={`Área de ${a.name}`}
        tabIndex={0}
        className="glass border-gradient relative overflow-hidden rounded-3xl shadow-lift"
      >
        <div key={a.id} className="animate-fade-up">
          <div className="relative aspect-[16/8] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc(a.photo, "sm")}
              alt={ph.alt}
              width={720}
              height={Math.round((720 * ph.h) / ph.w)}
              loading="lazy"
              decoding="async"
              className="h-full w-full animate-kenburns object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: `linear-gradient(160deg, ${a.color}55 0%, transparent 50%), linear-gradient(to top, rgba(5,8,22,.85), rgba(5,8,22,.1) 70%)` }}
            />
            <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4">
              <span className="font-gothic text-xs text-white/85">{ph.caption}</span>
              <span className="flex shrink-0 items-end gap-1.5 leading-none text-white">
                <span className="pb-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-white/80">ÁREA</span>
                <span className="font-num text-4xl font-black">0{active + 1}</span>
                <span className="pb-1 font-tech text-xs font-semibold text-white/70">/0{N}</span>
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-surface-solid ring-1 ring-border"
                style={{ color: strong(a.color), boxShadow: `0 12px 30px -12px ${a.color}` }}
              >
                <a.Icon className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-fg sm:text-[1.7rem]">{a.name}</h3>
                <p className="font-gothic font-semibold text-accent">{a.tagline}</p>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-fg-muted">{a.description}</p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {a.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm font-medium text-fg">
                  <span
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                    style={{ background: `${a.color}1f`, color: strong(a.color) }}
                  >
                    <CheckIcon className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>

            {partners.length ? (
              <div className="mt-7">
                <p className="font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">Se integra con</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {partners.map((pid) => {
                    const p = getArea(pid);
                    return (
                      <li key={pid}>
                        <button
                          type="button"
                          onClick={() => setActive(AREAS.findIndex((x) => x.id === pid))}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                          aria-label={`Ver área de ${p.name}`}
                        >
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />
                          {p.short}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            {leads.length ? (
              <div className="mt-7 border-t border-border pt-5">
                <p className="font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">Lidera los servicios</p>
                <ul className="mt-2">
                  {leads.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/servicios/${s.slug}/`}
                        className="group/link flex items-center justify-between gap-3 rounded-md py-2 font-gothic text-[0.95rem] font-semibold text-fg transition-colors hover:text-accent"
                      >
                        {s.title}
                        <ArrowRightIcon className="h-4 w-4 shrink-0 text-fg-subtle transition-all group-hover/link:translate-x-1 group-hover/link:text-accent" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
