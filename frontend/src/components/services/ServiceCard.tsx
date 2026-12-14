import Link from "next/link";
import { PILLARS } from "@/content/areas";
import { photo, photoSrc } from "@/content/media";
import { SERVICES, type Service } from "@/content/services";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";
import { AreaBadge, AreaDots } from "./AreaBadge";

/**
 * Rich portfolio card: real photo with duotone overlay, Orbitron index,
 * lead area + supporting areas, and a stretched link to the detail page.
 */
export default function ServiceCard({
  service: s,
  headingLevel = "h3",
  className,
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  const p = photo(s.photo);
  const pillar = PILLARS.find((x) => x.id === s.pillar);
  const index = String(SERVICES.findIndex((x) => x.slug === s.slug) + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "group glass relative flex h-full flex-col overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc(s.photo, "sm")}
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-tech text-[0.58rem] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md">
              <pillar.Icon className="h-3 w-3" />
              {pillar.name}
            </span>
          ) : null}
          <span aria-hidden className="font-tech text-2xl font-bold text-white/85 drop-shadow">
            {index}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <AreaBadge id={s.areaId} role="lead" size="sm" className="self-start" />
        <H className="font-display text-xl leading-snug font-bold text-fg">
          <Link
            href={`/servicios/${s.slug}/`}
            className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {s.title}
          </Link>
        </H>
        <p className="text-sm leading-relaxed text-fg-muted">{s.short}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <AreaDots ids={s.supportAreas} />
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
