import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";
import { LogisticaIcon, ShieldCheckIcon, type IconProps } from "@/components/icons/BrandIcons";
import HeroCore from "./hero/HeroCore";
import { HeroBackdrop, HeroControls, HeroSlideshowProvider } from "./hero/HeroSlideshow";

/** Facts that are true by definition of how the company works (no invented metrics). */
type Fact =
  | { value: string; label: string }
  | { tag: string; Icon: (p: IconProps) => React.ReactElement; label: string };

const FACTS: Fact[] = [
  { value: "03", label: "líneas de negocio: equipos, servicios y software" },
  { value: "01", label: "solo interlocutor para todo tu proyecto" },
  { tag: "En sitio", Icon: LogisticaIcon, label: "Entrega e instalación por lotes o puesto a puesto" },
  { tag: "Por serial", Icon: ShieldCheckIcon, label: "Trazabilidad de cada equipo, de la bodega al puesto" },
];

/** Keyframes used by the slide progress indicator (hoisted & deduped by React). */
const HERO_CSS = "@keyframes ajs-hero-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}";

export default function Hero() {
  return (
    <HeroSlideshowProvider>
      <style href="ajs-home-hero" precedence="default">
        {HERO_CSS}
      </style>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-18"
      >
        <HeroBackdrop />

        <Container className="flex flex-1 items-center py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 w-full items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Copy */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="animate-fade-up">
                <Kicker>Tecnología · Equipos · Software</Kicker>
              </div>
              <h1
                id="hero-title"
                className="mt-5 font-display text-[2.1rem] leading-[1.06] font-extrabold tracking-tight text-fg sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]"
              >
                Soluciones integrales en{" "}
                <span className="text-gradient">tecnología, gestión y operaciones</span> empresariales.
              </h1>
              <p className="mt-6 max-w-2xl animate-fade-up font-gothic text-lg leading-relaxed text-fg-muted [animation-delay:160ms] sm:text-xl">
                Integramos conocimiento, capacidades especializadas y excelencia operativa para ofrecer resultados
                confiables y sostenibles.
              </p>
              <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:items-center">
                <ButtonLink href="/contacto/" size="lg" arrow>
                  Solicitar cotización
                </ButtonLink>
                <ButtonLink href="/servicios/" variant="secondary" size="lg">
                  Conocer servicios
                </ButtonLink>
              </div>
            </div>

            {/* Logo core */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
              <HeroCore className="w-[min(64vw,240px)] animate-fade-up sm:w-[320px] lg:w-[420px] xl:w-[470px]" />
            </div>
          </div>
        </Container>

        {/* Quick facts + slideshow controls */}
        <Container className="pb-6 sm:pb-8">
          <dl className="glass grid grid-cols-2 overflow-hidden rounded-2xl shadow-soft md:grid-cols-4">
            {FACTS.map((f, i) => (
              <div
                key={f.label}
                className={[
                  "flex flex-col-reverse gap-1.5 p-4 sm:p-5",
                  i % 2 === 1 ? "border-l border-border" : "",
                  i >= 2 ? "border-t border-border md:border-t-0" : "",
                  i === 2 ? "md:border-l" : "",
                ].join(" ")}
              >
                <dt className="font-gothic text-[0.8rem] leading-snug text-fg-muted sm:text-sm">{f.label}</dt>
                <dd className="flex h-9 items-center sm:h-10">
                  {"value" in f ? (
                    <span className="text-gradient font-num text-4xl leading-none font-black sm:text-[2.75rem]">{f.value}</span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <f.Icon gradient className="h-7 w-7 sm:h-8 sm:w-8" />
                      <span className="font-tech text-xs font-bold tracking-[0.14em] text-accent uppercase">{f.tag}</span>
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-center justify-between gap-4">
            <HeroControls className="min-w-0 flex-1 justify-between" />
            <a
              href="#lineas"
              aria-label="Desplázate para conocer nuestras líneas de negocio"
              className="group hidden shrink-0 items-center gap-3 rounded-full px-2 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase transition-colors hover:text-accent md:inline-flex"
            >
              Explorar
              <span aria-hidden className="relative flex h-8 w-5 justify-center rounded-full border border-border-strong">
                <span className="mt-3.5 h-1.5 w-1 animate-float rounded-full bg-gradient-brand [animation-duration:1.8s]" />
              </span>
            </a>
          </div>
        </Container>
      </section>
    </HeroSlideshowProvider>
  );
}
