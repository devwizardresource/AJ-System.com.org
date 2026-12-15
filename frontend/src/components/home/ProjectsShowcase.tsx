import Link from "next/link";
import { photo, photoSrc } from "@/content/media";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/BrandIcons";
import { ButtonLink, Container, Kicker, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import PhotoGallery from "@/components/media/PhotoGallery";
import VideoReels from "@/components/media/VideoReels";

const FLOW = [
  {
    title: "Recepción",
    text: "Recibimos los lotes en bodega y verificamos cantidades, estado del embalaje y seriales.",
    photo: "recepcion-estibas-equipo",
  },
  {
    title: "Alistamiento",
    text: "Organizamos, rotulamos y preparamos los equipos según el plan de entrega de cada sede.",
    photo: "lote-portatiles-mesa",
  },
  {
    title: "Transporte",
    text: "Cargamos y movilizamos los equipos de forma coordinada hasta tus instalaciones.",
    photo: "cargue-vehiculo-entrega",
  },
  {
    title: "Entrega",
    text: "Entregamos por lotes o puesto a puesto, verificando cada equipo junto a la persona que designes.",
    photo: "entrega-carro-plataforma",
  },
  {
    title: "Instalación",
    text: "Ubicamos, conectamos y configuramos para dejar cada puesto listo para operar.",
    photo: "puesto-todo-en-uno-01",
  },
] as const;

const SCOPE = ["Suministro", "Alistamiento", "Transporte", "Entrega", "Instalación"];

const pad = (n: number) => String(n).padStart(2, "0");

/** Home — real field work: delivery flow, video reels and photo gallery. */
export default function ProjectsShowcase() {
  return (
    <Section id="proyectos" aria-labelledby="proyectos-title" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-cyan)_18%,transparent),transparent_70%)] blur-2xl"
      />
      <Container>
        {/* Intro */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              kicker="Evidencia de experiencia"
              title={
                <span id="proyectos-title">
                  Nuestro trabajo <span className="text-gradient">en campo</span>
                </span>
              }
              lead="Suministramos, alistamos, transportamos, entregamos e instalamos equipos tecnológicos para empresas y entidades. Estas imágenes son de nuestra operación real: así cuidamos cada equipo desde la bodega hasta el puesto de trabajo."
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="glass border-gradient rounded-3xl p-6 shadow-soft">
              <p className="font-tech text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-fg-subtle">Alcance operativo</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SCOPE.map((s) => (
                  <li
                    key={s}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-solid px-3 py-1.5 font-gothic text-sm font-semibold text-fg"
                  >
                    <CheckIcon gradient className="h-3.5 w-3.5" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                Suministro, servicios y software bajo una sola coordinación, con un solo interlocutor para tu empresa.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Delivery flow strip */}
        <div className="mt-16 md:mt-20">
          <Reveal>
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">Así fluye una entrega</h3>
          </Reveal>
          <div className="relative mt-8">
            {/* connectors */}
            <span
              aria-hidden
              className="absolute top-0 bottom-0 left-[1.375rem] w-px bg-[linear-gradient(to_bottom,var(--brand-cyan),var(--brand-indigo),var(--brand-magenta))] opacity-60 lg:hidden"
            />
            <span
              aria-hidden
              className="absolute top-[1.375rem] right-[10%] left-[10%] hidden h-px bg-gradient-brand opacity-70 lg:block"
            />
            <ol className="relative grid grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-4">
            {FLOW.map((s, i) => {
              const p = photo(s.photo);
              return (
                <Reveal as="li" key={s.title} delay={i * 90} className="relative">
                  <div className="grid grid-cols-[2.75rem_1fr] gap-4 lg:grid-cols-1 lg:gap-0">
                    <div className="relative z-10 flex lg:justify-center">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-border-strong bg-surface-solid font-tech text-xs font-bold text-accent shadow-soft">
                        {pad(i + 1)}
                      </span>
                    </div>
                    <div className="glass group grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[9rem_1fr] lg:mt-5 lg:grid-cols-1">
                      <div className="relative min-h-[7.5rem] overflow-hidden lg:aspect-[4/5] lg:min-h-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photoSrc(p.slug, "sm")}
                          alt={p.alt}
                          width={p.w}
                          height={p.h}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-[linear-gradient(160deg,rgba(28,202,237,0.18),transparent_45%,rgba(122,60,240,0.28))] mix-blend-multiply"
                        />
                      </div>
                      <div className="p-4 lg:p-5">
                        <p className="font-display text-base font-bold text-fg">{s.title}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.text}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            </ol>
          </div>
        </div>

        {/* Video reels */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:mt-28 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-4">
            <Kicker>En video</Kicker>
            <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-fg sm:text-3xl">
              La operación, tal como ocurre
            </h3>
            <p className="mt-4 font-gothic text-lg leading-relaxed text-fg-muted">
              Clips grabados por nuestro equipo durante la recepción, el alistamiento y la entrega de equipos. Sin
              producción, sin montajes: el día a día de un proyecto.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Organización de estibas e inventario en bodega",
                "Conteo y verificación junto al cliente",
                "Lotes rotulados y listos para distribución",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-fg-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-cta text-white">
                    <CheckIcon className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/nosotros/#trabajo" variant="secondary" arrow>
                Conoce cómo trabajamos
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-8">
            <VideoReels />
          </Reveal>
        </div>

        {/* Gallery */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Kicker>Galería de campo</Kicker>
                <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-fg sm:text-3xl">
                  De la bodega al puesto de trabajo
                </h3>
                <p className="mt-3 font-gothic text-base leading-relaxed text-fg-muted">
                  Descargue, inventario, alistamiento, entregas en sedes y puestos instalados. Selecciona una foto para
                  verla en detalle.
                </p>
              </div>
              <Link
                href="/nosotros/#trabajo"
                className="group inline-flex items-center gap-2 font-gothic text-sm font-semibold text-accent hover:underline"
              >
                Ver más de nuestro trabajo
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <PhotoGallery filterable limit={12} limitMobile={6} className="mt-10" />
        </div>
      </Container>
    </Section>
  );
}
