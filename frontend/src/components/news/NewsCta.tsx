import { BrandRing } from "@/components/brand/Brand";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";
import { photoSrc } from "@/content/media";
import { whatsappHref } from "@/lib/site";

/** Contact call-to-action band used on the news pages (forced dark, real photo) */
export default function NewsCta({
  title = "¿Tienes un proyecto de equipos, despliegue o soporte?",
  lead = "Cuéntanos qué necesitas, cuántos puestos o sedes involucra y en qué plazo. Te ayudamos a estructurarlo y te enviamos una propuesta.",
  photo = "recepcion-estibas-equipo",
}: {
  title?: string;
  lead?: string;
  photo?: string;
}) {
  return (
    <section aria-labelledby="news-cta-title" className="relative py-16 md:py-24">
      <Container>
        <div className="dark relative isolate overflow-hidden rounded-[2rem] bg-[#050816] px-6 py-14 text-fg shadow-lift sm:px-12 md:py-16 lg:px-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${photoSrc(photo, "sm")})` }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#050816_15%,rgba(5,8,22,0.82)_55%,rgba(56,69,196,0.55)_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-tech opacity-40 mask-fade-b" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
          <BrandRing spin className="pointer-events-none absolute -right-24 -bottom-24 -z-10 h-80 w-80 opacity-40 md:h-[26rem] md:w-[26rem]" />

          <div className="max-w-2xl">
            <Kicker>Hablemos</Kicker>
            <h2 id="news-cta-title" className="mt-4 font-display text-3xl leading-tight font-bold text-fg sm:text-4xl">
              {title}
            </h2>
            <p className="mt-5 font-gothic text-lg leading-relaxed text-fg-muted">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contacto/" size="lg" arrow>
                Cuéntanos tu proyecto
              </ButtonLink>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 font-gothic text-base font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25d366]" />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
