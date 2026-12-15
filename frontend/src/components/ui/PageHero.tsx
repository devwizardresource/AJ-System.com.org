import Link from "next/link";
import type { ReactNode } from "react";
import { photoSrc } from "@/content/media";
import { Container, Kicker } from "./primitives";

export type Crumb = { label: string; href?: string };

/**
 * Header band for internal pages (clears the fixed navbar).
 * Optional real photo in the background with translucent theme overlay.
 * `dense` → even, stronger veil at every breakpoint (busy photos, e.g. labels
 * or signage); below md the dense veil is always used (see globals.css).
 */
export default function PageHero({
  kicker,
  title,
  lead,
  photo,
  dense = false,
  crumbs = [],
  children,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  photo?: string;
  dense?: boolean;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const trail: Crumb[] = [{ label: "Inicio", href: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {photo ? (
        // Real <img> with srcSet so phones get the 720px copy instead of the 1600px one
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoSrc(photo)}
          srcSet={`${photoSrc(photo, "sm")} 720w, ${photoSrc(photo)} 1600w`}
          sizes="100vw"
          alt=""
          aria-hidden
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover"
        />
      ) : null}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: dense ? "var(--hero-overlay-dense)" : "var(--hero-overlay)" }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-tech opacity-50 mask-fade-b" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-bg" />

      <Container>
        <nav aria-label="Ruta de navegación" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-tech text-[0.65rem] uppercase tracking-[0.12em] text-fg-subtle sm:tracking-[0.16em]">
            {trail.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href} className="hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current={i === trail.length - 1 ? "page" : undefined} className="text-fg-muted">
                    {c.label}
                  </span>
                )}
                {i < trail.length - 1 ? <span aria-hidden>/</span> : null}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          {kicker ? <Kicker>{kicker}</Kicker> : null}
          <h1 className="mt-4 font-display text-4xl leading-[1.06] font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead ? <p className="mt-6 max-w-2xl font-gothic text-lg leading-relaxed text-fg-muted md:text-xl">{lead}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
