import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";
import { ArrowRightIcon, ClockIcon } from "@/components/icons/BrandIcons";
import { List, Prose } from "@/components/legal/Prose";
import { CategoryBadge, NewsCard, toSummary } from "@/components/news/NewsCard";
import NewsCta from "@/components/news/NewsCta";
import { photo, photoSrc } from "@/content/media";
import { service } from "@/content/services";
import {
  NEWS,
  NEWS_AUTHOR,
  NEWS_CATEGORIES,
  blockId,
  formatNewsDate,
  newsBySlug,
  relatedNews,
  type NewsBlock,
} from "@/content/news";
import { jsonLdString, orgRef } from "@/lib/jsonld";
import { ogPhoto, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = newsBySlug(slug);
  if (!article) return {};
  const img = photo(article.photo);
  const og = ogPhoto(img);
  return pageMeta({
    path: `/novedades/${article.slug}/`,
    title: article.title,
    description: article.excerpt,
    image: og,
    // Portrait covers fall back to the branded image: describe what is actually shown
    imageAlt: og.url.endsWith("/og-image.jpg") ? `${SITE.name} — ${article.title}` : img.alt,
    type: "article",
    publishedTime: article.date,
  });
}

const ORIGIN = SITE.url.replace(/\/+$/, "");
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Block({ block, index }: { block: NewsBlock; index: number }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={blockId(block)}
          className="mt-12! scroll-mt-28 font-display text-2xl leading-snug font-bold text-fg md:text-[1.7rem]"
        >
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <List
          items={block.items.map((item) =>
            typeof item === "string" ? (
              item
            ) : (
              <>
                <strong>{item.term}:</strong> {item.text}
              </>
            ),
          )}
        />
      );
    default:
      return index === 0 ? (
        <p className="font-gothic text-lg leading-relaxed text-fg md:text-xl">{block.text}</p>
      ) : (
        <p>{block.text}</p>
      );
  }
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = newsBySlug(slug);
  if (!article) notFound();

  const img = photo(article.photo);
  const dateLabel = formatNewsDate(article.date);
  const category = NEWS_CATEGORIES[article.category];
  const headings = article.body.filter((b): b is Extract<NewsBlock, { type: "h2" }> => b.type === "h2");
  const related = relatedNews(article.slug, 3).map(toSummary);
  const services = (article.services ?? []).map((s) => service(s)).filter((s) => s !== undefined);
  const url = `${ORIGIN}${BASE_PATH}/novedades/${article.slug}/`;

  // Organization node lives only in app/layout.tsx → reference it by @id (orgRef)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.excerpt,
        image: [`${ORIGIN}${photoSrc(article.photo)}`],
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: "es-CO",
        articleSection: category.label,
        author: orgRef,
        publisher: orgRef,
        mainEntityOfPage: { "@type": "WebPage", "@id": url, url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${ORIGIN}${BASE_PATH}/` },
          { "@type": "ListItem", position: 2, name: "Novedades", item: `${ORIGIN}${BASE_PATH}/novedades/` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      <PageHero
        kicker={`Novedades · ${category.label}`}
        title={article.title}
        lead={article.excerpt}
        crumbs={[{ label: "Novedades", href: "/novedades/" }, { label: category.label }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-gothic text-sm text-fg-muted">
            Por <span className="font-semibold text-fg">{NEWS_AUTHOR}</span>
          </span>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-gothic text-sm text-fg-muted">
            Publicado: <time dateTime={article.date} className="font-semibold text-fg">{dateLabel}</time>
          </span>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-gothic text-sm text-fg-muted">
            <ClockIcon className="h-4 w-4 text-accent" />
            {article.readingMinutes} min de lectura
          </span>
        </div>
      </PageHero>

      <Container className="pt-4 pb-8 md:pt-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article className="max-w-3xl min-w-0">
            <figure className="mb-12">
              <div className="border-gradient relative overflow-hidden rounded-3xl shadow-lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoSrc(article.photo)}
                  srcSet={`${photoSrc(article.photo, "sm")} 720w, ${photoSrc(article.photo)} 1600w`}
                  sizes="(min-width: 1024px) 48rem, 100vw"
                  alt={img.alt}
                  width={img.w}
                  height={img.h}
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[16/10]"
                />
                <CategoryBadge category={article.category} className="absolute top-4 left-4" />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 font-tech text-[0.62rem] tracking-[0.14em] text-fg-subtle uppercase">
                <span aria-hidden className="h-px w-5 bg-gradient-brand" />
                {img.caption} · Foto real de la operación de {SITE.name}
              </figcaption>
            </figure>

            <Prose>
              {article.body.map((block, i) => (
                <Block key={i} block={block} index={i} />
              ))}
            </Prose>

            {services.length > 0 ? (
              <aside aria-labelledby="related-services" className="glass mt-14 rounded-3xl p-6 sm:p-8">
                <Kicker>Servicios relacionados</Kicker>
                <h2 id="related-services" className="mt-3 font-display text-xl font-bold text-fg">
                  Cómo te acompañamos en este tema
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/servicios/${s.slug}/`}
                        className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-border bg-surface-solid/60 p-4 transition-colors hover:border-border-strong"
                      >
                        <span>
                          <span className="block font-gothic font-semibold text-fg">{s.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-fg-muted">{s.short}</span>
                        </span>
                        <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              {headings.length > 0 ? (
                <nav aria-label="En esta guía" className="border-gradient glass relative rounded-2xl p-5 shadow-soft">
                  <p className="kicker">En esta guía</p>
                  <ol className="mt-4 space-y-1">
                    {headings.map((h, i) => (
                      <li key={blockId(h)}>
                        <a
                          href={`#${blockId(h)}`}
                          className="group flex items-start gap-3 rounded-lg px-2 py-1.5 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
                        >
                          <span className="mt-0.5 font-tech text-[0.62rem] font-semibold text-fg-subtle tabular-nums group-hover:text-accent">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{h.text.replace(/^\d+\.\s*/, "")}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <div className="dark relative overflow-hidden rounded-2xl bg-[#050816] p-6 text-fg shadow-lift">
                <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
                <div className="relative">
                  <p className="kicker">¿Lo aplicamos juntos?</p>
                  <p className="mt-3 font-gothic leading-relaxed text-fg-muted">
                    Cuéntanos tu caso y te respondemos en un plazo estimado de {SITE.responseTime}.
                  </p>
                  <ButtonLink href="/contacto/" className="mt-5 w-full" arrow>
                    Contáctanos
                  </ButtonLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="relative py-16 md:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Kicker>Sigue leyendo</Kicker>
                <h2 id="related-title" className="mt-4 font-display text-3xl font-bold text-fg sm:text-4xl">
                  Otras guías que te pueden servir
                </h2>
              </div>
              <ButtonLink href="/novedades/" variant="secondary" arrow>
                Ver todas las novedades
              </ButtonLink>
            </div>
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a, i) => (
                <li key={a.slug}>
                  <Reveal delay={i * 90} className="h-full">
                    <NewsCard article={a} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <NewsCta />
    </>
  );
}
