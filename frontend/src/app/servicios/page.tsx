import type { Metadata } from "next";
import Link from "next/link";
import { PILLARS } from "@/content/areas";
import { photo } from "@/content/media";
import { SERVICES, servicesByPillar } from "@/content/services";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Container, IconTile, Kicker, Section, SectionHeading } from "@/components/ui/primitives";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import ServiceCard from "@/components/services/ServiceCard";
import QuoteCta from "@/components/services/QuoteCta";
import JsonLd, { absoluteUrl } from "@/components/services/JsonLd";
import {
  BuildingIcon,
  DeliverableIcon,
  DocumentIcon,
  LayersIcon,
  NetworkIcon,
  PhotoIcon,
  QuoteRequestIcon,
  RouteIcon,
  StarIcon,
  TargetIcon,
} from "@/components/services/ServiceIcons";
import { cn } from "@/lib/asset";
import { ogPhoto, pageMeta } from "@/lib/seo";

/** Spanish number words (counts are derived from content, never hard-coded). */
const WORDS = ["cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
const word = (n: number) => WORDS[n] ?? String(n);
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const pad = (n: number) => String(n).padStart(2, "0");

const HERO_PHOTO = "estibas-oficina";
const TITLE = "Servicios tecnológicos, venta de equipos y software para empresas";
const DESCRIPTION = `Portafolio de ${SERVICES.length} servicios de AJ System en ${PILLARS.length} líneas: venta de equipos, servicios tecnológicos y software. Suministro, alistamiento, soporte, desarrollo e integración para empresas en Colombia.`;

export const metadata: Metadata = pageMeta({
  path: "/servicios/",
  title: TITLE,
  description: DESCRIPTION,
  image: ogPhoto(photo(HERO_PHOTO)),
  imageAlt: photo(HERO_PHOTO).alt,
  keywords: [
    "servicios tecnológicos para empresas",
    "venta de equipos de cómputo",
    "soporte técnico empresarial",
    "software empresarial",
    "integración de plataformas",
    "alistamiento de equipos",
    "AJ System",
  ],
});

/** What every service page documents (mirrors the detail page sections). */
const SHEET = [
  { label: "Necesidad que resuelve", Icon: TargetIcon },
  { label: "Descripción detallada", Icon: DocumentIcon },
  { label: "Alcance y actividades", Icon: LayersIcon },
  { label: "Metodología de trabajo", Icon: RouteIcon },
  { label: "Beneficios", Icon: StarIcon },
  { label: "Entregables", Icon: DeliverableIcon },
  { label: "A quién va dirigido", Icon: BuildingIcon },
  { label: "Áreas que intervienen", Icon: NetworkIcon },
  { label: "Fotos y videos reales", Icon: PhotoIcon },
  { label: "Cotización", Icon: QuoteRequestIcon },
];

/** "One team" promises — process facts only, no invented figures. */
const ONE_TEAM = [
  {
    title: "Un solo interlocutor",
    description: "Una persona coordina tu servicio de la propuesta al cierre y responde por el resultado.",
    Icon: TargetIcon,
  },
  {
    title: "Todo el ciclo, sin intermediarios",
    description: "Equipos, instalación, soporte, software y el respaldo contractual y contable, en el mismo equipo.",
    Icon: LayersIcon,
  },
  {
    title: "Cada entrega documentada",
    description: "Actas, seriales y soportes listos para tu inventario de activos y tu contabilidad.",
    Icon: DeliverableIcon,
  },
];

/** How an engagement starts — generic process, no invented figures. */
const STEPS = [
  {
    title: "Conversación inicial",
    description: "Nos cuentas qué necesitas, para cuándo y en qué sedes. Identificamos el servicio o la combinación adecuada.",
  },
  {
    title: "Diagnóstico",
    description: "Revisamos contigo el contexto, los volúmenes y las restricciones para dimensionar el trabajo.",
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

/**
 * Balanced grid per business line (md: 2 cols, lg: 6-col track):
 * 1 card → one wide horizontal card; 3n → thirds; 3n+2 → last two in halves;
 * 3n+1 → last one full width. An odd last card becomes horizontal at md.
 */
function cardLayout(n: number, i: number): { li: string; wide: "always" | "md" | false } {
  if (n === 1) return { li: "md:col-span-2 lg:col-span-6", wide: "always" };
  const rem = n % 3;
  const inTail = i >= n - rem;
  const isLast = i === n - 1;
  const oddLastMd = n % 2 === 1 && isLast;
  if (rem === 1 && inTail) return { li: "md:col-span-2 lg:col-span-6", wide: "always" };
  return {
    li: cn(rem === 2 && inTail ? "lg:col-span-3" : "lg:col-span-2", oddLastMd && "md:col-span-2"),
    wide: oddLastMd ? "md" : false,
  };
}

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
    numberOfItems: SERVICES.length,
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
        photo={HERO_PHOTO}
        kicker="Portafolio de servicios"
        crumbs={[{ label: "Servicios" }]}
        title={
          <>
            Tecnología, equipos y software <span className="text-gradient">con un solo aliado</span>
          </>
        }
        lead="Suministramos, instalamos, soportamos e integramos la tecnología de tu empresa. Un solo equipo responde por todo el ciclo, desde la cotización hasta el acta de cierre."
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
          {PILLARS.map((p) => {
            const count = servicesByPillar(p.id).length;
            return (
              <li key={p.id}>
                <a
                  href={`#linea-${p.id}`}
                  className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-gothic text-sm font-semibold text-fg transition-colors hover:border-border-strong hover:text-accent"
                >
                  <p.Icon gradient className="h-4 w-4" />
                  {p.name}
                  <span className="font-tech text-[0.62rem] text-fg-subtle">
                    <span aria-hidden>{pad(count)}</span>
                    <span className="sr-only">
                      ({count} {count === 1 ? "servicio" : "servicios"})
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </PageHero>

      {/* Intro + service sheet strip */}
      <Section className="pt-8 md:pt-12">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <SectionHeading
              kicker="Cómo está organizado"
              title={`${capital(word(SERVICES.length))} servicios, ${word(PILLARS.length)} líneas de negocio y un solo equipo`}
              lead="Agrupamos el portafolio en venta de equipos, servicios tecnológicos y software. Cada servicio tiene su propia página, con el problema que resuelve, cómo lo ejecutamos y qué recibes al final."
            />
            <p className="max-w-xl text-base leading-relaxed text-fg-muted">
              Nuestros servicios están dirigidos a empresas privadas, entidades públicas e instituciones que buscan un
              proveedor capaz de responder por todo el ciclo: desde la cotización y la entrega de equipos hasta el
              soporte, la integración de sistemas y la documentación de cada entrega.
            </p>
          </div>

          <Reveal className="mt-14">
            <div className="glass border-gradient rounded-3xl p-6 shadow-soft md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <Kicker>Qué incluye cada página</Kicker>
                  <h2 className="mt-3 font-display text-2xl font-bold text-fg">Cada servicio, documentado de principio a fin</h2>
                </div>
                <p className="max-w-md text-sm text-fg-muted">
                  En la página de cada servicio encuentras estas {word(SHEET.length)} secciones para evaluarlo antes de
                  pedir tu cotización.
                </p>
              </div>
              <ol className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
                {SHEET.map(({ label, Icon }, i) => (
                  <li
                    key={label}
                    className="relative flex flex-col gap-3 rounded-2xl border border-border bg-surface-solid/60 p-4"
                  >
                    <span className="flex items-center justify-between">
                      <Icon gradient className="h-6 w-6" />
                      <span aria-hidden className="font-tech text-[0.62rem] font-semibold text-fg-subtle">
                        {pad(i + 1)}
                      </span>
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
          if (!list.length) return null;
          return (
            <Section
              key={p.id}
              id={`linea-${p.id}`}
              tone={pi % 2 === 0 ? "soft" : "plain"}
              aria-labelledby={`linea-${p.id}-titulo`}
              className="scroll-mt-14 overflow-hidden"
            >
              <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
              <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-4">
                      <IconTile size="lg">
                        <p.Icon gradient className="h-8 w-8" />
                      </IconTile>
                      <p className="kicker">Línea {pad(pi + 1)}</p>
                    </div>
                    <h2
                      id={`linea-${p.id}-titulo`}
                      className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl"
                    >
                      {p.name}
                    </h2>
                    <p className="mt-4 font-gothic text-lg leading-relaxed text-fg-muted">{p.description}</p>
                  </div>
                  <p className="flex items-end gap-3 lg:pb-1">
                    <span aria-hidden className="text-gradient font-num text-6xl leading-none font-black">
                      {pad(list.length)}
                    </span>
                    <span className="pb-1 font-tech text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                      <span className="sr-only">{list.length} </span>
                      {list.length === 1 ? "servicio" : "servicios"}
                    </span>
                  </p>
                </div>

                <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
                  {list.map((s, i) => {
                    const layout = cardLayout(list.length, i);
                    return (
                      <li key={s.slug} className={layout.li}>
                        <Reveal delay={i * 80} className="h-full">
                          <ServiceCard service={s} index={list.length > 1 ? i + 1 : undefined} wide={layout.wide} />
                        </Reveal>
                      </li>
                    );
                  })}
                </ul>
              </Container>
            </Section>
          );
        })}
      </div>

      {/* One team (the single place on this page that mentions the internal areas) */}
      <Section tone="contrast" aria-labelledby="equipo-titulo" className="overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--grad-brand)" }}
        />
        <Container className="relative">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
            <div className="max-w-3xl">
              <Kicker>Cómo trabajamos</Kicker>
              <h2
                id="equipo-titulo"
                className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]"
              >
                Un interlocutor y un equipo completo detrás de cada servicio
              </h2>
              <p className="mt-5 font-gothic text-lg leading-relaxed text-fg-muted">
                Cada servicio tiene un área líder que es tu interlocutor y responde por el resultado. Detrás trabajan
                nuestras seis áreas, para que no tengas que coordinar varios proveedores.
              </p>
              <Link
                href="/nosotros/#areas"
                className="mt-6 inline-flex items-center gap-2 font-gothic text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Conoce cómo nos organizamos
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="grid gap-4">
              {ONE_TEAM.map(({ title, description, Icon }, i) => (
                <li key={title}>
                  <Reveal delay={i * 90} className="glass flex items-start gap-4 rounded-2xl p-5">
                    <IconTile size="sm">
                      <Icon gradient className="h-5 w-5" />
                    </IconTile>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-fg">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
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
              className="absolute top-[3.5rem] right-[12.5%] left-[12.5%] hidden h-px bg-gradient-brand opacity-60 lg:block"
            />
            <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 100} className="h-full">
                    <div className="glass relative flex h-full flex-col items-center rounded-3xl p-6 text-center shadow-soft">
                      <span
                        aria-hidden
                        className="border-gradient relative grid h-16 w-16 place-items-center rounded-full bg-surface-solid font-num text-2xl font-black text-accent shadow-soft"
                      >
                        {pad(i + 1)}
                      </span>
                      <h3 className="mt-5 font-display text-lg font-bold text-fg">
                        <span className="sr-only">Paso {i + 1}: </span>
                        {step.title}
                      </h3>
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
            lead="Describe tu necesidad —equipos, puestos de trabajo, soporte o software— y te enviaremos una propuesta con alcance, actividades y entregables definidos."
          />
        </Container>
      </Section>

      <JsonLd data={breadcrumbLd} />
      <JsonLd data={catalogLd} />
    </>
  );
}
