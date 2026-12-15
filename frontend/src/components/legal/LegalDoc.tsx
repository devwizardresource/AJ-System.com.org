import Link from "next/link";
import type { ReactNode } from "react";
import PageHero from "@/components/ui/PageHero";
import { Container } from "@/components/ui/primitives";
import { ArrowRightIcon, ClockIcon, ShieldCheckIcon } from "@/components/icons/BrandIcons";
import { LEGAL_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/asset";
import { LEGAL_UPDATED, LEGAL_UPDATED_ISO } from "./dates";
import { Prose } from "./Prose";

export { LEGAL_UPDATED, LEGAL_UPDATED_ISO };

export type LegalSection = { id: string; title: string; body: ReactNode };

function Toc({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="space-y-1">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="group flex items-start gap-3 rounded-lg px-2 py-1.5 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <span className="mt-0.5 font-tech text-[0.65rem] font-semibold text-fg-subtle tabular-nums group-hover:text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Layout for legal documents: hero, sticky table of contents (collapsible on
 * mobile), numbered sections in a readable column, and links to sibling docs.
 */
export default function LegalDoc({
  kicker = "Documento legal",
  title,
  lead,
  crumb,
  current,
  sections,
  intro,
}: {
  kicker?: string;
  title: string;
  lead: ReactNode;
  /** Breadcrumb label for this page */
  crumb: string;
  /** href of this document, used to highlight it among LEGAL_LINKS */
  current: string;
  sections: LegalSection[];
  intro?: ReactNode;
}) {
  return (
    <>
      <PageHero kicker={kicker} title={title} lead={lead} crumbs={[{ label: "Legal" }, { label: crumb }]}>
        <div className="flex flex-wrap gap-3">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-gothic text-sm text-fg-muted">
            <ClockIcon className="h-4 w-4 text-accent" />
            Última actualización: <time dateTime={LEGAL_UPDATED_ISO} className="font-semibold text-fg">{LEGAL_UPDATED}</time>
          </span>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-gothic text-sm text-fg-muted">
            <ShieldCheckIcon className="h-4 w-4 text-accent" />
            Responsable: <span className="font-semibold text-fg">{SITE.legalName}</span>
          </span>
        </div>
      </PageHero>

      <Container className="pt-10 pb-24 md:pt-14 md:pb-32">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
          {/* Table of contents */}
          <aside>
            <details className="glass group rounded-2xl lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-gothic font-semibold text-fg [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3">
                  <span className="kicker">Contenido</span>
                  <span className="text-sm text-fg-muted">{sections.length} secciones</span>
                </span>
                <span aria-hidden className="text-accent transition-transform duration-300 group-open:rotate-90">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </summary>
              <nav aria-label="Contenido del documento" className="border-t border-border px-3 py-3">
                <Toc sections={sections} />
              </nav>
            </details>

            <div className="sticky top-28 hidden space-y-6 lg:block">
              <nav aria-label="Contenido del documento" className="border-gradient glass relative rounded-2xl p-4 shadow-soft">
                <p className="kicker px-2 pb-3">Contenido</p>
                <div className="max-h-[calc(100vh-20rem)] overflow-y-auto pr-1">
                  <Toc sections={sections} />
                </div>
              </nav>
              <OtherDocs current={current} />
            </div>
          </aside>

          {/* Document */}
          <article className="max-w-3xl min-w-0">
            {intro ? <Prose className="mb-12 font-gothic text-lg text-fg-muted">{intro}</Prose> : null}
            <div className="space-y-14">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                  <h2 id={`${s.id}-title`} className="flex items-baseline gap-4 font-display text-2xl leading-snug font-bold text-fg md:text-[1.7rem]">
                    <span aria-hidden className="font-tech text-sm font-semibold text-gradient tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{s.title}</span>
                  </h2>
                  <div aria-hidden className="mt-4 mb-6 h-px w-full bg-gradient-to-r from-brand-azure/40 via-border to-transparent" />
                  <Prose>{s.body}</Prose>
                </section>
              ))}
            </div>

            <div className="mt-16 lg:hidden">
              <OtherDocs current={current} />
            </div>
          </article>
        </div>
      </Container>
    </>
  );
}

function OtherDocs({ current }: { current: string }) {
  return (
    <div className="glass rounded-2xl p-5">
      <p className="kicker">Documentos legales</p>
      <ul className="mt-4 space-y-2">
        {LEGAL_LINKS.map((l) => {
          const active = l.href === current;
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  active ? "bg-surface-2 font-semibold text-fg" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                <span>{l.label}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
