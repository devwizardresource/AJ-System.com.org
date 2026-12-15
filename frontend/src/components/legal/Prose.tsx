import type { ReactNode } from "react";
import { cn } from "@/lib/asset";

/**
 * Typography helpers for long-form text (legal documents and articles).
 * No typography plugin: descendant selectors style plain <p>, <a>, <strong>, <h3>.
 */
export const proseClass = cn(
  "font-sans text-[1.0125rem] leading-[1.8] text-fg-muted",
  "[&>*+*]:mt-5",
  "[&_strong]:font-semibold [&_strong]:text-fg",
  "[&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:decoration-from-font [&_a]:underline-offset-4 [&_a:hover]:decoration-2",
  "[&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-fg",
);

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(proseClass, className)}>{children}</div>;
}

/** Bullet (or numbered) list with gradient node markers */
export function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="relative pl-8">
          {ordered ? (
            <span
              aria-hidden
              className="absolute top-[0.2rem] left-0 grid h-5.5 w-5.5 place-items-center rounded-md border border-border bg-surface-solid font-tech text-[0.6rem] font-semibold text-accent"
            >
              {i + 1}
            </span>
          ) : (
            <span aria-hidden className="absolute top-[0.72rem] left-1.5 h-2 w-2 rounded-full bg-gradient-brand ring-4 ring-brand-violet/10" />
          )}
          {item}
        </li>
      ))}
    </Tag>
  );
}

/** Highlighted box (summaries, notices) */
export function Callout({ title, children, className }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-gradient glass relative rounded-2xl p-6 shadow-soft md:p-7", className)}>
      {title ? <p className="kicker mb-3">{title}</p> : null}
      <div className="space-y-3 text-fg-muted">{children}</div>
    </div>
  );
}

/** Key/value grid used for "responsable" data and storage tables */
export function DataList({ rows }: { rows: { label: ReactNode; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-tech text-[0.65rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase sm:pt-1">{r.label}</dt>
          <dd className="text-fg">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
