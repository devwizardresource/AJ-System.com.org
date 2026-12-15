import type { Metadata } from "next";
import AboutCta from "@/components/about/AboutCta";
import AboutSubnav from "@/components/about/AboutSubnav";
import AreasOverview from "@/components/about/AreasOverview";
import Differentiators from "@/components/about/Differentiators";
import MissionVision from "@/components/about/MissionVision";
import { Objectives, Values } from "@/components/about/ObjectivesValues";
import OurWork from "@/components/about/OurWork";
import WhoWeAre from "@/components/about/WhoWeAre";
import { ButtonLink } from "@/components/ui/primitives";
import PageHero from "@/components/ui/PageHero";
import { photo, photoSrc } from "@/content/media";
import { VERIFIED_TEAM } from "@/content/team";
import { asset } from "@/lib/asset";
import { jsonLdString, orgRef } from "@/lib/jsonld";
import { ogPhoto, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/nosotros/";
const HERO_PHOTO = "estibas-oficina";
const TITLE = "Nosotros: quiénes somos, cómo nos organizamos y nuestro trabajo";
const DESCRIPTION = `Conoce AJ System: empresa colombiana de servicios tecnológicos, venta de equipos y software. Misión, visión, valores, nuestro trabajo en campo y las seis áreas que atienden tu proyecto${
  VERIFIED_TEAM.length > 0 ? ", con su equipo directivo." : ", con un responsable claro en cada una."
}`;

export const metadata: Metadata = pageMeta({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: ogPhoto(photo(HERO_PHOTO)),
  imageAlt: `${SITE.name} — ${photo(HERO_PHOTO).alt}`,
});

/** AboutPage node only: the Organization node is rendered once by app/layout.tsx and referenced here. */
function AboutJsonLd() {
  const pageUrl = `${SITE.url}${asset(PATH)}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    inLanguage: "es-CO",
    primaryImageOfPage: `${SITE.url}${photoSrc(HERO_PHOTO)}`,
    about: orgRef,
    mainEntity: orgRef,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE.url}${asset("/")}` },
        { "@type": "ListItem", position: 2, name: "Nosotros", item: pageUrl },
      ],
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

export default function NosotrosPage() {
  return (
    <>
      <AboutJsonLd />
      <PageHero
        kicker="Nosotros"
        title={
          <>
            Un solo equipo para que tu tecnología <span className="text-gradient">simplemente funcione</span>
          </>
        }
        lead="Somos AJ System: servicios tecnológicos, venta de equipos y software para empresas y entidades. Respondemos por tu proyecto de principio a fin."
        photo={HERO_PHOTO}
        crumbs={[{ label: "Nosotros" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#areas" size="lg" arrow>
            Cómo nos organizamos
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
      <AreasOverview />
      <OurWork />
      <Differentiators />
      <AboutCta />
    </>
  );
}
