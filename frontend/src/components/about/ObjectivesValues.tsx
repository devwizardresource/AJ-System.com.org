import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { OBJECTIVES, VALUES } from "@/content/about";

/** Strategic objectives: qualitative, numbered, node-and-line motif. */
export function Objectives() {
  return (
    <Section id="objetivos" className="scroll-mt-14">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-40">
              <SectionHeading
                kicker="Objetivos estratégicos"
                title={
                  <>
                    Lo que nos <span className="text-gradient">proponemos</span>
                  </>
                }
                lead="Los compromisos que orientan nuestras decisiones y la forma en que evaluamos nuestro trabajo."
              />
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <p aria-hidden className="flex items-center gap-2 font-tech text-[0.65rem] tracking-[0.14em] text-fg-subtle uppercase sm:hidden">
              Desliza para ver más
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </p>
            {/* Mobile: horizontal snap rail · sm+: 2-column grid */}
            <ol className="relative -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {OBJECTIVES.map(({ id, title, description, Icon }, i) => (
                <Reveal as="li" key={id} delay={(i % 2) * 100} className="w-[80%] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
                  <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <span
                      aria-hidden
                      className="absolute top-0 left-6 h-px w-16 bg-gradient-brand transition-all duration-500 group-hover:w-32"
                    />
                    <div className="flex items-start justify-between gap-4">
                      <span className="border-gradient relative grid h-12 w-12 place-items-center rounded-xl bg-surface-solid">
                        <Icon gradient className="h-6 w-6" />
                      </span>
                      <span aria-hidden className="font-num text-3xl leading-none font-black text-fg/20 transition-colors duration-500 group-hover:text-accent">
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

        {/* Mobile: compact rows (icon beside text) · sm+: cards */}
        <ul className="mt-10 grid grid-cols-1 divide-y divide-border sm:mt-14 sm:grid-cols-2 sm:gap-5 sm:divide-y-0 lg:grid-cols-3">
          {VALUES.map(({ id, title, description, Icon }, i) => {
            const c = tints[i % tints.length];
            return (
              <Reveal as="li" key={id} delay={(i % 3) * 90}>
                <article className="group relative grid h-full grid-cols-[auto_1fr] content-start items-start gap-x-4 py-5 sm:items-center sm:rounded-3xl sm:bg-surface sm:p-7 sm:shadow-soft sm:ring-1 sm:ring-border sm:transition-all sm:duration-500 sm:hover:-translate-y-1 sm:hover:shadow-lift">
                  <span className="relative row-span-2 grid h-12 w-12 shrink-0 place-items-center sm:row-span-1 sm:h-14 sm:w-14">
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
                    <Icon className="relative h-6 w-6 sm:h-7 sm:w-7" style={{ color: c }} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-fg sm:text-xl">{title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-fg-muted sm:col-span-2 sm:mt-4 sm:text-base">
                    {description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
