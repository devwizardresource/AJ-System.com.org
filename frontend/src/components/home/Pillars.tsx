import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { PILLARS, type PillarId } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { servicesByPillar } from "@/content/services";
import CapabilityMarquee from "./parts/CapabilityMarquee";
import { PILLAR_TINT } from "./parts/pillar-style";

/** What each line covers (descriptive, no claims) */
const TAGS: Record<PillarId, string[]> = {
  equipos: ["Computadores", "Portátiles", "Todo en uno", "Impresoras", "Periféricos"],
  servicios: ["Alistamiento", "Instalación", "Mesa de ayuda", "Mantenimiento"],
  software: ["Licenciamiento", "Desarrollo", "Integración", "Tableros"],
};

export default function Pillars() {
  return (
    <Section id="lineas" aria-labelledby="lineas-title" className="overflow-hidden">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Líneas de negocio"
            title={
              <span id="lineas-title">
                Tres líneas de negocio, <span className="text-gradient">una sola operación integrada.</span>
              </span>
            }
            lead="Suministramos los equipos, los ponemos a funcionar y los conectamos con el software que necesita tu empresa. Todo coordinado por un mismo equipo."
          />
          <p className="max-w-xs font-tech text-[0.65rem] leading-relaxed font-semibold tracking-[0.14em] text-fg-subtle uppercase lg:text-right">
            Equipos <span className="text-accent">→</span> Servicios <span className="text-accent">→</span> Software
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PILLARS.map((p, i) => {
            const ph = photo(p.photo);
            const related = servicesByPillar(p.id);
            return (
              <Reveal as="li" key={p.id} delay={i * 110} className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
                <article className="group glass border-gradient relative flex h-full flex-col overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift focus-within:shadow-lift">
                  {/* Photo */}
                  <div className={`relative aspect-[16/10] overflow-hidden ${i === 2 ? "md:aspect-[21/9] lg:aspect-[16/10]" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoSrc(p.photo, "sm")}
                      alt={ph.alt}
                      width={720}
                      height={Math.round((720 * ph.h) / ph.w)}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 mix-blend-multiply opacity-40 transition-opacity duration-500 group-hover:opacity-20"
                      style={{ background: `linear-gradient(150deg, ${PILLAR_TINT[p.id]}, transparent 65%)` }}
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-[#050816]/15 to-transparent" />
                    <div aria-hidden className="absolute inset-0 bg-dots-tech opacity-30 mask-fade-b" />

                    <span className="absolute top-4 left-4 inline-flex items-baseline gap-1.5 rounded-full bg-[#050816]/55 px-2.5 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                      Línea <span className="text-xs">0{i + 1}</span>
                    </span>
                    <span className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                      <span className="font-gothic text-xs text-white/80">{ph.caption}</span>
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/95 shadow-lift ring-1 ring-white/40 transition-transform duration-500 group-hover:-rotate-6 dark:bg-[#0b1129]/90">
                        <p.Icon gradient className="h-7 w-7" />
                      </span>
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-bold text-fg">{p.name}</h3>
                    <p className="mt-3 leading-relaxed text-fg-muted">{p.description}</p>

                    <ul aria-label={`Alcance de ${p.name}`} className="mt-5 flex flex-wrap gap-2">
                      {TAGS[p.id].map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-border bg-surface-2/70 px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.12em] text-fg-muted uppercase"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    {related.length ? (
                      <div className="mt-6">
                        <p className="font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">
                          Servicios relacionados
                        </p>
                        <ul className="mt-3 divide-y divide-border border-t border-border">
                          {related.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/servicios/${s.slug}/`}
                                className="group/link flex items-center justify-between gap-3 rounded-md py-3 font-gothic text-[0.95rem] font-semibold text-fg transition-colors hover:text-accent"
                              >
                                <span>{s.title}</span>
                                <ArrowRightIcon className="h-4 w-4 shrink-0 text-fg-subtle transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:text-accent" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Footer pinned to the bottom so cards of different length still end aligned */}
                    <div className="mt-auto pt-6">
                      <Link
                        href={`/servicios/#linea-${p.id}`}
                        className="group/line inline-flex items-center gap-2 rounded-full border border-border bg-surface-solid/70 py-2 pr-3 pl-4 font-gothic text-sm font-semibold text-fg transition-colors hover:border-border-strong hover:text-accent"
                      >
                        <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: PILLAR_TINT[p.id] }} />
                        Ver la línea completa
                        <span className="sr-only">: {p.name}</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/line:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>

      <CapabilityMarquee className="mt-16 md:mt-20" />
    </Section>
  );
}
