import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { area, PILLARS } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { relatedServices, service, SERVICES } from "@/content/services";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Chip, Container, Section, SectionHeading, buttonClass } from "@/components/ui/primitives";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { AreaBadge } from "@/components/services/AreaBadge";
import DetailSection from "@/components/services/DetailSection";
import JsonLd, { absoluteUrl } from "@/components/services/JsonLd";
import QuoteCta from "@/components/services/QuoteCta";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceSectionNav, { type SectionNavItem } from "@/components/services/ServiceSectionNav";
import {
  BuildingIcon,
  DeliverableIcon,
  DocumentIcon,
  LayersIcon,
  NetworkIcon,
  PhotoIcon,
  RouteIcon,
  StarIcon,
  TargetIcon,
} from "@/components/services/ServiceIcons";
import { SITE, whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = service(slug);
  if (!s) return {};
  const p = photo(s.photo);
  const url = `/servicios/${s.slug}/`;
  return {
    title: s.title,
    description: s.short,
    keywords: [...s.keywords, "AJ System"],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      url,
      title: `${s.title} | ${SITE.name}`,
      description: s.short,
      images: [{ url: photoSrc(s.photo), width: p.w, height: p.h, alt: p.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.title} | ${SITE.name}`,
      description: s.short,
      images: [photoSrc(s.photo)],
    },
  };
}

const NAV: SectionNavItem[] = [
  { id: "necesidad", label: "Necesidad" },
  { id: "descripcion", label: "Descripción" },
  { id: "alcance", label: "Alcance" },
  { id: "metodologia", label: "Metodología" },
  { id: "beneficios", label: "Beneficios" },
  { id: "entregables", label: "Entregables" },
  { id: "sectores", label: "Sectores" },
  { id: "areas", label: "Áreas" },
  { id: "galeria", label: "En la práctica" },
  { id: "cotizar", label: "Cotizar" },
];

/**
 * Mosaic layout for 2–4 photos on a 2-col (mobile) / 4-col (md+) grid.
 * Images are absolutely positioned, so figure size comes from aspect ratio
 * or from the (stretched) grid cell.
 */
function galleryLayout(n: number, i: number): { li: string; figure: string } {
  const wide = "aspect-[16/10]";
  const tall = "aspect-[4/5]";
  if (n <= 2) return { li: "col-span-2", figure: wide };
  if (i === 0) {
    return {
      li: n >= 4 ? "col-span-2 md:row-span-2" : "col-span-2",
      figure: `${wide} md:aspect-auto md:h-full`,
    };
  }
  if (n >= 4 && i === 3) return { li: "col-span-2", figure: wide };
  return { li: "", figure: tall };
}

export default async function ServicioPage({ params }: Props) {
  const { slug } = await params;
  const s = service(slug);
  if (!s) notFound();

  const pillar = PILLARS.find((p) => p.id === s.pillar)!;
  const lead = area(s.areaId);
  const support = s.supportAreas.map(area);
  const gallery = s.gallery.slice(0, 4).map(photo);
  const related = relatedServices(s.slug, 3);
  const quoteHref = `/contacto/?servicio=${s.slug}`;
  const waMessage = `Hola AJ System, quisiera recibir información y una cotización del servicio "${s.title}".`;
  const pad = (n: number) => String(n).padStart(2, "0");

  const pageUrl = absoluteUrl(`/servicios/${s.slug}/`);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: `${s.short} ${s.problem}`,
    serviceType: pillar.name,
    category: pillar.name,
    url: pageUrl,
    image: absoluteUrl(photoSrc(s.photo)),
    areaServed: { "@type": "Country", name: "Colombia", identifier: "CO" },
    audience: { "@type": "BusinessAudience", audienceType: s.sectors.join(", ") },
    provider: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      email: SITE.email,
      areaServed: "CO",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Alcance: ${s.title}`,
      itemListElement: s.scope.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Servicios", item: absoluteUrl("/servicios/") },
      { "@type": "ListItem", position: 3, name: s.title, item: pageUrl },
    ],
  };

  return (
    <>
      <PageHero
        photo={s.photo}
        kicker={pillar.name}
        title={s.title}
        lead={s.short}
        crumbs={[{ label: "Servicios", href: "/servicios/" }, { label: s.title }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={quoteHref} size="lg" arrow>
            Solicitar cotización
          </ButtonLink>
          <a
            href={whatsappHref(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary", "lg")}
          >
            <WhatsAppIcon className="h-5 w-5 text-[#1fa855]" />
            Consultar por WhatsApp
            <span className="sr-only"> (se abre en una nueva pestaña)</span>
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <AreaBadge id={lead.id} role="lead" />
          {support.map((a) => (
            <AreaBadge key={a.id} id={a.id} role="support" size="sm" />
          ))}
        </div>
      </PageHero>

      <Container className="pb-20 md:pb-28">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <aside className="sticky top-18 z-30 -mx-5 min-w-0 self-start sm:-mx-6 lg:top-28 lg:mx-0">
            <ServiceSectionNav items={NAV} />
          </aside>

          <article className="min-w-0 space-y-20 md:space-y-24">
            {/* 01 · Necesidad */}
            <DetailSection id="necesidad" index={1} kicker="Necesidad que resuelve" title="El problema que atendemos" Icon={TargetIcon}>
              <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-soft sm:p-8 md:p-10">
                <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-brand" />
                <span
                  aria-hidden
                  className="text-gradient pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none font-bold opacity-25 select-none"
                >
                  &ldquo;
                </span>
                <p className="relative font-gothic text-lg leading-relaxed text-fg md:text-xl">{s.problem}</p>
              </div>
            </DetailSection>

            {/* 02 · Descripción */}
            <DetailSection id="descripcion" index={2} kicker="Descripción detallada" title="En qué consiste el servicio" Icon={DocumentIcon}>
              <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_17rem]">
                <div className="space-y-5 text-base leading-relaxed text-fg-muted md:text-[1.05rem]">
                  {s.description.map((para, i) => (
                    <p key={i} className={i === 0 ? "font-gothic text-lg text-fg" : undefined}>
                      {para}
                    </p>
                  ))}
                </div>
                <aside aria-label="Ficha del servicio" className="glass border-gradient h-fit rounded-2xl p-5 shadow-soft">
                  <p className="kicker">Ficha del servicio</p>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div>
                      <dt className="font-tech text-[0.6rem] tracking-[0.14em] text-fg-subtle uppercase">Línea de negocio</dt>
                      <dd className="mt-1 flex items-center gap-2 font-gothic font-semibold text-fg">
                        <pillar.Icon gradient className="h-4 w-4" />
                        {pillar.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-tech text-[0.6rem] tracking-[0.14em] text-fg-subtle uppercase">Área líder</dt>
                      <dd className="mt-1 font-gothic font-semibold text-fg">{lead.name}</dd>
                    </div>
                    <div>
                      <dt className="font-tech text-[0.6rem] tracking-[0.14em] text-fg-subtle uppercase">Áreas de apoyo</dt>
                      <dd className="mt-1 text-fg-muted">{support.map((a) => a.name).join(" · ")}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                      <div>
                        <dt className="font-tech text-[0.6rem] tracking-[0.14em] text-fg-subtle uppercase">Actividades</dt>
                        <dd className="mt-1 font-tech text-2xl font-bold text-accent">{pad(s.scope.length)}</dd>
                      </div>
                      <div>
                        <dt className="font-tech text-[0.6rem] tracking-[0.14em] text-fg-subtle uppercase">Entregables</dt>
                        <dd className="mt-1 font-tech text-2xl font-bold text-accent">{pad(s.deliverables.length)}</dd>
                      </div>
                    </div>
                  </dl>
                </aside>
              </div>
            </DetailSection>

            {/* 03 · Alcance */}
            <DetailSection id="alcance" index={3} kicker="Alcance y actividades" title="Qué hacemos dentro del servicio" Icon={LayersIcon}>
              <ol className="grid gap-3 sm:grid-cols-2">
                {s.scope.map((item, i) => (
                  <li
                    key={i}
                    className="glass group flex items-start gap-4 rounded-2xl p-4 transition-colors hover:border-border-strong sm:p-5"
                  >
                    <span className="font-tech text-sm font-bold text-accent">{pad(i + 1)}</span>
                    <span className="text-sm leading-relaxed text-fg">{item}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-xs text-fg-subtle">
                El alcance final se ajusta a tu necesidad y queda definido en la propuesta comercial.
              </p>
            </DetailSection>

            {/* 04 · Metodología */}
            <DetailSection id="metodologia" index={4} kicker="Metodología de trabajo" title="Cómo lo ejecutamos, paso a paso" Icon={RouteIcon}>
              <div className="relative">
                <span
                  aria-hidden
                  className="absolute top-6 bottom-6 left-6 w-px"
                  style={{ background: "linear-gradient(to bottom, var(--brand-cyan), var(--brand-indigo), var(--brand-magenta))" }}
                />
                <ol className="relative">
                  {s.methodology.map((step, i) => (
                    <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0 sm:gap-7">
                      <span className="border-gradient relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface-solid font-tech text-sm font-bold text-accent shadow-soft">
                        {pad(i + 1)}
                      </span>
                      <Reveal delay={i * 60} className="glass min-w-0 flex-1 rounded-2xl p-5 shadow-soft sm:p-6">
                        <p className="font-tech text-[0.6rem] tracking-[0.16em] text-fg-subtle uppercase">Paso {pad(i + 1)}</p>
                        <h3 className="mt-1.5 font-display text-lg font-bold text-fg">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.description}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </DetailSection>

            {/* 05 · Beneficios */}
            <DetailSection id="beneficios" index={5} kicker="Beneficios para tu empresa" title="Lo que ganas al trabajar con nosotros" Icon={StarIcon}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {s.benefits.map((b, i) => (
                  <li key={i} className="glass flex items-start gap-4 rounded-2xl p-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
                      <CheckIcon className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="pt-1.5 text-sm leading-relaxed font-medium text-fg">{b}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>

            {/* 06 · Entregables */}
            <DetailSection id="entregables" index={6} kicker="Productos y resultados esperados" title="Qué recibes al finalizar" Icon={DeliverableIcon}>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {s.deliverables.map((d, i) => (
                  <li
                    key={i}
                    className="glass relative flex flex-col gap-3 overflow-hidden rounded-2xl p-5 [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,0_100%)]"
                  >
                    <span
                      aria-hidden
                      className="absolute top-0 right-0 h-[22px] w-[22px] bg-gradient-brand opacity-70 [clip-path:polygon(0_0,100%_100%,0_100%)]"
                    />
                    <span className="flex items-center gap-2">
                      <DocumentIcon gradient className="h-5 w-5" />
                      <span className="font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">
                        Entregable {pad(i + 1)}
                      </span>
                    </span>
                    <span className="font-gothic text-sm leading-snug font-semibold text-fg">{d}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>

            {/* 07 · Sectores */}
            <DetailSection id="sectores" index={7} kicker="Sectores y tipos de empresa" title="¿Para quién es este servicio?" Icon={BuildingIcon}>
              <ul className="flex flex-wrap gap-3">
                {s.sectors.map((sec) => (
                  <li
                    key={sec}
                    className="glass inline-flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-sm font-medium text-fg"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-surface-2">
                      <BuildingIcon gradient className="h-4 w-4" />
                    </span>
                    {sec}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-fg-muted">
                ¿Tu organización no aparece en la lista?{" "}
                <Link href={quoteHref} className="font-semibold text-accent underline-offset-4 hover:underline">
                  Cuéntanos tu caso
                </Link>{" "}
                y evaluamos cómo adaptar el servicio.
              </p>
            </DetailSection>

            {/* 08 · Áreas */}
            <DetailSection id="areas" index={8} kicker="Áreas que intervienen" title="Un equipo integrado detrás del servicio" Icon={NetworkIcon}>
              <div
                className="glass relative overflow-hidden rounded-3xl p-6 shadow-soft sm:p-8"
                style={{ boxShadow: `0 24px 60px -30px ${lead.color}` }}
              >
                <div
                  aria-hidden
                  className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-20 blur-3xl"
                  style={{ background: lead.color }}
                />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <span
                    className="border-gradient relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-surface-solid"
                    style={{ color: lead.color }}
                  >
                    <lead.Icon className="h-8 w-8" />
                  </span>
                  <div>
                    <Chip color={lead.color}>Área líder</Chip>
                    <h3 className="mt-3 font-display text-2xl font-bold text-fg">{lead.name}</h3>
                    <p className="mt-1 font-gothic text-fg-muted">{lead.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                      Es tu interlocutor principal: planea, coordina y responde por el resultado del servicio. {lead.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 pl-8 sm:pl-10">
                <span
                  aria-hidden
                  className="absolute -top-6 bottom-8 left-3 w-px sm:left-4"
                  style={{ background: `linear-gradient(to bottom, ${lead.color}, var(--border-strong))` }}
                />
                <ul className="space-y-4" aria-label="Áreas de apoyo">
                  {support.map((a) => (
                    <li key={a.id} className="relative">
                      <span aria-hidden className="absolute top-8 -left-5 h-px w-5 bg-border-strong sm:-left-6 sm:w-6" />
                      <span
                        aria-hidden
                        className="absolute top-[27px] -left-[25px] h-2.5 w-2.5 rounded-full sm:-left-[29px]"
                        style={{ background: a.color, boxShadow: `0 0 0 3px color-mix(in srgb, ${a.color} 25%, transparent)` }}
                      />
                      <div className="glass flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-start">
                        <span
                          aria-hidden
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                          style={{ color: a.color, background: `color-mix(in srgb, ${a.color} 15%, transparent)` }}
                        >
                          <a.Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-fg">
                            {a.name}
                            <span className="font-tech text-[0.55rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">
                              Apoyo
                            </span>
                          </h3>
                          <p className="mt-1 text-sm text-fg-muted">{a.tagline}</p>
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Capacidades de ${a.name}`}>
                            {a.capabilities.map((c) => (
                              <li
                                key={c}
                                className="rounded-full border border-border bg-surface-solid/70 px-2.5 py-0.5 text-[0.7rem] text-fg-muted"
                              >
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </DetailSection>

            {/* 09 · Galería */}
            <DetailSection id="galeria" index={9} kicker="En la práctica" title="Así trabajamos en campo" Icon={PhotoIcon}>
              <p className="-mt-2 mb-6 max-w-2xl text-sm text-fg-muted">
                Fotografías reales de nuestra operación de recepción, alistamiento, entrega e instalación de equipos.
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                {gallery.map((g, i) => {
                  const layout = galleryLayout(gallery.length, i);
                  return (
                    <li key={g.slug} className={layout.li}>
                      <figure className={`group relative overflow-hidden rounded-2xl shadow-soft ${layout.figure}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photoSrc(g.slug, "sm")}
                          alt={g.alt}
                          width={g.w}
                          height={g.h}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent" />
                        <figcaption className="absolute inset-x-3 bottom-3 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-white uppercase">
                          {g.caption}
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </DetailSection>
          </article>
        </div>
      </Container>

      {/* Otros servicios */}
      <Section tone="soft" aria-labelledby="otros-titulo" className="overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Otros servicios"
              title={<span id="otros-titulo">Servicios que complementan este</span>}
              lead={`Empezamos por los servicios de la línea ${pillar.name.toLowerCase()} y seguimos con el resto del portafolio.`}
            />
            <Link
              href="/servicios/"
              className="inline-flex shrink-0 items-center gap-2 font-gothic text-sm font-semibold text-accent hover:underline"
            >
              Ver todo el portafolio
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.slug}>
                <Reveal delay={i * 80} className="h-full">
                  <ServiceCard service={r} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Cotizar */}
      <Section>
        <Container>
          <QuoteCta
            id="cotizar"
            kicker={`Cotiza: ${s.title}`}
            title="Solicita información o una cotización de este servicio"
            lead={`Cuéntanos sobre tu empresa, las cantidades o el alcance que necesitas y los plazos. El área de ${lead.name} revisará tu solicitud y te enviará una propuesta con actividades y entregables definidos.`}
            href={quoteHref}
            whatsappMessage={waMessage}
          />
        </Container>
      </Section>

      <JsonLd data={serviceLd} />
      <JsonLd data={breadcrumbLd} />
    </>
  );
}
