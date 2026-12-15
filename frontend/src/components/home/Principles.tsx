import type { ReactNode } from "react";
import { PILLARS } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { SITE } from "@/lib/site";
import { CheckIcon, ShieldCheckIcon } from "@/components/icons/BrandIcons";
import { BrandRing } from "@/components/brand/Brand";
import { Container, Kicker, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { PILLAR_HEX } from "./parts/pillar-style";

/* ------------------------------------------------------------------ */
/* Animated illustrations (CSS animations → disabled by reduced motion) */
/* ------------------------------------------------------------------ */
const C = { cyan: "#1ccaed", azure: "#2f7bff", indigo: "#3845c4", violet: "#7a3cf0", purple: "#a43be8", magenta: "#c824e4" };
const spinSelf = "origin-center [transform-box:fill-box]";
const flow = "animate-[dash_9s_linear_infinite]";

function Grad({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="20" y1="10" x2="180" y2="130" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={C.cyan} />
        <stop offset=".5" stopColor={C.indigo} />
        <stop offset="1" stopColor={C.magenta} />
      </linearGradient>
    </defs>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" fill="none" aria-hidden focusable="false">
      {children}
    </svg>
  );
}

/** Excelencia operativa — target with precision orbit and check */
function IlluExcellence() {
  return (
    <Frame>
      <Grad id="pr-g1" />
      <circle cx="100" cy="70" r="54" className="text-border-strong" stroke="currentColor" strokeDasharray="2 6" />
      <circle cx="100" cy="70" r="40" stroke="url(#pr-g1)" strokeWidth="1.5" opacity=".35" />
      <g className={`${spinSelf} animate-spin-slow`}>
        <circle cx="100" cy="70" r="40" stroke="url(#pr-g1)" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 191" />
        <circle cx="140" cy="70" r="4" fill={C.cyan} />
      </g>
      <g className={`${spinSelf} animate-spin-slower`}>
        <circle cx="100" cy="70" r="54" stroke={C.violet} strokeWidth="2" strokeLinecap="round" strokeDasharray="22 317" />
      </g>
      <circle cx="100" cy="70" r="24" fill="url(#pr-g1)" opacity=".12" />
      <circle cx="100" cy="70" r="24" stroke="url(#pr-g1)" strokeWidth="2" />
      <path d="m90 70 7 7 14-15" stroke="url(#pr-g1)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* ascending bars */}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={18 + i * 9}
          y={112 - (i + 1) * 12}
          width="5"
          height={(i + 1) * 12}
          rx="2"
          fill="url(#pr-g1)"
          className="animate-pulse"
          style={{ animationDelay: `${i * 300}ms` }}
        />
      ))}
      <path d="M160 34h22M160 42h14" stroke="currentColor" className="text-border-strong" strokeWidth="2" strokeLinecap="round" />
    </Frame>
  );
}

/** Integración de capacidades — the three business lines feeding one hub */
function IlluIntegration() {
  const nodes = PILLARS.map((p, i) => {
    const ang = (-90 + i * 120) * (Math.PI / 180);
    return { color: PILLAR_HEX[p.id], x: 100 + Math.cos(ang) * 66, y: 72 + Math.sin(ang) * 48 };
  });
  return (
    <Frame>
      <Grad id="pr-g2" />
      <ellipse cx="100" cy="72" rx="66" ry="48" className="text-border-strong" stroke="currentColor" strokeDasharray="2 5" />
      {/* triangle linking the three lines */}
      <path
        d={`M${nodes[0].x} ${nodes[0].y}L${nodes[1].x} ${nodes[1].y}L${nodes[2].x} ${nodes[2].y}Z`}
        stroke="url(#pr-g2)"
        strokeWidth="1.2"
        opacity=".45"
      />
      {nodes.map((n, i) => (
        <line
          key={`l${i}`}
          x1="100"
          y1="72"
          x2={n.x}
          y2={n.y}
          stroke={n.color}
          strokeWidth="1.6"
          strokeDasharray="4 6"
          className={flow}
          style={{ animationDelay: `${i * -1.2}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r="13" fill={n.color} opacity=".14" />
          <circle cx={n.x} cy={n.y} r="7" fill={n.color} className="animate-pulse" style={{ animationDelay: `${i * 250}ms` }} />
        </g>
      ))}
      <g className={`${spinSelf} animate-spin-slow`}>
        <circle cx="100" cy="72" r="22" stroke="url(#pr-g2)" strokeWidth="2" strokeDasharray="10 6" />
      </g>
      <circle cx="100" cy="72" r="15" fill="url(#pr-g2)" />
      <text x="100" y="76" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" fontFamily="var(--font-tektur), sans-serif">
        AJ
      </text>
    </Frame>
  );
}

/** Cercanía con el cliente — two people linked by a live conversation arc */
function IlluCloseness() {
  const person = (x: number, color: string) => (
    <g>
      <circle cx={x} cy="70" r="11" stroke={color} strokeWidth="2.2" />
      <path d={`M${x - 20} 112c2-15 10-22 20-22s18 7 20 22`} stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
  return (
    <Frame>
      <Grad id="pr-g3" />
      <path d="M20 118h160" stroke="currentColor" className="text-border-strong" strokeDasharray="2 5" />
      {person(48, C.cyan)}
      {person(152, C.magenta)}
      <path d="M62 56C78 22 122 22 138 56" stroke="url(#pr-g3)" strokeWidth="1.2" opacity=".35" />
      <path d="M62 56C78 22 122 22 138 56" stroke="url(#pr-g3)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 6" className={flow} />
      <g className="animate-float">
        <rect x="80" y="62" width="40" height="24" rx="12" fill="url(#pr-g3)" opacity=".14" />
        <rect x="80" y="62" width="40" height="24" rx="12" stroke="url(#pr-g3)" strokeWidth="1.8" />
        <path d="m94 86-4 8 10-8" fill="none" stroke={C.indigo} strokeWidth="1.8" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={91 + i * 9} cy="74" r="2.6" fill={[C.cyan, C.indigo, C.magenta][i]} className="animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
        ))}
      </g>
    </Frame>
  );
}

/** Confianza y cumplimiento — shield, compliance checklist, protective orbit */
function IlluTrust() {
  return (
    <Frame>
      <Grad id="pr-g4" />
      <g className={`${spinSelf} animate-spin-slower`}>
        <circle cx="100" cy="70" r="56" stroke="url(#pr-g4)" strokeWidth="1.6" strokeDasharray="3 8" strokeLinecap="round" />
        <circle cx="100" cy="14" r="4" fill={C.violet} />
        <circle cx="100" cy="127" r="3" fill={C.cyan} />
      </g>
      <path d="M100 26 132 38v26c0 22-14 38-32 46-18-8-32-24-32-46V38z" fill="url(#pr-g4)" opacity=".1" />
      <path d="M100 26 132 38v26c0 22-14 38-32 46-18-8-32-24-32-46V38z" stroke="url(#pr-g4)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="m87 68 9 9 18-20" stroke="url(#pr-g4)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* checklist */}
      <g transform="translate(150 44)">
        {[0, 1, 2].map((i) => (
          <g key={i} className="animate-pulse" style={{ animationDelay: `${i * 350}ms` }}>
            <rect x="0" y={i * 14} width="8" height="8" rx="2" stroke={C.indigo} strokeWidth="1.4" />
            <path d={`M10 ${i * 14 + 4}h22`} stroke="currentColor" className="text-border-strong" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g transform="translate(18 50)">
        <rect width="30" height="38" rx="4" stroke="currentColor" className="text-border-strong" strokeWidth="1.6" />
        <path d="M7 11h16M7 18h16M7 25h10" stroke={C.cyan} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const PRINCIPLES = [
  {
    title: "Excelencia operativa",
    text: "Procesos claros en cada etapa —recepción, alistamiento, entrega e instalación— para cumplir lo acordado con calidad y orden.",
    Illu: IlluExcellence,
  },
  {
    title: "Integración de capacidades",
    text: "Suministro, servicios y software en una misma propuesta, coordinados por un solo equipo alrededor de tu proyecto.",
    Illu: IlluIntegration,
  },
  {
    title: "Cercanía con el cliente",
    text: "Escuchamos tu necesidad real, te acompañamos durante todo el proceso y mantenemos una comunicación directa y oportuna.",
    Illu: IlluCloseness,
  },
  {
    title: "Confianza y cumplimiento",
    text: "Transparencia comercial, respaldo jurídico y contable, y responsabilidad con los compromisos y la información de tu empresa.",
    Illu: IlluTrust,
  },
];

const REASONS = [
  {
    title: "Un solo interlocutor",
    text: "Un mismo equipo coordina tu proyecto de principio a fin: no tienes que gestionar varios proveedores.",
  },
  { title: "Equipos, servicios y software", text: "Una misma propuesta para dotar, implementar y sostener tu tecnología." },
  { title: "Entrega e instalación en sitio", text: "Por lotes o puesto a puesto, con los equipos configurados y listos para operar." },
  { title: "Trazabilidad por serial", text: "Control de los equipos desde la recepción en bodega hasta la entrega final." },
  { title: "Acompañamiento jurídico y contable", text: "Soporte en la contratación, la documentación y la facturación del proyecto." },
  { title: "Garantías gestionadas por nosotros", text: "Tramitamos ante el fabricante y hacemos seguimiento hasta la solución." },
  { title: "Soporte después de la entrega", text: "Atención técnica, mantenimiento y mejora continua de tu infraestructura." },
  { title: "Respuesta ágil", text: `Respondemos las solicitudes comerciales en un tiempo estimado de ${SITE.responseTime}.` },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Home — four guiding principles + "Por qué elegirnos" differentiators. */
export default function Principles() {
  const ph = photo("recepcion-estibas-equipo");
  return (
    <Section aria-labelledby="principios-title" className="overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Nuestros principios"
            title={
              <span id="principios-title">
                Lo que hacemos nos define, pero <span className="text-gradient">cómo lo hacemos</span> nos diferencia.
              </span>
            }
            lead="Cuatro principios guían nuestro trabajo y respaldan cada relación y resultado."
          />
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ title, text, Illu }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="h-full">
              <article className="glass border-gradient group grid h-full grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 rounded-3xl p-4 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:flex sm:flex-col sm:gap-0 sm:p-6">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface-2/60 sm:aspect-[10/7] sm:w-full">
                  <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-60 [background-size:22px_22px]" />
                  <div className="relative h-full w-full p-1 sm:p-2">
                    <Illu />
                  </div>
                </div>
                <div>
                  <p className="font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-subtle sm:mt-6">
                    PRINCIPIO <span className="text-accent">{pad(i + 1)}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-fg sm:mt-2">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* Por qué elegirnos */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <BrandRing
                spin
                strokeWidth={3}
                className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 opacity-50 sm:h-52 sm:w-52"
              />
              <div className="border-gradient relative overflow-hidden rounded-[2rem] shadow-lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoSrc(ph.slug)}
                  alt={ph.alt}
                  width={ph.w}
                  height={ph.h}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(5,8,22,0.85)),linear-gradient(135deg,rgba(28,202,237,0.18),transparent_50%,rgba(200,36,228,0.22))]"
                />
                <p className="absolute inset-x-0 bottom-0 p-6 font-gothic text-sm font-semibold text-white">{ph.caption}</p>
              </div>
              <div className="glass absolute -right-3 -bottom-6 flex items-center gap-3 rounded-2xl p-3.5 pr-5 shadow-lift sm:-right-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-cta text-white">
                  <ShieldCheckIcon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block font-gothic text-sm font-bold text-fg">Verificación por serial</span>
                  <span className="block font-gothic text-xs text-fg-muted">en cada recepción y entrega</span>
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <Kicker>Por qué elegirnos</Kicker>
              <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-fg sm:text-3xl">
                Un aliado que integra tecnología, operación y gestión
              </h3>
              <p className="mt-4 font-gothic text-lg leading-relaxed text-fg-muted">
                No solo vendemos equipos: acompañamos todo el ciclo, desde la definición de la necesidad hasta el soporte
                posterior.
              </p>
            </Reveal>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {REASONS.map((r, i) => (
                <Reveal as="li" key={r.title} delay={(i % 2) * 80} className="flex gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-cta text-white shadow-soft">
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  <span>
                    <span className="block font-gothic text-[0.95rem] font-semibold text-fg">{r.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-fg-muted">{r.text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
