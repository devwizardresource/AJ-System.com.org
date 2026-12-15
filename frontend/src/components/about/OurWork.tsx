import PhotoGallery from "@/components/media/PhotoGallery";
import VideoReels from "@/components/media/VideoReels";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { SECTORS, WORK_STEPS } from "@/content/about";
import { photo } from "@/content/media";
import AboutPhoto from "./AboutPhoto";

/** Experience & evidence: who the services are for, what we do (told with real photos), reels and gallery. */
export default function OurWork() {
  return (
    <Section id="trabajo" tone="soft" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-30 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            kicker="Nuestro trabajo"
            title={
              <>
                La experiencia se demuestra <span className="text-gradient">en campo</span>
              </>
            }
            lead="Imágenes reales de nuestra operación con empresas y entidades: así se ve el trabajo detrás de cada entrega."
          />
        </Reveal>

        {/* Target market (worded as who the services are for, not as a client list) */}
        <div className="mt-12 md:mt-14">
          <Reveal>
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">A quién acompañamos</h3>
            <p className="mt-2 max-w-2xl text-fg-muted">
              Nuestros servicios están dirigidos a organizaciones que necesitan dotar, renovar o mantener su
              infraestructura tecnológica.
            </p>
          </Reveal>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {SECTORS.map(({ id, title, description, Icon }, i) => (
              <Reveal as="li" key={id} delay={(i % 3) * 80}>
                <div className="glass group flex h-full flex-col gap-3 rounded-2xl p-4 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-soft sm:flex-row sm:items-start sm:gap-4 sm:p-5">
                  <span className="border-gradient relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-solid sm:h-11 sm:w-11">
                    <Icon gradient className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.95rem] leading-snug font-semibold text-fg sm:text-base">
                      {title}
                    </span>
                    <span className="mt-1 hidden text-sm leading-relaxed text-fg-muted sm:block">{description}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* What we do — told with real photos */}
        <div className="mt-16 md:mt-24">
          <Reveal>
            <SectionHeading
              as="h3"
              kicker="Lo que hacemos"
              title="Del camión al puesto de trabajo"
              lead="Así avanza un proyecto de suministro e instalación, etapa por etapa."
            />
          </Reveal>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {WORK_STEPS.map((s, i) => {
              const [main, second] = s.photos;
              return (
                <Reveal as="li" key={s.id} delay={(i % 3) * 90}>
                  <article className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-lift">
                    <figure className="relative aspect-[4/3] overflow-hidden">
                      <AboutPhoto slug={main} size="sm" className="transition-transform duration-700 group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#050816]/65 to-transparent" />
                      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050816]/80 to-transparent" />
                      <span aria-hidden className="absolute top-3 left-4 font-num text-4xl leading-none font-black text-white drop-shadow">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <figcaption className="absolute bottom-3 left-4 right-[38%] font-gothic text-xs leading-snug text-white">
                        {photo(main).caption}
                      </figcaption>
                      {/* Second photo as an inset */}
                      <span className="absolute right-3 bottom-3 aspect-[3/4] w-[30%] overflow-hidden rounded-xl shadow-lift ring-2 ring-white/70">
                        <AboutPhoto slug={second} size="sm" />
                      </span>
                    </figure>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h4 className="font-display text-xl font-bold text-fg">{s.title}</h4>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{s.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>

        {/* Reels */}
        <div className="mt-16 md:mt-24">
          <Reveal>
            <SectionHeading
              as="h3"
              kicker="En video"
              title="Nuestra operación en movimiento"
              lead="Clips reales del inventario en bodega, la verificación de entregas y el alistamiento de equipos."
            />
          </Reveal>
          <VideoReels className="mt-10" />
        </div>

        {/* Gallery */}
        <div className="mt-16 md:mt-24">
          <Reveal>
            <SectionHeading
              as="h3"
              kicker="Galería"
              title="Registro fotográfico de proyectos"
              lead="Filtra por etapa para ver cómo trabajamos en logística, alistamiento, puestos de trabajo y entregas en entidades."
            />
          </Reveal>
          <PhotoGallery filterable limit={8} limitMobile={6} className="mt-10" />
        </div>
      </Container>
    </Section>
  );
}
