import { photo, photoSrc } from "@/content/media";
import { cn } from "@/lib/asset";

/**
 * Real photo of the operation (basePath-safe), with intrinsic size from
 * content/media.ts. Use `className` for object-fit / sizing.
 */
export default function AboutPhoto({
  slug,
  size = "lg",
  className,
  alt,
}: {
  slug: string;
  size?: "lg" | "sm";
  className?: string;
  /** Override the default alt (pass "" for purely decorative duplicates) */
  alt?: string;
}) {
  const p = photo(slug);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoSrc(slug, size)}
      alt={alt ?? p.alt}
      width={p.w}
      height={p.h}
      loading="lazy"
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
