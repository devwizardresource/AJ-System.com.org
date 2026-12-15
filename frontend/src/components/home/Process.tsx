import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";

const STEPS: { title: string; text: string; result: string }[] = [
  {
    title: "Diagnóstico",
    text: "Entendemos tu operación, el número de usuarios, el uso de los equipos y los tiempos que necesitas.",
    result: "Requerimiento claro",
  },
  {
    title: "Propuesta",
    text: "Diseñamos una solución con equipos, servicios y software ajustados a tu necesidad y presupuesto.",
    result: "Cotización formal",
  },
  {
    title: "Contratación",
    text: "Formalizamos el acuerdo con acompañamiento jurídico y contable, y definimos el cronograma.",
    result: "Plan y cronograma",
  },
  {
    title: "Suministro e implementación",
    text: "Recibimos, alistamos y configuramos los equipos; implementamos el software requerido.",
    result: "Equipos listos",
  },
  {
    title: "Entrega y puesta en marcha",
    text: "Entregamos e instalamos en tus sedes, verificamos el funcionamiento y acompañamos el arranque.",
    result: "Puestos operando",
  },
  {
    title: "Soporte y mejora",
    text: "Atendemos incidencias, gestionamos garantías y proponemos mejoras para tu infraestructura.",
    result: "Operación continua",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Home — "Cómo trabajamos" six-step methodology as a connected timeline. */
export default function Process() {
  return (
    <Section tone="soft" aria-labelledby="proceso-title" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-tech opacity-50 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Metodología"
            title={
              <span id="proceso-title">
                Cómo <span className="text-gradient">trabajamos</span>
              </span>
            }
            lead="Un proceso ordenado, con responsables claros en cada etapa, para que sepas siempre en qué punto está tu proyecto."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Connector lines */}
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-7 w-0.5 rounded-full bg-[linear-gradient(to_bottom,var(--brand-cyan),var(--brand-azure),var(--brand-indigo),var(--brand-violet),var(--brand-magenta))] lg:hidden"
          />
          <span
            aria-hidden
            className="absolute top-7 right-[calc(100%/12)] left-[calc(100%/12)] hidden h-0.5 rounded-full bg-gradient-brand lg:block"
          />
          <span
            aria-hidden
            className="absolute top-7 right-[calc(100%/12)] left-[calc(100%/12)] hidden h-0.5 animate-pulse rounded-full bg-gradient-brand blur-sm lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-6 lg:gap-5">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="relative lg:h-full">
                <div className="grid grid-cols-[3.5rem_1fr] gap-5 lg:h-full lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:gap-0">
                  <div className="flex lg:justify-center">
                    <span className="border-gradient relative grid h-14 w-14 place-items-center rounded-full bg-surface-solid shadow-soft">
                      <span
                        aria-hidden
                        className="absolute inset-0 animate-pulse-dot rounded-full"
                        style={{ animationDelay: `${i * 0.35}s` }}
                      />
                      <span className="text-gradient font-num text-2xl leading-none font-black">{pad(i + 1)}</span>
                    </span>
                  </div>
                  <div className="glass rounded-2xl p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:mt-6">
                    <h3 className="font-display text-base leading-snug font-bold text-fg">
                      <span className="sr-only">Paso {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.text}</p>
                    <p className="mt-4 font-tech text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                      Resultado
                    </p>
                    <p className="mt-1 font-gothic text-sm font-semibold text-accent">{s.result}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="font-gothic text-lg text-fg-muted">¿Listo para dar el primer paso? Cuéntanos qué necesita tu empresa.</p>
          <ButtonLink href="/contacto/" arrow>
            Iniciar diagnóstico
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
