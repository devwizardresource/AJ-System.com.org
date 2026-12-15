import Link from "next/link";
import { ArrowRightIcon, ClockIcon } from "@/components/icons/BrandIcons";
import { photo, photoSrc } from "@/content/media";
import { NEWS_CATEGORIES, formatNewsDate, type NewsArticle } from "@/content/news";
import { cn } from "@/lib/asset";

/**
 * Lightweight article data (no body) — safe to pass to client components.
 * `dateLabel` ("diciembre de 2026") is computed on the server, so client
 * rendering can never differ from the static HTML.
 */
export type NewsSummary = Omit<NewsArticle, "body"> & { dateLabel: string };

export function toSummary({ body: _body, ...rest }: NewsArticle): NewsSummary {
  void _body;
  return { ...rest, dateLabel: formatNewsDate(rest.date) };
}

export function NewsMeta({ article, className }: { article: NewsSummary; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase", className)}>
      <span>
        Publicado: <time dateTime={article.date}>{article.dateLabel}</time>
      </span>
      <span aria-hidden className="h-1 w-1 rounded-full bg-border-strong" />
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon className="h-3.5 w-3.5" />
        {article.readingMinutes} min de lectura
      </span>
    </p>
  );
}

export function CategoryBadge({ category, className }: { category: NewsSummary["category"]; className?: string }) {
  const c = NEWS_CATEGORIES[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-surface-solid/90 px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-fg uppercase backdrop-blur",
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: c.color, boxShadow: `0 0 8px ${c.color}` }} />
      {c.label}
    </span>
  );
}

/** Standard article card (grid) */
export function NewsCard({
  article,
  headingLevel = "h3",
  className,
}: {
  article: NewsSummary;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const p = photo(article.photo);
  const H = headingLevel;
  const href = `/novedades/${article.slug}/`;
  return (
    <article
      className={cn(
        "group glass relative flex h-full flex-col overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift focus-within:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc(article.photo, "sm")}
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/55 via-transparent to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-gradient-brand opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-60" />
        <CategoryBadge category={article.category} className="absolute top-4 left-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <NewsMeta article={article} />
        <H className="mt-3 font-display text-lg leading-snug font-bold text-fg md:text-xl">
          {/* Stretched link: whole card is clickable, one tab stop */}
          <Link href={href} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--accent)]">
            {article.title}
          </Link>
        </H>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-fg-muted">{article.excerpt}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-2 pt-6 font-gothic text-sm font-semibold text-accent">
          Leer guía
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </article>
  );
}

/** Large horizontal card for the featured (latest) article */
export function FeaturedNewsCard({ article, headingLevel = "h2" }: { article: NewsSummary; headingLevel?: "h2" | "h3" }) {
  const p = photo(article.photo);
  const H = headingLevel;
  const href = `/novedades/${article.slug}/`;
  return (
    <article className="group border-gradient glass relative grid grid-cols-1 overflow-hidden rounded-[2rem] shadow-lift lg:grid-cols-[1.15fr_1fr]">
      <div className="relative min-h-64 overflow-hidden sm:min-h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc(article.photo)}
          srcSet={`${photoSrc(article.photo, "sm")} 720w, ${photoSrc(article.photo)} 1600w`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-[#050816]/70 via-[#050816]/10 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-30 mix-blend-overlay" />
        <div className="absolute top-5 left-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-cta px-3 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.14em] text-white uppercase shadow-soft">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" />
            Destacada
          </span>
          <CategoryBadge category={article.category} />
        </div>
      </div>
      <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
        <NewsMeta article={article} />
        <H className="mt-4 font-display text-2xl leading-tight font-bold text-fg sm:text-3xl lg:text-[2.1rem]">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-[2rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--accent)]">
            {article.title}
          </Link>
        </H>
        <p className="mt-4 font-gothic text-lg leading-relaxed text-fg-muted">{article.excerpt}</p>
        <span aria-hidden className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-cta px-6 py-3 font-gothic text-sm font-semibold text-white shadow-lift transition duration-300 group-hover:-translate-y-0.5">
          Leer la guía completa
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
