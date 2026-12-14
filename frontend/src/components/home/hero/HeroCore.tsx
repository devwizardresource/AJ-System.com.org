import { BrandRing } from "@/components/brand/Brand";
import { PILLARS } from "@/content/areas";
import { cn } from "@/lib/asset";
import LogoCore from "../parts/LogoCore";

/** Chip placement around the core (desktop/tablet) */
const CHIP_POS = [
  "left-[-6%] top-[10%] sm:left-[-10%]",
  "right-[-8%] top-[46%] sm:right-[-14%]",
  "bottom-[6%] left-[2%] sm:left-[-4%]",
] as const;

/**
 * The official logo as the glowing "core" of the hero, wrapped by orbiting
 * rings and nodes, with floating glass chips for the three business lines.
 * Purely presentational (server component, CSS animations only).
 */
export default function HeroCore({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      {/* outer dashed orbit with travelling nodes */}
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 h-full w-full animate-spin-slower">
        <circle cx="100" cy="100" r="97" fill="none" stroke="var(--border-strong)" strokeWidth=".6" strokeDasharray="1.5 4" />
        <circle cx="100" cy="3" r="3" fill="var(--brand-cyan)" />
        <circle cx="184" cy="148.5" r="2.4" fill="var(--brand-violet)" />
        <circle cx="16" cy="148.5" r="2" fill="var(--brand-magenta)" />
      </svg>

      {/* middle orbit: brand ring echoing the logo */}
      <BrandRing spin strokeWidth={3} className="absolute inset-[9%] h-[82%] w-[82%] opacity-90" />

      {/* inner orbit with tick marks */}
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-[17%] h-[66%] w-[66%] animate-spin-slow">
        <circle cx="100" cy="100" r="98" fill="none" stroke="url(#ajs-grad-h)" strokeWidth=".8" opacity=".55" />
        {Array.from({ length: 24 }, (_, i) => (
          <line
            key={i}
            x1="100"
            y1="3"
            x2="100"
            y2={i % 6 === 0 ? 11 : 7}
            stroke="var(--fg-subtle)"
            strokeWidth={i % 6 === 0 ? 1.2 : 0.6}
            opacity=".6"
            transform={`rotate(${i * 15} 100 100)`}
          />
        ))}
      </svg>

      {/* connector lines from chips to the core (static, decorative) */}
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 hidden h-full w-full sm:block">
        <g fill="none" strokeWidth=".5" strokeDasharray="2 3" stroke="var(--border-strong)">
          <path d="M28 34 Q60 60 76 76" />
          <path d="M176 100 Q150 100 128 100" />
          <path d="M40 176 Q62 150 78 126" />
        </g>
      </svg>

      {/* the core */}
      <div className="absolute inset-[24%] animate-float">
        <LogoCore priority className="h-full w-full" />
      </div>

      {/* business line chips */}
      <ul aria-label="Líneas de negocio" className="hidden sm:block">
        {PILLARS.map((p, i) => (
          <li
            key={p.id}
            className={cn("absolute animate-float", CHIP_POS[i])}
            style={{ animationDelay: `${-i * 2.3}s`, animationDuration: `${7 + i}s` }}
          >
            <span className="glass border-gradient flex items-center gap-2.5 rounded-2xl py-2 pr-4 pl-2 shadow-soft">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface-solid">
                <p.Icon gradient className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-tech text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle">
                  Línea 0{i + 1}
                </span>
                <span className="font-gothic text-sm font-semibold whitespace-nowrap text-fg">{p.name}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
