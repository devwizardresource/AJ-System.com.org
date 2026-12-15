import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/BrandIcons";
import { Container, IconTile, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { AREA_FLOW } from "@/content/about";
import { area, type Area } from "@/content/areas";
import { SERVICES } from "@/content/services";
import { areaResponsible, VERIFIED_TEAM } from "@/content/team";
import IntegrationRing from "./IntegrationRing";
import LeaderAvatar from "./LeaderAvatar";

/**
 * THE canonical presentation of the six areas on /nosotros/ (nowhere else on
 * the page lists them): integration ring + one compact card per area with its
 * capabilities, the person/role responsible and the services it leads.
 * Mobile: horizontal snap rail · md: 2 columns · lg: 3×2 grid.
 */
export default function AreasOverview() {
  return (
    <Section id="areas" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[40rem] bg-dots-tech opacity-40 mask-fade-b" />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                kicker="Cómo nos organizamos"
                title={
                  <>
                    Seis áreas, <span className="text-gradient">un solo engranaje</span>
                  </>
                }
                lead="Cada solicitud recorre la compañía en orden, de la propuesta a la operación. Las áreas comparten información y cada una tiene un responsable con funciones claras."
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-dashed border-border-strong p-4 text-sm leading-relaxed text-fg-muted">
                <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 animate-pulse-dot rounded-full bg-brand-cyan" />
                Jurídica y Contabilidad acompañan cada etapa desde la firma del contrato, y Gerencia cierra el ciclo con
                seguimiento al cliente para iniciar el siguiente con mejoras.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-5">
            <IntegrationRing />
          </Reveal>
        </div>

        {/* Legacy anchor: /nosotros/#liderazgo now lands on the area cards */}
        <h3 id="liderazgo" className="sr-only scroll-mt-40">
          {VERIFIED_TEAM.length > 0 ? "Áreas y equipo directivo" : "Áreas y responsables"}
        </h3>
        <p aria-hidden className="mt-12 flex items-center gap-2 font-tech text-[0.65rem] tracking-[0.14em] text-fg-subtle uppercase md:hidden">
          Desliza para ver cada área
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </p>
        <ol className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-5 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:mt-14 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {AREA_FLOW.map((f, i) => (
            <AreaCard key={f.areaId} a={area(f.areaId)} step={f.step} index={i} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function AreaCard({ a, step, index }: { a: Area; step: string; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const resp = areaResponsible(a.id);
  const leads = SERVICES.filter((s) => s.areaId === a.id);
  const services = (leads.length > 0 ? leads : SERVICES.filter((s) => s.supportAreas.includes(a.id))).slice(0, 3);
  const tint = (pct: number) => `color-mix(in srgb, ${a.color} ${pct}%, transparent)`;

  return (
    <li
      id={`area-${a.id}`}
      className="w-[86%] max-w-[23rem] shrink-0 snap-start scroll-mt-40 md:w-auto md:max-w-none"
    >
      <Reveal delay={(index % 3) * 80} className="h-full">
        <article
          aria-labelledby={`area-${a.id}-title`}
          className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-shadow duration-500 hover:shadow-lift sm:p-6"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: `linear-gradient(90deg, ${a.color}, transparent 85%)` }}
          />
          <span
            aria-hidden
            className="absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-15 blur-2xl transition-opacity duration-700 group-hover:opacity-30"
            style={{ background: a.color }}
          />

          {/* Header */}
          <div className="relative flex items-start gap-4">
            <IconTile color={a.color} size="md">
              <a.Icon className="h-6 w-6" />
            </IconTile>
            <div className="min-w-0 flex-1">
              <h3 id={`area-${a.id}-title`} className="font-display text-xl leading-tight font-bold text-fg">
                <span className="sr-only">Área {num}: </span>
                {a.name}
              </h3>
              <p className="mt-1 text-sm leading-snug text-fg-muted">{a.tagline}</p>
            </div>
            <span aria-hidden className="font-num text-3xl leading-none font-black" style={{ color: a.color }}>
              {num}
            </span>
          </div>

          <p className="relative mt-4 text-[0.95rem] leading-relaxed text-fg">{step}</p>

          {/* Capabilities */}
          <h4 className="sr-only">Capacidades</h4>
          <ul className="relative mt-4 grid grid-cols-2 gap-2">
            {a.capabilities.map((c) => (
              <li
                key={c}
                className="flex items-start gap-1.5 rounded-lg px-2.5 py-2 text-xs leading-snug font-medium text-fg"
                style={{ background: tint(10) }}
              >
                <CheckIcon aria-hidden className="mt-px h-3 w-3 shrink-0" style={{ color: a.color }} />
                {c}
              </li>
            ))}
          </ul>

          {/* Responsible */}
          <div className="relative mt-5 border-t border-border pt-4">
            <h4 className="font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
              Responsable
            </h4>
            <div className="mt-2 flex items-center gap-3">
              {resp.leader ? <LeaderAvatar leader={resp.leader} size="sm" /> : null}
              <div className="min-w-0">
                <p className="font-display font-semibold text-fg">{resp.leader ? resp.leader.name : resp.title}</p>
                {resp.leader ? <p className="text-sm text-fg-muted">{resp.title}</p> : null}
              </div>
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={`Competencias de ${resp.title}`}>
              {resp.competencies.map((c) => (
                <li key={c} className="rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] text-fg-muted">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          {services.length > 0 ? (
            <div className="relative mt-auto pt-5">
              <h4 className="font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
                {leads.length > 0 ? "Servicios que lidera" : "Participa en"}
              </h4>
              <ul className="mt-2 space-y-1.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/servicios/${s.slug}/`}
                      className="group/link inline-flex items-start gap-2 text-sm leading-snug font-medium text-fg hover:text-accent"
                    >
                      <ArrowRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-300 group-hover/link:translate-x-0.5" />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </article>
      </Reveal>
    </li>
  );
}
