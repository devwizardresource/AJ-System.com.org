import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/asset";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/**
 * Page section with consistent vertical rhythm.
 * tone="plain"  → transparent (ambient backdrop shows through)
 * tone="soft"   → translucent soft band
 * tone="contrast" → dark navy band in both themes (use for emphasis)
 */
export function Section({
  id,
  tone = "plain",
  className,
  children,
  ...rest
}: {
  id?: string;
  tone?: "plain" | "soft" | "contrast";
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"section">, "id" | "className" | "children">) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-28",
        // no backdrop-blur: the ambient backdrop is already pre-blurred (a full-width blur is costly while scrolling)
        tone === "soft" && "bg-bg-soft/85",
        tone === "contrast" && "dark bg-[#050816] text-fg",
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */
/**
 * Eyebrow label in the tech font with a decorative gradient rule.
 * `center` → rules on both sides (for centred headings), so a label that wraps
 * on mobile stays balanced instead of leaving a detached line on the left.
 */
export function Kicker({
  children,
  center = false,
  className,
}: {
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  const rule = <span aria-hidden className="h-px w-5 shrink-0 bg-gradient-brand sm:w-6" />;
  return (
    <p className={cn("kicker inline-flex max-w-full items-center gap-2", center && "justify-center text-center", className)}>
      {rule}
      <span className="min-w-0">{children}</span>
      {center ? rule : null}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  lead,
  align = "left",
  as: As = "h2",
  className,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {kicker ? <Kicker center={align === "center"}>{kicker}</Kicker> : null}
      <As
        className={cn(
          "mt-4 font-display font-bold tracking-tight text-fg",
          As === "h1" ? "text-4xl leading-[1.05] sm:text-5xl lg:text-6xl" : "text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]",
        )}
      >
        {title}
      </As>
      {lead ? <p className="mt-5 font-gothic text-lg leading-relaxed text-fg-muted">{lead}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */
type BtnVariant = "primary" | "secondary" | "ghost" | "light";
const btnBase =
  "group inline-flex items-center justify-center gap-2 rounded-full font-gothic font-semibold transition-all duration-300 focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-60";
const btnSize = { md: "h-11 px-6 text-sm", lg: "h-13 px-7 text-base" } as const;
const btnVariant: Record<BtnVariant, string> = {
  // bg-gradient-cta: every stop ≥ 5.6:1 against white text (bg-gradient-brand is decorative only)
  primary: "bg-gradient-cta text-white shadow-lift hover:-translate-y-0.5 hover:glow-brand",
  secondary: "glass text-fg hover:border-border-strong hover:-translate-y-0.5",
  ghost: "text-fg hover:text-accent",
  light: "bg-white text-[#0b1230] hover:bg-white/90 hover:-translate-y-0.5",
};

export function buttonClass(variant: BtnVariant = "primary", size: keyof typeof btnSize = "md", className?: string) {
  return cn(btnBase, btnSize[size], btnVariant[variant], className);
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: BtnVariant;
  size?: keyof typeof btnSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const inner = (
    <>
      {children}
      {arrow ? <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /> : null}
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        className={buttonClass(variant, size, className)}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {inner}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */
export function Chip({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-tech text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-fg-muted",
        className,
      )}
    >
      {color ? <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: color }} /> : null}
      {children}
    </span>
  );
}

/** Square icon tile with gradient border, used for area / service icons */
export function IconTile({
  children,
  color,
  size = "md",
  className,
}: {
  children: ReactNode;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const s = size === "sm" ? "h-10 w-10 rounded-xl" : size === "lg" ? "h-16 w-16 rounded-2xl" : "h-12 w-12 rounded-xl";
  return (
    <span
      className={cn("border-gradient relative grid shrink-0 place-items-center bg-surface-solid", s, className)}
      style={color ? { color, boxShadow: `0 8px 24px -10px ${color}` } : undefined}
    >
      {children}
    </span>
  );
}
