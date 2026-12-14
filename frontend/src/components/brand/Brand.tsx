import { useId } from "react";
import { LOGO } from "@/content/media";
import { cn } from "@/lib/asset";

/**
 * Official raster logo (transparent PNG/WebP, cleaned from the original).
 * `plate` puts it on a dark glowing disc so the silver "System" lettering keeps
 * contrast on the white theme.
 */
export function BrandLogo({
  size = 48,
  plate = false,
  glow = true,
  priority = false,
  className,
}: {
  size?: number;
  plate?: boolean;
  glow?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO.src()}
      alt={LOGO.alt}
      width={size}
      height={Math.round((size * LOGO.h) / LOGO.w)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("select-none", glow && "logo-glow", !plate && className)}
      draggable={false}
    />
  );
  if (!plate) return img;
  return (
    <span
      className={cn(
        "relative inline-grid place-items-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#16214f_0%,#070b1f_70%)] p-[6%] shadow-lift ring-1 ring-white/10",
        className,
      )}
    >
      {img}
    </span>
  );
}

/** Text wordmark in the tech font, "AJ" in brand gradient */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-tech font-bold tracking-[0.12em] text-fg", className)}>
      <span className="text-gradient">AJ</span> SYSTEM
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
