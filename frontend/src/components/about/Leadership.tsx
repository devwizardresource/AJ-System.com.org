import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { area } from "@/content/areas";
import { TEAM } from "@/content/team";
import LeaderAvatar from "./LeaderAvatar";

/** Leadership team: one leader per area, linked to the area they direct. */
export default function Leadership() {
  return (
    <Section id="liderazgo" tone="soft" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-dots-tech opacity-40 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            kicker="Equipo directivo"
            title={
              <>
                Las personas que <span className="text-gradient">lideran cada área</span>
              </>
            }
            lead="Un líder por área, con responsabilidades claras y una mesa directiva que toma decisiones con la información de toda la compañía."
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((l, i) => {
            const a = area(l.areaId);
            return (
              <Reveal as="li" key={l.id} delay={(i % 3) * 90}>
                <article
                  id={`lider-${l.id}`}
                  aria-labelledby={`lider-${l.id}-name`}
                  className="glass group relative flex h-full scroll-mt-14 flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7"
                >
                  {/* Area colour accent */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ background: `linear-gradient(90deg, ${a.color}, transparent)` }}
                  />
                  <span
                    aria-hidden
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-15 blur-2xl transition-opacity duration-700 group-hover:opacity-30"
                    style={{ background: a.color }}
                  />

                  <div className="relative flex items-center gap-5">
                    <LeaderAvatar leader={l} size="md" />
                    <div className="min-w-0">
                      <h3 id={`lider-${l.id}-name`} className="font-display text-xl font-bold text-fg">
                        {l.name}
                      </h3>
                      <p className="mt-0.5 font-gothic text-fg-muted">{l.role}</p>
                      <a
                        href={`#area-${a.id}`}
                        className="mt-2 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-muted uppercase transition-colors duration-300 hover:border-border-strong hover:text-fg"
                        aria-label={`Ver el área de ${a.name}`}
                      >
                        <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: a.color }} />
                        {a.name}
                      </a>
                    </div>
                  </div>

                  <p className="relative mt-5 leading-relaxed text-fg-muted">{l.bio}</p>

                  {l.competencies.length > 0 ? (
                    <div className="relative mt-auto pt-5">
                      <h4 className="font-tech text-[0.6rem] font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                        Competencias
                      </h4>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {l.competencies.map((c) => (
                          <li
                            key={c}
                            className="rounded-lg px-2.5 py-1 text-xs font-medium text-fg"
                            style={{ background: `color-mix(in srgb, ${a.color} 12%, transparent)` }}
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
