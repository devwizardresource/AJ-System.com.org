import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/BrandIcons";
import { Container, IconTile, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { AREA_FLOW } from "@/content/about";
import { AREAS, area, type Area } from "@/content/areas";
import { photo } from "@/content/media";
import { SERVICES } from "@/content/services";
import { TEAM } from "@/content/team";
import { cn } from "@/lib/asset";
import AboutPhoto from "./AboutPhoto";
import IntegrationRing from "./IntegrationRing";
import LeaderAvatar from "./LeaderAvatar";

export default function AreasDeep() {
  return (
    <Section id="areas" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[48rem] bg-dots-tech opacity-40 mask-fade-b" />
      <Container>
        {/* Intro + integration graphic */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                kicker="Nuestras seis áreas"
                title={
                  <>
                    Seis áreas, <span className="text-gradient">un solo engranaje</span>
                  </>
                }
                lead="Cada solicitud recorre la compañía de forma ordenada. Las áreas comparten información y responsables, para que nada se pierda entre la propuesta y la operación."
              />
            </Reveal>
            <Reveal delay={100}>
              <ol className="mt-10 space-y-3">
                {AREA_FLOW.map((f, i) => {
                  const a = area(f.areaId);
                  return (
                    <li key={a.id}>
                      <a
                        href={`#area-${a.id}`}
                        className="group flex items-start gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-surface-2/70"
                      >
                        <span
                          className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl font-tech text-[0.7rem] font-bold text-white shadow-soft"
                          style={{ background: a.color }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 font-display font-semibold text-fg group-hover:text-accent">
                            {a.name}
                            <ArrowRightIcon className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-sm leading-relaxed text-fg-muted">{f.step}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-border-strong p-4 text-sm leading-relaxed text-fg-muted">
                <span aria-hidden className="mt-1 h-2 w-2 shrink-0 animate-pulse-dot rounded-full bg-brand-cyan" />
                Jurídica y Contabilidad acompañan cada etapa desde la firma del contrato, y Gerencia cierra el ciclo con
                seguimiento al cliente para iniciar el siguiente con mejoras.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <IntegrationRing />
          </Reveal>
        </div>

        {/* One rich block per area */}
        <div className="mt-24 space-y-20 md:mt-32 md:space-y-28">
          {AREAS.map((a, i) => (
            <AreaBlock key={a.id} a={a} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function AreaBlock({ a, index }: { a: Area; index: number }) {
  const leader = TEAM.find((t) => t.areaId === a.id);
  const leads = SERVICES.filter((s) => s.areaId === a.id);
  const supports = SERVICES.filter((s) => s.supportAreas.includes(a.id));
  const reversed = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const p = photo(a.photo);

  return (
    <article id={`area-${a.id}`} aria-labelledby={`area-${a.id}-title`} className="scroll-mt-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Photo */}
        <Reveal className={cn("lg:col-span-5", reversed && "lg:order-2")}>
          <figure className="group relative">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[2rem] opacity-30 blur-2xl"
              style={{ background: `linear-gradient(135deg, ${a.color}, transparent 70%)` }}
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
              <AboutPhoto slug={a.photo} className="transition-transform duration-[1.2s] group-hover:scale-105" />
              {/* Duotone wash in the area colour */}
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-multiply"
                style={{ background: `linear-gradient(160deg, transparent 35%, ${a.color}55 100%)` }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-20 mix-blend-overlay" />
              <span
                aria-hidden
                className="absolute top-4 left-5 font-tech text-6xl font-bold text-white/25 sm:text-7xl"
              >
                {num}
              </span>
              <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <span className="font-gothic text-sm text-white/90">{p.caption}</span>
                <span
                  className="rounded-full px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.18em] text-white uppercase"
                  style={{ background: `${a.color}cc` }}
                >
                  {a.short}
                </span>
              </figcaption>
            </div>
            {/* Floating icon tile */}
            <div
              className={cn(
                "glass absolute -bottom-6 hidden items-center gap-3 rounded-2xl p-3 pr-5 shadow-lift sm:flex",
                reversed ? "-left-4" : "-right-4",
              )}
            >
              <IconTile color={a.color} size="md">
                <a.Icon className="h-6 w-6" />
              </IconTile>
              <span className="font-tech text-[0.62rem] leading-tight font-semibold tracking-[0.18em] text-fg-muted uppercase">
                Área {num}
                <br />
                <span className="text-fg">{a.name}</span>
              </span>
            </div>
          </figure>
        </Reveal>

        {/* Content */}
        <div className={cn("lg:col-span-7", reversed && "lg:order-1")}>
          <Reveal delay={80}>
            <div className="flex items-center gap-4">
              <IconTile color={a.color} size="lg">
                <a.Icon className="h-8 w-8" />
              </IconTile>
              <div>
                <p className="kicker">Área {num}</p>
                <h3 id={`area-${a.id}-title`} className="mt-1 font-display text-3xl font-bold text-fg sm:text-4xl">
                  {a.name}
                </h3>
              </div>
            </div>
            <p className="mt-6 font-gothic text-xl leading-snug text-fg">{a.tagline}</p>
            <p className="mt-3 leading-relaxed text-fg-muted">{a.description}</p>

            <h4 className="sr-only">Capacidades</h4>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {a.capabilities.map((c) => (
                <li key={c} className="glass flex items-center gap-3 rounded-xl px-4 py-3">
                  <span
                    aria-hidden
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ background: `${a.color}22`, color: a.color }}
                  >
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-fg">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {/* Leader */}
              {leader ? (
                <a
                  href={`#lider-${leader.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors duration-300 hover:border-border-strong"
                >
                  <LeaderAvatar leader={leader} size="sm" />
                  <span className="min-w-0">
                    <span className="block font-tech text-[0.6rem] font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                      Lidera el área
                    </span>
                    <span className="block truncate font-display font-semibold text-fg group-hover:text-accent">
                      {leader.name}
                    </span>
                    <span className="block truncate text-sm text-fg-muted">{leader.role}</span>
                  </span>
                </a>
              ) : null}

              {/* Services led */}
              {leads.length > 0 ? (
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <h4 className="font-tech text-[0.6rem] font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                    Servicios que lidera
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {leads.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/servicios/${s.slug}/`}
                          className="group inline-flex items-start gap-2 text-sm leading-snug font-medium text-fg hover:text-accent"
                        >
                          <ArrowRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5" />
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {supports.length > 0 ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 font-tech text-[0.6rem] font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                  También participa en
                </span>
                {supports.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/servicios/${s.slug}/`}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-fg-muted transition-colors duration-300 hover:border-border-strong hover:text-fg"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </article>
  );
}
