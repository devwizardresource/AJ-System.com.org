import Link from "next/link";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { SERVICES } from "@/content/services";
import ServicesTabs, { type ServiceCardData } from "./parts/ServicesTabs";

export default function ServicesOverview() {
  // Only the fields the cards render → the full catalogue stays out of the client bundle.
  const services: ServiceCardData[] = SERVICES.map(({ slug, title, short, pillar, photo }) => ({
    slug,
    title,
    short,
    pillar,
    photo,
  }));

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
            lead="Desde el suministro de los equipos hasta el software que los conecta con tu negocio, con un solo interlocutor de principio a fin."
          />
          <p className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-1">
            <span className="text-gradient font-num text-5xl leading-none font-black">{String(SERVICES.length).padStart(2, "0")}</span>
            <span className="font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
              servicios en portafolio
            </span>
          </p>
        </div>

        <div className="mt-10">
          <ServicesTabs services={services} />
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
