import { BrandLogo } from "@/components/brand/Brand";
import { cn } from "@/lib/asset";

/**
 * Dark glowing disc with the official logo, sized by its parent (fills 100%).
 * The navy core keeps the silver "System" lettering legible on the white theme.
 * Hook-free, so it can be used from server and client components.
 */
export default function LogoCore({
  className,
  priority = false,
  pulse = true,
}: {
  className?: string;
  priority?: boolean;
  pulse?: boolean;
}) {
  return (
    <span className={cn("relative grid aspect-square place-items-center rounded-full", className)}>
      {/* soft brand halo */}
      <span aria-hidden className="absolute -inset-[18%] rounded-full bg-gradient-brand opacity-25 blur-2xl dark:opacity-35" />
      {pulse ? (
        <span aria-hidden className="absolute inset-0 animate-pulse-dot rounded-full" />
      ) : null}
      <span className="border-gradient relative grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_50%_38%,#1a2660_0%,#0a1030_55%,#050816_100%)] shadow-lift">
        {/* inner highlight */}
        <span aria-hidden className="absolute inset-[6%] rounded-full border border-white/10" />
        <span aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(60%_40%_at_50%_0%,rgba(95,224,255,0.18),transparent_70%)]" />
        <BrandLogo size={320} priority={priority} sizes="(min-width: 1024px) 384px, 70vw" className="relative h-auto w-[74%]" />
      </span>
    </span>
  );
}
