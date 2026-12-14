import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { FeaturedNewsCard, toSummary } from "@/components/news/NewsCard";
import NewsBrowser from "@/components/news/NewsBrowser";
import NewsCta from "@/components/news/NewsCta";
import { NEWS_CATEGORIES, newsSorted } from "@/content/news";

export const metadata: Metadata = {
  title: "Novedades y guías prácticas",
  description:
    "Guías y buenas prácticas sobre renovación de equipos de cómputo, recepción de lotes, alistamiento de puestos de trabajo y soporte técnico para empresas y entidades.",
  alternates: { canonical: "/novedades/" },
  openGraph: {
    title: "Novedades y guías prácticas | AJ System",
    description:
      "Contenidos útiles para planear, recibir, desplegar y mantener la tecnología de tu empresa.",
    url: "/novedades/",
    type: "website",
  },
};

export default function NovedadesPage() {
  const articles = newsSorted().map(toSummary);
  const [featured] = articles;
  const topics = Object.values(NEWS_CATEGORIES);

  return (
    <>
      <PageHero
        kicker="Novedades"
        title={
          <>
            Guías prácticas para la <span className="text-gradient">tecnología de tu empresa</span>
          </>
        }
        lead="Compartimos lo que aprendemos en cada entrega, instalación y caso de soporte: listas de verificación, procesos y recomendaciones concretas que puedes aplicar desde hoy."
        photo="bodega-inventario"
        crumbs={[{ label: "Novedades" }]}
      >
        <ul aria-label="Temas" className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <li
              key={t.label}
              className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-muted uppercase"
            >
              <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: t.color }} />
              {t.label}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section className="pt-4 md:pt-6">
        <Container>
          {featured ? (
            <Reveal>
              <FeaturedNewsCard article={featured} />
            </Reveal>
          ) : null}

          <div className="mt-20 md:mt-24">
            <SectionHeading
              kicker="Biblioteca"
              title="Todas las guías"
              lead="Filtra por tema y encuentra el contenido que necesitas para tu próximo proyecto."
            />
            <div className="mt-10">
              <NewsBrowser articles={articles} featuredSlug={featured?.slug} />
            </div>
          </div>
        </Container>
      </Section>

      <NewsCta />
    </>
  );
}
