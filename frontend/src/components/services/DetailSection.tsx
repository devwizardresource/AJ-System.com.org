import type { ReactNode } from "react";
import type { IconProps } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

/**
 * Numbered section of a service detail page. The scroll margin clears the
 * fixed navbar plus the sticky in-page nav on mobile. `kickerShort` replaces
 * the kicker below `sm` so the Tektur label stays on one line at 360px.
 */
export default function DetailSection({
  id,
  index,
  kicker,
  kickerShort,
  title,
  Icon,
  children,
  className,
}: {
  id: string;
  index: number;
  kicker: string;
  kickerShort?: string;
  title: ReactNode;
  Icon: (p: IconProps) => React.ReactElement;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-titulo`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("scroll-mt-36 lg:scroll-mt-28", className)}>
      <header className="flex items-start gap-4">
        <span className="border-gradient relative mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface-solid shadow-soft">
          <Icon gradient className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="kicker flex items-center gap-2 tracking-[0.14em] sm:tracking-[0.18em]">
            <span className="text-fg-subtle">{String(index).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-5 shrink-0 bg-gradient-brand" />
            {kickerShort ? (
              <>
                <span className="sm:hidden">{kickerShort}</span>
                <span className="hidden sm:inline">{kicker}</span>
              </>
            ) : (
              kicker
            )}
          </p>
          <h2 id={headingId} className="mt-2 font-display text-2xl leading-tight font-bold tracking-tight text-fg sm:text-3xl">
            {title}
          </h2>
        </div>
      </header>
      <div className="mt-8">{children}</div>
    </section>
  );
}
