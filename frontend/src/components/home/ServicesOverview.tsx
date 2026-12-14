import Link from "next/link";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { SERVICES } from "@/content/services";
import ServicesTabs from "./parts/ServicesTabs";

export default function ServicesOverview() {
  return (
    <Section id="servicios" aria-labelledby="servicios-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Portafolio de servicios"
            title={
              <span id="servicios-title">
                Servicios pensados para que tu operación <span className="text-gradient">funcione sin fricciones.</span>
              </span>
            }
            lead="Desde el suministro del equipo hasta el software que lo conecta con tu negocio. Cada servicio lo lidera un área especializada y lo respaldan las demás."
          />
          <p className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-1">
            <span className="text-gradient font-tech text-5xl font-bold">{String(SERVICES.length).padStart(2, "0")}</span>
            <span className="font-tech text-[0.6rem] font-semibold tracking-[0.2em] text-fg-subtle uppercase">
              servicios en portafolio
            </span>
          </p>
        </div>

        <div className="mt-10">
          <ServicesTabs />
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <ButtonLink href="/servicios/" size="lg" arrow>
            Ver todo el portafolio
          </ButtonLink>
          <p className="font-gothic text-sm text-fg-subtle">
            ¿No encuentras lo que necesitas?{" "}
            <Link href="/contacto/" className="font-semibold text-accent underline-offset-4 hover:underline">
              Cuéntanos tu proyecto
            </Link>
            .
          </p>
        </div>
      </Container>
    </Section>
  );
}
