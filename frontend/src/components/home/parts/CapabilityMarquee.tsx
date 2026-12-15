"use client";

import { useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

const ROW_A = [
  "Computadores de escritorio",
  "Portátiles",
  "Equipos todo en uno",
  "Impresoras",
  "Periféricos y accesorios",
  "Alistamiento de equipos",
  "Entrega e instalación en sitio",
  "Trazabilidad por serial",
];

const ROW_B = [
  "Licenciamiento de software",
  "Desarrollo a la medida",
  "Mesa de ayuda",
  "Mantenimiento preventivo y correctivo",
  "Integración de plataformas",
  "Tableros ejecutivos",
  "Automatización de procesos",
  "Gestión contractual",
];

function Row({ items, reverse = false, paused }: { items: string[]; reverse?: boolean; paused: boolean }) {
  const list = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
    >
      {items.map((label, i) => (
        <li
          key={label}
          className="glass inline-flex items-center gap-3 rounded-full px-4 py-2 font-gothic text-sm font-semibold whitespace-nowrap text-fg sm:px-5 sm:py-2.5 sm:text-base"
        >
          <span
            aria-hidden
            className="h-2 w-2 rounded-full"
            style={{ background: ["var(--brand-cyan)", "var(--brand-azure)", "var(--brand-violet)", "var(--brand-magenta)"][i % 4] }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group flex overflow-hidden mask-fade-x">
      <div
        className={cn(
          "flex w-max animate-marquee group-hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse] [animation-duration:52s]",
        )}
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

/**
 * Two counter-scrolling bands with what AJ System supplies and operates.
 * Pauses on hover and with a visible button (WCAG 2.2.2 — keyboard/touch users).
 */
export default function CapabilityMarquee({ className }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("flex flex-col gap-3 sm:gap-4", className)} aria-label="Capacidades de AJ System" role="region">
      <Row items={ROW_A} paused={paused} />
      <Row items={ROW_B} reverse paused={paused} />
      <div className="mx-auto flex w-full max-w-7xl justify-end px-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="glass inline-flex h-9 items-center gap-2 rounded-full px-3.5 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-muted uppercase transition-colors hover:border-border-strong hover:text-fg"
        >
          {paused ? <PlayIcon className="h-3 w-3" /> : <PauseIcon className="h-3 w-3" />}
          Pausar animación
        </button>
      </div>
    </div>
  );
}
