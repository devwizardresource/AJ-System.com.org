import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { AREAS, type AreaId } from "@/content/areas";
import { SERVICES } from "@/content/services";
import IntegrationDiagram, { type AreaLinks } from "./parts/IntegrationDiagram";

/**
 * Per-area relations derived on the server from the service portfolio, so the
 * client diagram does not bundle the whole catalogue (long descriptions etc.).
 */
function buildLinks(): AreaLinks {
  const out = {} as AreaLinks;
  for (const a of AREAS) {
    const set = new Set<AreaId>();
    for (const s of SERVICES) {
      if (s.areaId === a.id) s.supportAreas.forEach((x) => set.add(x));
      else if (s.supportAreas.includes(a.id)) set.add(s.areaId);
    }
    set.delete(a.id);
    out[a.id] = {
      partners: AREAS.map((x) => x.id).filter((x) => set.has(x)),
      leads: SERVICES.filter((s) => s.areaId === a.id).map(({ slug, title }) => ({ slug, title })),
    };
  }
  return out;
}

/** Home — the ONE canonical place where the six internal areas are presented. */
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
          kicker="Integración · Una visión"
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
          <IntegrationDiagram links={buildLinks()} />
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
