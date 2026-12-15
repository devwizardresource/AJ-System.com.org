import { BrandLogo } from "@/components/brand/Brand";
import { AREA_FLOW } from "@/content/about";
import { area } from "@/content/areas";
import { cn } from "@/lib/asset";

/* Geometry (viewBox 0 0 440 440) */
const C = 220;
const R = 158; // ring radius
const R_FLOW = 116; // inner flow track
const R_HUB = 70;
const NODE = 27;
const r2 = (n: number) => Math.round(n * 100) / 100;
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [r2(C + r * Math.cos(a)), r2(C + r * Math.sin(a))] as const;
};
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = polar(from, r);
  const [x2, y2] = polar(to, r);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
};

/**
 * Original SVG (used once, in the #areas section of /nosotros/): the areas as coloured segments of a logo-like ring around
 * the brand mark, with a clockwise flow track that shows how a request moves
 * across areas. The 01–06 labels match the numbered area cards below it.
 * Decorative motion stops under prefers-reduced-motion (global CSS).
 */
export default function IntegrationRing({ className }: { className?: string }) {
  const nodes = AREA_FLOW.map((f, i) => {
    const a = area(f.areaId);
    const mid = -90 + i * 60;
    return { ...a, i, mid };
  });

  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[28rem]", className)}>
      <svg
        viewBox="0 0 440 440"
        className="h-full w-full overflow-visible"
        role="img"
        aria-labelledby="int-ring-title int-ring-desc"
      >
        <title id="int-ring-title">Cómo se integran las áreas de AJ System</title>
        <desc id="int-ring-desc">
          Anillo de segmentos de color alrededor del logotipo, numerados del 01 al 06 en el orden en que una solicitud
          recorre la compañía: Gerencia, Ingeniería, Logística, Soporte Técnico, Jurídica y Contabilidad. Una línea
          interior recorre las áreas en el sentido de las agujas del reloj y cada área se conecta con el centro.
        </desc>
        <defs>
          <radialGradient id="int-hub" cx="50%" cy="42%" r="60%">
            <stop offset="0" stopColor="#16214f" />
            <stop offset="1" stopColor="#070b1f" />
          </radialGradient>
          <linearGradient id="int-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1ccaed" />
            <stop offset=".5" stopColor="#3845c4" />
            <stop offset="1" stopColor="#c824e4" />
          </linearGradient>
        </defs>

        {/* Outer hairline + tick marks */}
        <circle cx={C} cy={C} r={R + 30} fill="none" className="stroke-border" strokeWidth={1} />
        {Array.from({ length: 72 }, (_, k) => {
          const [x1, y1] = polar(k * 5, R + 30);
          const [x2, y2] = polar(k * 5, R + (k % 6 === 0 ? 38 : 34));
          return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-border-strong" strokeWidth={1} />;
        })}

        {/* Spokes: every area connected to the hub */}
        {nodes.map((n) => {
          const [x1, y1] = polar(n.mid, R - NODE - 4);
          const [x2, y2] = polar(n.mid, R_HUB + 6);
          return (
            <line
              key={`s-${n.id}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={n.color}
              strokeOpacity={0.55}
              strokeWidth={1.4}
              strokeDasharray="3 5"
            />
          );
        })}

        {/* Flow track (animated dashes) */}
        <circle cx={C} cy={C} r={R_FLOW} fill="none" className="stroke-border" strokeWidth={8} opacity={0.5} />
        <circle
          cx={C}
          cy={C}
          r={R_FLOW}
          fill="none"
          stroke="url(#int-grad)"
          strokeWidth={2}
          strokeDasharray="6 10"
          strokeLinecap="round"
          style={{ animation: "dash 7s linear infinite" }}
        />
        {/* Direction chevrons at the boundaries between areas */}
        {nodes.map((n) => {
          const ang = n.mid + 30;
          const [x, y] = polar(ang, R_FLOW);
          return (
            <path
              key={`c-${n.id}`}
              d="M -4 -5 L 3 0 L -4 5"
              transform={`translate(${x} ${y}) rotate(${ang + 90})`}
              fill="none"
              stroke={n.color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
        {/* Travelling pulse */}
        <g className="animate-spin-slow" style={{ transformBox: "view-box", transformOrigin: `${C}px ${C}px` }}>
          <circle cx={C} cy={C - R_FLOW} r={5} fill="url(#int-grad)" />
          <circle cx={C} cy={C - R_FLOW} r={10} fill="none" stroke="url(#int-grad)" strokeOpacity={0.35} />
        </g>

        {/* Ring segments, one per area */}
        {nodes.map((n) => (
          <path
            key={`a-${n.id}`}
            d={arc(n.mid - 27, n.mid + 27, R)}
            fill="none"
            stroke={n.color}
            strokeWidth={12}
            strokeLinecap="butt"
          />
        ))}
        {/* Soft halo under the ring */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="url(#int-grad)" strokeWidth={26} opacity={0.07} />

        {/* Hub (dark plate so the logo reads in both themes) */}
        <circle cx={C} cy={C} r={R_HUB + 10} fill="none" stroke="url(#int-grad)" strokeWidth={1} opacity={0.6} />
        <circle cx={C} cy={C} r={R_HUB} fill="url(#int-hub)" />

        {/* Area nodes */}
        {nodes.map((n) => {
          const [x, y] = polar(n.mid, R);
          const [lx, ly] = polar(n.mid, R + 52);
          const { Icon } = n;
          return (
            <g key={`n-${n.id}`}>
              <circle cx={x} cy={y} r={NODE + 6} fill={n.color} opacity={0.14} />
              <circle cx={x} cy={y} r={NODE} className="fill-surface-solid" stroke={n.color} strokeWidth={2.5} />
              <Icon x={x - 12} y={y - 12} width={24} height={24} style={{ color: n.color }} />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-fg-muted font-tech"
                fontSize={13}
                fontWeight={700}
                letterSpacing="0.08em"
              >
                {String(n.i + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Brand mark at the centre */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 w-[24%] -translate-x-1/2 -translate-y-1/2">
        <BrandLogo size={140} glow sizes="(min-width: 1024px) 220px, 160px" className="h-auto w-full" />
      </div>
    </div>
  );
}
