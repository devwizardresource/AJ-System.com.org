import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { OBJECTIVES, VALUES } from "@/content/about";

/** Strategic objectives: qualitative, numbered, node-and-line motif. */
export function Objectives() {
  return (
    <Section id="objetivos" className="scroll-mt-14">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-40">
              <SectionHeading
                kicker="Objetivos estratégicos"
                title={
                  <>
                    Lo que nos <span className="text-gradient">proponemos</span>
                  </>
                }
                lead="Seis compromisos que orientan las decisiones de cada área y la forma en que medimos nuestro trabajo."
              />
            </div>
          </Reveal>

          <ol className="relative grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {OBJECTIVES.map(({ id, title, description, Icon }, i) => (
              <Reveal as="li" key={id} delay={(i % 2) * 100}>
                <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <span
                    aria-hidden
                    className="absolute top-0 left-6 h-px w-16 bg-gradient-brand transition-all duration-500 group-hover:w-32"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="border-gradient relative grid h-12 w-12 place-items-center rounded-xl bg-surface-solid">
                      <Icon gradient className="h-6 w-6" />
                    </span>
                    <span aria-hidden className="font-tech text-3xl font-bold text-fg/10 transition-colors duration-500 group-hover:text-fg/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-fg">{title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{description}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

/** Corporate values with custom icon tiles. */
export function Values() {
  const tints = ["#1ccaed", "#2f7bff", "#3845c4", "#7a3cf0", "#a43be8", "#c824e4"];
  return (
    <Section id="valores" tone="soft" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Valores corporativos"
            title={
              <>
                Cómo trabajamos, <span className="text-gradient">sin excepciones</span>
              </>
            }
            lead="Los principios que guían cada contrato, cada entrega y cada llamada de soporte."
          />
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(({ id, title, description, Icon }, i) => {
            const c = tints[i % tints.length];
            return (
              <Reveal as="li" key={id} delay={(i % 3) * 90}>
                <article className="group relative h-full rounded-3xl bg-surface p-7 shadow-soft ring-1 ring-border transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center gap-4">
                    <span className="relative grid h-14 w-14 shrink-0 place-items-center">
                      <span
                        aria-hidden
                        className="absolute inset-0 rotate-45 rounded-2xl opacity-15 transition-transform duration-700 group-hover:rotate-[135deg]"
                        style={{ background: c }}
                      />
                      <span
                        aria-hidden
                        className="absolute inset-1.5 rotate-45 rounded-xl border"
                        style={{ borderColor: `${c}66` }}
                      />
                      <Icon className="relative h-7 w-7" style={{ color: c }} />
                    </span>
                    <h3 className="font-display text-xl font-bold text-fg">{title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-fg-muted">{description}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
