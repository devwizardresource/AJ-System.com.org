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

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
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
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

/** Two counter-scrolling bands with what AJ System supplies and operates. */
export default function CapabilityMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:gap-4", className)} aria-label="Capacidades de AJ System" role="region">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
