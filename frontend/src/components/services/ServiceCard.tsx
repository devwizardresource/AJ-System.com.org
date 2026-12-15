import Link from "next/link";
import { PILLARS } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import type { Service } from "@/content/services";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

/**
 * Portfolio card: real photo with duotone overlay, business-line chip and a
 * stretched link to the detail page. Areas are NOT shown here on purpose
 * (they live once per detail page, in "Áreas que intervienen").
 *
 * - `index`: optional number shown over the photo (per-line numbering).
 * - `wide`: "always" → horizontal card from md up (lone service in a line);
 *           "md"     → horizontal only at md (odd last card of a 2-col grid).
 */
export default function ServiceCard({
  service: s,
  index,
  wide = false,
  headingLevel = "h3",
  className,
}: {
  service: Service;
  index?: number;
  wide?: "always" | "md" | false;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  const p = photo(s.photo);
  const pillar = PILLARS.find((x) => x.id === s.pillar);

  return (
    <article
      className={cn(
        "group glass relative flex h-full flex-col overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
        wide === "always" && "md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
        wide === "md" && "md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:flex",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden",
          wide === "always" && "md:aspect-auto md:h-full md:min-h-80",
          wide === "md" && "md:aspect-auto md:h-full md:min-h-64 lg:aspect-[16/10] lg:h-auto lg:min-h-0",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc(s.photo, wide === "always" ? "lg" : "sm")}
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-80 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--brand-cyan) 35%, transparent), color-mix(in srgb, var(--brand-violet) 45%, transparent))",
          }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-[#050816]/20 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          {pillar ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-2.5 py-1 font-tech text-[0.6rem] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-md">
              <pillar.Icon className="h-3 w-3" />
              {pillar.name}
            </span>
          ) : null}
          {index ? (
            <span aria-hidden className="font-num text-3xl leading-none font-black text-white/90 drop-shadow">
              {String(index).padStart(2, "0")}
            </span>
          ) : null}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col gap-4 p-6", wide === "always" && "md:p-8 lg:p-10")}>
        <H className={cn("font-display leading-snug font-bold text-fg", wide === "always" ? "text-xl md:text-2xl" : "text-xl")}>
          <Link
            href={`/servicios/${s.slug}/`}
            className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {s.title}
          </Link>
        </H>
        <p className="text-sm leading-relaxed text-fg-muted">{s.short}</p>
        {wide === "always" ? (
          <ul className="space-y-2.5" aria-label="Beneficios principales">
            {s.benefits.slice(0, 3).map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-fg">
                <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-cta text-white">
                  <CheckIcon className="h-3 w-3" strokeWidth={2.4} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <span className="font-tech text-[0.62rem] font-semibold tracking-[0.12em] text-fg-subtle uppercase">
            {s.scope.length} actividades · {s.deliverables.length} entregables
          </span>
          <span
            aria-hidden
            className="inline-flex items-center gap-1.5 font-gothic text-sm font-semibold text-accent transition-transform duration-300 group-hover:translate-x-1"
          >
            Ver servicio
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
