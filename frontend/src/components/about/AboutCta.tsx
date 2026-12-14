import { BrandRing } from "@/components/brand/Brand";
import { ButtonLink, Container, Kicker, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { photoSrc } from "@/content/media";
import { SITE } from "@/lib/site";

/** Closing call to action: contact + services. */
export default function AboutCta() {
  return (
    <Section className="pt-8 md:pt-12">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] px-6 py-14 text-white shadow-lift sm:px-12 md:py-20">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${photoSrc("puesto-todo-en-uno-02")})` }}
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[#050816]/80" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-brand opacity-50 mix-blend-multiply" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-grid-tech opacity-25" />
            <BrandRing
              spin
              strokeWidth={4}
              className="pointer-events-none absolute -top-24 -right-24 -z-10 h-80 w-80 opacity-40"
            />

            <div className="dark max-w-2xl">
              <Kicker>Trabajemos juntos</Kicker>
              <h2 className="mt-4 font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                Cuéntanos qué necesita tu empresa
              </h2>
              <p className="mt-5 font-gothic text-lg leading-relaxed text-white/85">
                Equipos, servicios o software: un solo equipo de seis áreas se encarga de tu proyecto de principio a fin.
                Te respondemos en un plazo estimado de {SITE.responseTime}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contacto/" variant="light" size="lg" arrow>
                  Solicitar asesoría
                </ButtonLink>
                <ButtonLink
                  href="/servicios/"
                  size="lg"
                  className="border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20"
                  variant="ghost"
                >
                  Ver servicios
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
