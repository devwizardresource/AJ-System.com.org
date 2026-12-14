import { area, type AreaId } from "@/content/areas";
import { cn } from "@/lib/asset";

/**
 * Area chip with its colour and icon. `role` adds a "Líder"/"Apoyo" label.
 * The colour is used only for the icon/dot (decoration); text stays on tokens
 * so contrast is correct in both themes.
 */
export function AreaBadge({
  id,
  role,
  size = "md",
  className,
}: {
  id: AreaId;
  role?: "lead" | "support";
  size?: "sm" | "md";
  className?: string;
}) {
  const a = area(id);
  const Icon = a.Icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-surface font-gothic font-semibold text-fg",
        size === "sm" ? "py-1 pr-3 pl-1 text-xs" : "py-1.5 pr-3.5 pl-1.5 text-sm",
        role === "lead" ? "border-border-strong" : "border-border",
        className,
      )}
      style={role === "lead" ? { boxShadow: `0 6px 18px -10px ${a.color}` } : undefined}
    >
      <span
        aria-hidden
        className={cn("grid shrink-0 place-items-center rounded-full", size === "sm" ? "h-5 w-5" : "h-6 w-6")}
        style={{ color: a.color, background: `color-mix(in srgb, ${a.color} 16%, transparent)` }}
      >
        <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      </span>
      {a.short}
      {role ? (
        <span className="font-tech text-[0.55rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">
          {role === "lead" ? "Líder" : "Apoyo"}
        </span>
      ) : null}
    </span>
  );
}

/** Compact row of coloured area icons (e.g. supporting areas on a card). */
export function AreaDots({ ids, label = "Con apoyo de" }: { ids: AreaId[]; label?: string }) {
  if (!ids.length) return null;
  return (
    <div className="flex items-center gap-2">
      <span className="font-tech text-[0.6rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">{label}</span>
      <ul className="flex -space-x-1.5">
        {ids.map((id) => {
          const a = area(id);
          const Icon = a.Icon;
          return (
            <li
              key={id}
              title={a.name}
              className="grid h-7 w-7 place-items-center rounded-full border-2 border-bg bg-surface-solid"
              style={{ color: a.color }}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="sr-only">{a.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
