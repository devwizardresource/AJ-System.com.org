"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import { PHOTO_CATEGORIES, galleryPhotos, photo, photoSrc, type Photo, type PhotoCategory } from "@/content/media";
import { ArrowRightIcon, CloseIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

type Filter = PhotoCategory | "all";

const pad = (n: number) => String(n).padStart(2, "0");

/* "Is this a phone?" as an external store (server snapshot: desktop) */
const MOBILE_QUERY = "(max-width: 639.98px)";
function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const getMobileServer = () => false;

/** Default pool: every gallery-safe photo (third-party signage excluded, see media.ts). */
const DEFAULT_PHOTOS = galleryPhotos();

/**
 * Uniform-grid gallery of real AJ System photos with optional category filter,
 * "Ver más" pagination and an accessible lightbox (native modal <dialog>:
 * focus trap, Esc to close, ←/→ to navigate, swipe on touch).
 */
export default function PhotoGallery({
  slugs,
  photos = DEFAULT_PHOTOS,
  filterable = false,
  limit,
  limitMobile,
  className,
}: {
  /** Explicit list of slugs (takes precedence over `photos`) */
  slugs?: string[];
  /** Photo pool; defaults to galleryPhotos() */
  photos?: Photo[];
  filterable?: boolean;
  /** Photos shown before "Ver más" (use a multiple of 2, 3 and 4, e.g. 12) */
  limit?: number;
  /** Smaller limit for phones (< 640px) */
  limitMobile?: number;
  className?: string;
}) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobile, getMobileServer);
  const max = isMobile && limitMobile ? limitMobile : limit;
  const items = useMemo<Photo[]>(() => (slugs && slugs.length ? slugs.map(photo) : photos), [slugs, photos]);
  const categories = useMemo(
    () => (Object.keys(PHOTO_CATEGORIES) as PhotoCategory[]).filter((c) => items.some((p) => p.category === c)),
    [items],
  );

  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(() => (filter === "all" ? items : items.filter((p) => p.category === filter)), [items, filter]);
  const hasMore = typeof max === "number" && max > 0 && filtered.length > max;
  const visible = hasMore && !expanded ? filtered.slice(0, max) : filtered;

  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = active !== null;
  const current = active !== null ? visible[active] : undefined;
  const total = visible.length;

  const openAt = (i: number) => {
    triggerRef.current = itemRefs.current[i] ?? null;
    setActive(i);
  };
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (delta: number) => setActive((i) => (i === null || total === 0 ? i : (i + delta + total) % total)),
    [total],
  );

  // Sync React state with the native modal dialog
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (!isOpen) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) d.showModal();
    // Lock page scroll while the lightbox is open
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [isOpen]);

  // Preload neighbours for instant navigation
  useEffect(() => {
    if (active === null || total < 2) return;
    [visible[(active + 1) % total], visible[(active - 1 + total) % total]].forEach((p) => {
      if (!p) return;
      const img = new Image();
      img.src = photoSrc(p.slug, "lg");
    });
  }, [active, total, visible]);

  const onDialogClose = () => {
    setActive(null);
    const t = triggerRef.current;
    if (t && t.isConnected) t.focus({ preventScroll: true });
  };

  const onDialogKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Tab") {
      // Explicit focus trap (in addition to the native modal inertness)
      const focusables = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"),
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  // Clicks on empty areas (header row, stage, caption strip) close the lightbox;
  // buttons, the photo and the caption text are excluded.
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    const t = e.target as HTMLElement;
    if (t === e.currentTarget || t.dataset.backdrop !== undefined) close();
  };

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
  };

  const selectFilter = (f: Filter) => {
    setFilter(f);
    setExpanded(false);
  };

  const showMore = () => {
    const firstNew = max ?? 0;
    setExpanded(true);
    requestAnimationFrame(() => itemRefs.current[firstNew]?.focus());
  };

  return (
    <div className={className}>
      {filterable && categories.length > 1 ? (
        <div
          className="-mx-5 mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filtrar fotos por categoría"
        >
          {(["all", ...categories] as Filter[]).map((c) => {
            const selected = filter === c;
            const count = c === "all" ? items.length : items.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={selected}
                onClick={() => selectFilter(c)}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 font-gothic text-sm font-semibold whitespace-nowrap transition-all duration-300",
                  selected
                    ? "border-transparent bg-gradient-cta text-white shadow-soft"
                    : "glass text-fg-muted hover:border-border-strong hover:text-fg",
                )}
              >
                {c === "all" ? "Todas" : PHOTO_CATEGORIES[c]}
                <span
                  className={cn(
                    "font-tech text-[0.62rem] tracking-[0.08em]",
                    selected ? "text-white/85" : "text-fg-subtle",
                  )}
                >
                  {pad(count)}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {`Mostrando ${visible.length} de ${filtered.length} fotos`}
      </p>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" aria-label="Galería de fotos de nuestro trabajo">
        {visible.map((p, i) => (
          <li key={p.slug}>
            <button
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              onClick={() => openAt(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface-2 text-left shadow-soft transition-shadow duration-300 hover:shadow-lift"
              aria-label={`Ampliar foto: ${p.caption}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoSrc(p.slug, "sm")}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,8,22,0.88),rgba(5,8,22,0.25)_45%,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4"
              >
                <span className="block font-tech text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-[#5fe0ff]">
                  {PHOTO_CATEGORIES[p.category]}
                </span>
                <span className="mt-1 block font-gothic text-sm font-semibold leading-snug text-white">{p.caption}</span>
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute top-2.5 right-2.5 grid h-8 w-8 scale-90 place-items-center rounded-full bg-white/90 text-[#0b1230] opacity-0 shadow-soft transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                  <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {hasMore ? (
        <div className="mt-8 flex justify-center">
          {expanded ? (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="glass inline-flex h-11 items-center gap-2 rounded-full px-6 font-gothic text-sm font-semibold text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
            >
              Ver menos
            </button>
          ) : (
            <button
              type="button"
              onClick={showMore}
              className="group glass inline-flex h-11 items-center gap-2 rounded-full px-6 font-gothic text-sm font-semibold text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
            >
              Ver más fotos
              <span className="font-tech text-[0.65rem] tracking-[0.08em] text-accent">+{pad(filtered.length - (max ?? 0))}</span>
              <ArrowRightIcon className="h-4 w-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          )}
        </div>
      ) : null}

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={onDialogClose}
        onKeyDown={onDialogKeyDown}
        onClick={onDialogClick}
        aria-label={current ? `Foto ampliada: ${current.caption}` : "Foto ampliada"}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-[#050816]/92 backdrop:backdrop-blur-md"
      >
        {current ? (
          <div data-backdrop className="flex h-full w-full flex-col">
            <div data-backdrop className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
              <p className="font-tech text-xs font-semibold tracking-[0.14em] text-white/80" aria-live="polite">
                <span className="text-[#5fe0ff]">{pad((active ?? 0) + 1)}</span> / {pad(total)}
              </p>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-[#5fe0ff]"
                aria-label="Cerrar galería"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div
              data-backdrop
              className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-3 sm:px-20"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <figure data-backdrop className="flex max-h-full max-w-full flex-col items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={current.slug}
                  src={photoSrc(current.slug, "lg")}
                  alt={current.alt}
                  width={current.w}
                  height={current.h}
                  decoding="async"
                  className="max-h-[calc(100dvh-11rem)] w-auto max-w-full animate-fade-up rounded-xl object-contain shadow-lift"
                  draggable={false}
                />
                <figcaption className="mt-4 max-w-2xl px-4 text-center" aria-live="polite">
                  <span className="block font-tech text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#5fe0ff]">
                    {PHOTO_CATEGORIES[current.category]}
                  </span>
                  <span className="mt-1 block font-gothic text-base font-semibold text-white">{current.caption}</span>
                  <span className="mt-1 block text-sm text-white/70">{current.alt}</span>
                </figcaption>
              </figure>

              {total > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#050816]/60 text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-[#5fe0ff] sm:left-5"
                    aria-label="Foto anterior"
                  >
                    <ArrowRightIcon className="h-5 w-5 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#050816]/60 text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-[#5fe0ff] sm:right-5"
                    aria-label="Foto siguiente"
                  >
                    <ArrowRightIcon className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <p data-backdrop className="pb-4 text-center font-gothic text-xs text-white/70 sm:pb-5">
              <span className="hidden sm:inline">Usa las flechas del teclado para navegar · Esc para cerrar</span>
              <span className="sm:hidden">Desliza para ver más fotos</span>
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
