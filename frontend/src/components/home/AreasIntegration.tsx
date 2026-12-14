import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import IntegrationDiagram from "./parts/IntegrationDiagram";

export default function AreasIntegration() {
  return (
    <Section id="areas" tone="soft" aria-labelledby="areas-title" className="overflow-hidden">
      {/* decorative tech texture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots-tech opacity-50 mask-fade-b" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-azure)_14%,transparent),transparent_65%)]"
      />

      <Container className="relative">
        <SectionHeading
          align="center"
          kicker="Seis áreas · Una visión"
          title={
            <span id="areas-title">
              Integramos tecnología, operaciones y estrategia para <span className="text-gradient">transformar empresas.</span>
            </span>
          }
          lead="Seis áreas especializadas, una misma visión y un solo estándar de excelencia. Integramos talento, tecnología y operación para ofrecer soluciones coordinadas y resultados confiables."
        />

        <p className="mx-auto mt-6 hidden max-w-xl text-center text-sm text-fg-subtle md:block">
          Selecciona un área para ver cómo se conecta con las demás. También puedes usar las flechas del teclado.
        </p>

        <Reveal className="mt-12 md:mt-14">
          <IntegrationDiagram />
        </Reveal>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/nosotros/#areas" variant="secondary" arrow>
            Conoce cómo trabajan nuestras áreas
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
