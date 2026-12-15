import { useId } from "react";
import { LOGO } from "@/content/media";
import { cn } from "@/lib/asset";

/**
 * Official raster logo (transparent WebP, cleaned from the original).
 * Served responsively (96/192/384/900 w variants) — `sizes` defaults to `${size}px`;
 * pass a wider `sizes` when CSS renders it larger than `size`.
 * `plate` puts it on a dark glowing disc so the silver "System" lettering keeps
 * contrast on the white theme (size the plate with `className`, e.g. "h-12 w-12").
 * `priority` only makes it eager: the page's LCP photo is the one that gets
 * fetchPriority="high" (pass `highPriority` only when the logo IS the LCP).
 */
export function BrandLogo({
  size = 48,
  sizes,
  plate = false,
  glow = true,
  priority = false,
  highPriority = false,
  className,
}: {
  size?: number;
  sizes?: string;
  plate?: boolean;
  glow?: boolean;
  priority?: boolean;
  highPriority?: boolean;
  className?: string;
}) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO.src()}
      srcSet={LOGO.srcSet()}
      sizes={sizes ?? `${size}px`}
      alt={LOGO.alt}
      width={size}
      height={Math.round((size * LOGO.h) / LOGO.w)}
      loading={priority || highPriority ? "eager" : "lazy"}
      fetchPriority={highPriority ? "high" : undefined}
      decoding="async"
      className={cn("select-none", glow && "logo-glow", plate ? "h-full w-full object-contain" : className)}
      draggable={false}
    />
  );
  if (!plate) return img;
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#16214f_0%,#070b1f_70%)] p-[6%] shadow-lift ring-1 ring-white/10",
        className,
      )}
    >
      {img}
    </span>
  );
}

/**
 * Text wordmark in the tech font (Tektur), "AJ" in the brand text gradient.
 * Tektur is already wide, so tracking stays moderate; leading-none keeps it
 * vertically centred next to the round logo.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.4em] font-tech leading-none font-bold tracking-[0.08em] whitespace-nowrap text-fg", className)}>
      <span className="text-gradient font-black">AJ</span>{" "}
      <span>SYSTEM</span>
    </span>
  );
}

/**
 * Vector ring inspired by the logo: four arc segments + bevel caps.
 * Decorative; scales crisply (used in diagrams, hero orbit, loaders).
 */
export function BrandRing({
  className,
  strokeWidth = 6,
  spin = false,
}: {
  className?: string;
  strokeWidth?: number;
  spin?: boolean;
}) {
  const gid = `ring-g-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const r = 50 - strokeWidth;
  const C = 2 * Math.PI * r;
  const seg = (from: number, to: number) => ({
    strokeDasharray: `${((to - from) / 360) * C} ${C}`,
    strokeDashoffset: `${-(from / 360) * C}`,
  });
  return (
    <svg viewBox="0 0 100 100" className={cn(spin && "animate-spin-slow", className)} aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1ccaed" />
          <stop offset=".5" stopColor="#3845c4" />
          <stop offset="1" stopColor="#c824e4" />
        </linearGradient>
      </defs>
      <g transform="rotate(-90 50 50)" fill="none" stroke={`url(#${gid})`} strokeLinecap="butt">
        <circle cx="50" cy="50" r={r} strokeWidth={strokeWidth * 0.45} opacity=".55" />
        <circle cx="50" cy="50" r={r} strokeWidth={strokeWidth} style={seg(8, 62)} />
        <circle cx="50" cy="50" r={r} strokeWidth={strokeWidth} style={seg(96, 150)} />
        <circle cx="50" cy="50" r={r} strokeWidth={strokeWidth} style={seg(186, 246)} />
        <circle cx="50" cy="50" r={r} strokeWidth={strokeWidth} style={seg(282, 338)} />
      </g>
    </svg>
  );
}
