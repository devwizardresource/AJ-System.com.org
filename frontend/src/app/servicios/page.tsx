import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, PILLARS } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { SERVICES, servicesByPillar } from "@/content/services";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Container, IconTile, Kicker, Section, SectionHeading } from "@/components/ui/primitives";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceAreaMatrix from "@/components/services/ServiceAreaMatrix";
import QuoteCta from "@/components/services/QuoteCta";
import JsonLd, { absoluteUrl } from "@/components/services/JsonLd";
import {
  BuildingIcon,
  DeliverableIcon,
  DocumentIcon,
  LayersIcon,
  NetworkIcon,
  QuoteRequestIcon,
  RouteIcon,
  StarIcon,
  TargetIcon,
} from "@/components/services/ServiceIcons";
import { SITE } from "@/lib/site";

const TITLE = "Servicios tecnológicos, venta de equipos y software para empresas";
const DESCRIPTION =
  "Portafolio de servicios de AJ System: suministro de equipos, alistamiento y despliegue de puestos, soporte técnico, software, integración de plataformas, control de flotas, gestión contractual, contable y tableros ejecutivos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "servicios tecnológicos para empresas",
    "venta de equipos de cómputo",
    "soporte técnico empresarial",
    "software empresarial",
    "integración de plataformas",
    "alistamiento de equipos",
    "AJ System",
  ],
  alternates: { canonical: "/servicios/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    url: "/servicios/",
    title: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    images: [{ url: photoSrc("alistamiento-puestos"), width: 1600, height: 1200, alt: photo("alistamiento-puestos").alt }],
  },
};

/** What every service sheet documents (mirrors the detail page sections). */
const SHEET = [
  { label: "Necesidad que resuelve", Icon: TargetIcon },
  { label: "Descripción detallada", Icon: DocumentIcon },
  { label: "Alcance y actividades", Icon: LayersIcon },
  { label: "Metodología de trabajo", Icon: RouteIcon },
  { label: "Beneficios", Icon: StarIcon },
  { label: "Entregables", Icon: DeliverableIcon },
  { label: "Sectores", Icon: BuildingIcon },
  { label: "Áreas que intervienen", Icon: NetworkIcon },
  { label: "Cotización", Icon: QuoteRequestIcon },
];

/** How an engagement starts — generic process, no invented figures. */
const STEPS = [
  {
    title: "Conversación inicial",
    description: "Nos cuentas qué necesitas, para cuándo y en qué sedes. Identificamos el servicio o la combinación adecuada.",
  },
  {
    title: "Diagnóstico",
    description: "El área líder revisa contigo el contexto, los volúmenes y las restricciones para dimensionar el trabajo.",
  },
  {
    title: "Propuesta",
    description: "Recibes una propuesta con alcance, actividades, cronograma, entregables y condiciones comerciales.",
  },
  {
    title: "Ejecución y cierre",
    description: "Ejecutamos con un interlocutor único, documentamos cada entrega y cerramos con actas y soportes.",
  },
];

export default function ServiciosPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Servicios", item: absoluteUrl("/servicios/") },
    ],
  };
  const catalogLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portafolio de servicios de AJ System",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/servicios/${s.slug}/`),
      name: s.title,
    })),
  };

  return (
    <>
      <PageHero
        photo="alistamiento-puestos"
        kicker="Portafolio de servicios"
        crumbs={[{ label: "Servicios" }]}
        title={
          <>
            Tecnología, equipos y gestión empresarial <span className="text-gradient">con un solo aliado</span>
          </>
        }
        lead="Suministramos, instalamos, soportamos e integramos la tecnología de tu empresa, y la respaldamos con gestión jurídica, contable y gerencial. Cada servicio lo lidera un área especializada y lo apoyan las demás."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/contacto/" size="lg" arrow>
            Solicitar cotización
          </ButtonLink>
          <ButtonLink href="#lineas" variant="secondary" size="lg">
            Explorar servicios
          </ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Líneas de negocio">
          {PILLARS.map((p) => (
            <li key={p.id}>
              <a
                href={`#linea-${p.id}`}
                className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-gothic text-sm font-semibold text-fg transition-colors hover:border-border-strong hover:text-accent"
              >
                <p.Icon gradient className="h-4 w-4" />
                {p.name}
                <span className="font-tech text-[0.6rem] text-fg-subtle">
                  {String(servicesByPillar(p.id).length).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Intro + service sheet strip */}
      <Section className="pt-8 md:pt-12">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <SectionHeading
              kicker="Cómo está organizado"
              title="Nueve servicios, tres líneas de negocio, seis áreas integradas"
              lead="Agrupamos el portafolio en venta de equipos, servicios tecnológicos y software. Cada ficha explica con detalle qué problema resuelve el servicio, cómo lo ejecutamos y qué recibes al final."
            />
            <p className="max-w-xl text-base leading-relaxed text-fg-muted">
              Trabajamos con empresas privadas, entidades públicas e instituciones que necesitan un proveedor capaz de
              responder por todo el ciclo: desde la cotización y la entrega de equipos hasta el soporte, la integración de
              sistemas y la documentación contractual y contable.
            </p>
          </div>

          <Reveal className="mt-14">
            <div className="glass border-gradient rounded-3xl p-6 shadow-soft md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <Kicker>Qué incluye cada ficha</Kicker>
                  <h2 className="mt-3 font-display text-2xl font-bold text-fg">Cada servicio, documentado de principio a fin</h2>
                </div>
                <p className="max-w-md text-sm text-fg-muted">
                  En la página de cada servicio encuentras estas nueve secciones para evaluarlo antes de pedir tu cotización.
                </p>
              </div>
              <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
                {SHEET.map(({ label, Icon }, i) => (
                  <li
                    key={label}
                    className="relative flex flex-col gap-3 rounded-2xl border border-border bg-surface-solid/60 p-4"
                  >
                    <span className="flex items-center justify-between">
                      <Icon gradient className="h-6 w-6" />
                      <span className="font-tech text-[0.62rem] font-semibold text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="font-gothic text-sm leading-snug font-semibold text-fg">{label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Services by business line */}
      <div id="lineas" className="scroll-mt-20">
        {PILLARS.map((p, pi) => {
          const list = servicesByPillar(p.id);
          const ph = photo(p.photo);
          return (
            <Section
              key={p.id}
              id={`linea-${p.id}`}
              tone={pi % 2 === 0 ? "soft" : "plain"}
              aria-labelledby={`linea-${p.id}-titulo`}
              className="overflow-hidden"
            >
              <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
              <Container>
                <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                  <div>
                    <div className="flex items-center gap-4">
                      <IconTile size="lg">
                        <p.Icon gradient className="h-8 w-8" />
                      </IconTile>
                      <div>
                        <p className="kicker">Línea {String(pi + 1).padStart(2, "0")}</p>
                        <p className="mt-1 font-tech text-xs text-fg-subtle">
                          {list.length} {list.length === 1 ? "servicio" : "servicios"}
                        </p>
                      </div>
                    </div>
                    <h2
                      id={`linea-${p.id}-titulo`}
                      className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl"
                    >
                      {p.name}
                    </h2>
                    <p className="mt-4 max-w-2xl font-gothic text-lg leading-relaxed text-fg-muted">{p.description}</p>
                  </div>
                  <figure className="relative hidden overflow-hidden rounded-3xl shadow-lift sm:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoSrc(p.photo, "sm")}
                      alt={ph.alt}
                      width={ph.w}
                      height={ph.h}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 mix-blend-multiply"
                      style={{
                        background:
                          "linear-gradient(120deg, color-mix(in srgb, var(--brand-cyan) 30%, transparent), color-mix(in srgb, var(--brand-magenta) 35%, transparent))",
                      }}
                    />
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 font-tech text-[0.58rem] tracking-[0.14em] text-white uppercase backdrop-blur-md">
                      {ph.caption}
                    </figcaption>
                  </figure>
                </div>

                <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((s, i) => (
                    <li key={s.slug}>
                      <Reveal delay={i * 80} className="h-full">
                        <ServiceCard service={s} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </Container>
            </Section>
          );
        })}
      </div>

      {/* Cross-area support */}
      <Section tone="contrast" aria-labelledby="areas-titulo" className="overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--grad-brand)" }}
        />
        <Container className="relative">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
            <div className="max-w-3xl">
              <Kicker>Trabajo entre áreas</Kicker>
              <h2 id="areas-titulo" className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
                Un área líder y un equipo completo detrás de cada servicio
              </h2>
              <p className="mt-5 font-gothic text-lg leading-relaxed text-fg-muted">
                Cada servicio tiene un área responsable que es tu interlocutor principal. Las demás áreas intervienen
                donde aportan: Ingeniería en la configuración y la integración, Logística en el suministro y la entrega,
                Jurídica en los contratos y Contabilidad en la facturación y los reportes.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {AREAS.map((a) => (
                <li key={a.id} className="glass rounded-2xl p-4">
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                      style={{ color: a.color, background: `color-mix(in srgb, ${a.color} 18%, transparent)` }}
                    >
                      <a.Icon className="h-5 w-5" />
                    </span>
                    <span className="font-gothic text-sm font-semibold text-fg">{a.name}</span>
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-fg-muted">{a.tagline}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="mt-14">
            <ServiceAreaMatrix />
          </Reveal>
        </Container>
      </Section>

      {/* How we start */}
      <Section aria-labelledby="proceso-titulo">
        <Container>
          <SectionHeading
            kicker="Cómo empezamos"
            title={<span id="proceso-titulo">De tu necesidad a una propuesta clara</span>}
            lead="Sin importar el servicio, el punto de partida es el mismo: entender tu operación antes de proponer."
            align="center"
          />
          <div className="relative mt-14">
            <span
              aria-hidden
              className="absolute top-[3.25rem] right-[12.5%] left-[12.5%] hidden h-px bg-gradient-brand opacity-60 lg:block"
            />
            <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 100} className="h-full">
                    <div className="glass relative flex h-full flex-col items-center rounded-3xl p-6 text-center shadow-soft">
                      <span className="border-gradient relative grid h-14 w-14 place-items-center rounded-full bg-surface-solid font-tech text-lg font-bold text-accent shadow-soft">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-5 font-display text-lg font-bold text-fg">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-10 text-center text-sm text-fg-muted">
            ¿Tienes dudas sobre cuál servicio necesitas?{" "}
            <Link href="/contacto/" className="font-semibold text-accent underline-offset-4 hover:underline">
              Cuéntanos tu caso
            </Link>{" "}
            y te orientamos.
          </p>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0">
        <Container>
          <QuoteCta
            title="Cuéntanos qué necesita tu empresa"
            lead="Describe tu necesidad —equipos, puestos de trabajo, soporte, software o gestión— y te enviaremos una propuesta con alcance, actividades y entregables definidos."
          />
        </Container>
      </Section>

      <JsonLd data={breadcrumbLd} />
      <JsonLd data={catalogLd} />
    </>
  );
}
