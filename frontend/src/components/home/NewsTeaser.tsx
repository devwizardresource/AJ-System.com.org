import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { NewsCard, toSummary } from "@/components/news/NewsCard";
import { latestNews } from "@/content/news";

/** Home section: the 3 latest guides + link to /novedades/ */
export default function NewsTeaser() {
  const articles = latestNews(3).map(toSummary);
  if (articles.length === 0) return null;

  return (
    <Section id="novedades" aria-labelledby="novedades-title" className="overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
      <div
        aria-hidden
        className="absolute -top-24 right-[-10%] -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-violet)_18%,transparent),transparent)]"
      />
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              kicker="Novedades"
              title={
                <span id="novedades-title">
                  Guías y buenas prácticas para <span className="text-gradient">tu operación tecnológica</span>
                </span>
              }
              lead="Contenidos prácticos sobre renovación de equipos, recepción de lotes, alistamiento de puestos y soporte, basados en lo que hacemos todos los días."
            />
          </Reveal>
          <Reveal delay={120} className="shrink-0">
            <ButtonLink href="/novedades/" variant="secondary" arrow>
              Ver todas las novedades
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <li key={a.slug} className={i === 2 ? "sm:col-span-2 lg:col-span-1" : undefined}>
              <Reveal delay={i * 100} className="h-full">
                <NewsCard article={a} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
