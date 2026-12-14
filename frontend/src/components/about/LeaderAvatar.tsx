import type { Leader } from "@/content/team";
import { area } from "@/content/areas";
import { asset, cn } from "@/lib/asset";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/**
 * Leader portrait. Uses `leader.photo` when a real professional photo exists;
 * otherwise an elegant placeholder: initials inside a gradient ring in the
 * area colour, with the area icon as a badge.
 */
export default function LeaderAvatar({
  leader,
  size = "md",
  className,
}: {
  leader: Leader;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const a = area(leader.areaId);
  const dim = size === "sm" ? "h-12 w-12" : size === "lg" ? "h-28 w-28" : "h-20 w-20";
  const text = size === "sm" ? "text-sm" : size === "lg" ? "text-3xl" : "text-xl";
  const badge = size === "sm" ? "h-5 w-5 -right-0.5 -bottom-0.5" : size === "lg" ? "h-10 w-10 right-0 bottom-0" : "h-8 w-8 -right-0.5 -bottom-0.5";
  const icon = size === "sm" ? "h-3 w-3" : size === "lg" ? "h-5 w-5" : "h-4 w-4";

  return (
    <span className={cn("relative inline-grid shrink-0", dim, className)}>
      {/* Gradient ring: area colour → brand violet → area colour */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full p-[2px]"
        style={{ background: `conic-gradient(from 210deg, ${a.color}, #3845c4, #c824e4, ${a.color})` }}
      >
        <span className="block h-full w-full rounded-full bg-surface-solid" />
      </span>
      {leader.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(leader.photo)}
          alt={`Retrato de ${leader.name}, ${leader.role}`}
          width={224}
          height={224}
          loading="lazy"
          decoding="async"
          className="relative m-[4px] h-[calc(100%-8px)] w-[calc(100%-8px)] rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden
          className={cn(
            "relative m-[4px] grid place-items-center rounded-full font-tech font-bold tracking-wider text-white",
            text,
          )}
          style={{
            background: `radial-gradient(circle at 30% 25%, ${a.color} 0%, #3845c4 60%, #1a1f5e 100%)`,
          }}
        >
          {initials(leader.name)}
        </span>
      )}
      <span
        aria-hidden
        className={cn("absolute grid place-items-center rounded-full bg-surface-solid shadow-soft ring-1 ring-border", badge)}
        style={{ color: a.color }}
      >
        <a.Icon className={icon} />
      </span>
    </span>
  );
}
