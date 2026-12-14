import PhotoGallery from "@/components/media/PhotoGallery";
import VideoReels from "@/components/media/VideoReels";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { SECTORS, WORK_STEPS } from "@/content/about";
import { area } from "@/content/areas";
import { photo } from "@/content/media";
import { cn } from "@/lib/asset";
import AboutPhoto from "./AboutPhoto";

/** Experience & evidence: who we serve, what we do (told with real photos), reels and gallery. */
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
            lead="Estas son imágenes reales de nuestra operación: equipos que recibimos, organizamos, alistamos, transportamos e instalamos para empresas y entidades."
          />
        </Reveal>

        {/* Sectors */}
        <div className="mt-14">
          <Reveal>
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">Para quién trabajamos</h3>
            <p className="mt-2 max-w-2xl text-fg-muted">
              Acompañamos a organizaciones que necesitan dotar, renovar o mantener su infraestructura tecnológica.
            </p>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map(({ id, title, description, Icon }, i) => (
              <Reveal as="li" key={id} delay={(i % 3) * 80}>
                <div className="glass group flex h-full items-start gap-4 rounded-2xl p-5 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-soft">
                  <span className="border-gradient relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-solid">
                    <Icon gradient className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-fg">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-fg-muted">{description}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* What we do — photo narrative */}
        <div className="mt-24">
          <Reveal>
            <SectionHeading
              as="h3"
              kicker="Lo que hacemos"
              title="Del camión al puesto de trabajo"
              lead="Así se ve un proyecto de suministro e instalación cuando las seis áreas trabajan coordinadas."
            />
          </Reveal>

          <ol className="relative mt-14">
            {/* vertical connector */}
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-brand-cyan via-brand-indigo to-brand-magenta opacity-60 md:left-1/2"
            />
            {WORK_STEPS.map((s, i) => {
              const right = i % 2 === 1;
              const [main, second] = s.photos;
              return (
                <li key={s.id} className="relative pb-14 pl-12 last:pb-0 md:pl-0">
                  {/* node */}
                  <span
                    aria-hidden
                    className="absolute top-1 left-0 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface-solid font-tech text-[0.65rem] font-bold text-accent shadow-soft ring-2 ring-brand-violet/40 md:left-1/2 md:-translate-x-1/2"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="grid items-center gap-6 md:grid-cols-2 md:gap-16">
                    <Reveal className={cn(right ? "md:order-2 md:pl-4" : "md:pr-4 md:text-right")}>
                      <h4 className="font-display text-2xl font-bold text-fg">{s.title}</h4>
                      <p className="mt-3 leading-relaxed text-fg-muted">{s.description}</p>
                      <ul className={cn("mt-4 flex flex-wrap gap-2", !right && "md:justify-end")} aria-label="Áreas que intervienen">
                        {s.areas.map((id) => {
                          const a = area(id);
                          return (
                            <li key={id}>
                              <a
                                href={`#area-${id}`}
                                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg-muted uppercase transition-colors hover:text-fg"
                              >
                                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: a.color }} />
                                {a.short}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </Reveal>

                    <Reveal delay={100} className={cn(right && "md:order-1")}>
                      <div className="relative grid grid-cols-5 gap-3">
                        <figure className="group relative col-span-3 aspect-[3/4] overflow-hidden rounded-2xl shadow-lift">
                          <AboutPhoto slug={main} size="sm" className="transition-transform duration-700 group-hover:scale-105" />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050816]/85 to-transparent p-3 pt-8 font-gothic text-xs text-white">
                            {photo(main).caption}
                          </figcaption>
                        </figure>
                        <figure className="group relative col-span-2 mt-10 aspect-[3/4] self-start overflow-hidden rounded-2xl shadow-soft">
                          <AboutPhoto slug={second} size="sm" className="transition-transform duration-700 group-hover:scale-105" />
                          <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 to-brand-magenta/25 mix-blend-multiply" />
                          <figcaption className="sr-only">{photo(second).caption}</figcaption>
                        </figure>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Reels */}
        <div className="mt-24">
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
        <div className="mt-24">
          <Reveal>
            <SectionHeading
              as="h3"
              kicker="Galería"
              title="Registro fotográfico de proyectos"
              lead="Filtra por etapa para ver cómo trabajamos en logística, alistamiento, puestos de trabajo y entregas en entidades."
            />
          </Reveal>
          <PhotoGallery filterable className="mt-10" />
        </div>
      </Container>
    </Section>
  );
}
