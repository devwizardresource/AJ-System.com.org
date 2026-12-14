import type { Metadata } from "next";
import AboutCta from "@/components/about/AboutCta";
import AboutSubnav from "@/components/about/AboutSubnav";
import AreasDeep from "@/components/about/AreasDeep";
import Differentiators from "@/components/about/Differentiators";
import Leadership from "@/components/about/Leadership";
import MissionVision from "@/components/about/MissionVision";
import { Objectives, Values } from "@/components/about/ObjectivesValues";
import OurWork from "@/components/about/OurWork";
import WhoWeAre from "@/components/about/WhoWeAre";
import { ButtonLink } from "@/components/ui/primitives";
import PageHero from "@/components/ui/PageHero";
import { FOUNDING_YEAR } from "@/content/about";
import { AREAS } from "@/content/areas";
import { photoSrc } from "@/content/media";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

const TITLE = "Nosotros: quiénes somos, nuestras seis áreas y nuestro trabajo";
const DESCRIPTION =
  "Conoce AJ System: empresa colombiana de servicios tecnológicos, venta de equipos y software. Misión, visión, valores, las seis áreas integradas que atienden tu proyecto, nuestro trabajo en campo y el equipo directivo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/nosotros/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    url: "/nosotros/",
    title: `${TITLE} | AJ System`,
    description: DESCRIPTION,
    images: [{ url: asset("/og-image.jpg"), width: 1200, height: 630, alt: "AJ System — Nosotros" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | AJ System`,
    description: DESCRIPTION,
    images: [asset("/og-image.jpg")],
  },
};

function AboutJsonLd() {
  const pageUrl = `${SITE.url}${asset("/nosotros/")}`;
  const orgId = `${SITE.url}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${TITLE} | AJ System`,
        description: DESCRIPTION,
        inLanguage: "es-CO",
        primaryImageOfPage: `${SITE.url}${photoSrc("recepcion-estibas-equipo")}`,
        about: { "@id": orgId },
        mainEntity: { "@id": orgId },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE.url}${asset("/")}` },
            { "@type": "ListItem", position: 2, name: "Nosotros", item: pageUrl },
          ],
        },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        logo: `${SITE.url}${asset("/brand/logo-ajsystem.png")}`,
        description: SITE.description,
        slogan: SITE.tagline,
        email: SITE.email,
        ...(FOUNDING_YEAR ? { foundingDate: String(FOUNDING_YEAR) } : {}),
        ...(SITE.nit ? { taxID: SITE.nit } : {}),
        address: { "@type": "PostalAddress", addressCountry: "CO", addressLocality: SITE.city },
        areaServed: { "@type": "Country", name: "Colombia" },
        knowsAbout: [
          "Venta de equipos de cómputo",
          "Alistamiento e instalación de puestos de trabajo",
          "Soporte técnico y mantenimiento",
          "Software empresarial",
          "Integración de plataformas",
        ],
        department: AREAS.map((a) => ({
          "@type": "Organization",
          name: `${SITE.name} — ${a.name}`,
          description: a.description,
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function NosotrosPage() {
  return (
    <>
      <AboutJsonLd />
      <PageHero
        kicker="Nosotros"
        title={
          <>
            Seis áreas integradas para que tu tecnología <span className="text-gradient">simplemente funcione</span>
          </>
        }
        lead="Somos AJ System: servicios tecnológicos, venta de equipos y software para empresas y entidades. Gerencia, Ingeniería, Logística, Soporte Técnico, Jurídica y Contabilidad trabajan como un solo equipo, de la propuesta a la operación."
        photo="estibas-oficina"
        crumbs={[{ label: "Nosotros" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#areas" size="lg" arrow>
            Conoce nuestras áreas
          </ButtonLink>
          <ButtonLink href="#trabajo" variant="secondary" size="lg">
            Ver nuestro trabajo
          </ButtonLink>
        </div>
      </PageHero>
      <AboutSubnav />
      <WhoWeAre />
      <MissionVision />
      <Objectives />
      <Values />
      <AreasDeep />
      <OurWork />
      <Differentiators />
      <Leadership />
      <AboutCta />
    </>
  );
}
