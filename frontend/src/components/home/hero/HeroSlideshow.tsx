"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { HERO_SLIDES, photo, photoSrc } from "@/content/media";
import { PauseIcon, PlayIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

/** Time each photo stays on screen (ms) */
export const HERO_INTERVAL = 7000;
const N = HERO_SLIDES.length;

type Ctx = {
  index: number;
  playing: boolean;
  /** user intends autoplay (independent of tab visibility) */
  wantsPlay: boolean;
  /** bitmask of slides allowed to mount (lazy mounting) */
  mounted: number;
  goTo: (i: number) => void;
  toggle: () => void;
};

const SlideshowContext = createContext<Ctx | null>(null);

function useSlideshow() {
  const ctx = useContext(SlideshowContext);
  if (!ctx) throw new Error("Hero slideshow parts must be inside <HeroSlideshowProvider>");
  return ctx;
}

/* prefers-reduced-motion as an external store (no setState in effects) */
const RM_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getRM = () => window.matchMedia(RM_QUERY).matches;
const getRMServer = () => false;

/* document visibility as an external store */
function subscribeVis(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}
const getHidden = () => document.hidden;
const getHiddenServer = () => false;

const bit = (i: number) => 1 << i;

/**
 * State holder for the hero slideshow. Children (the hero markup) stay
 * server-rendered; only <HeroBackdrop/> and <HeroControls/> consume it.
 */
export function HeroSlideshowProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeRM, getRM, getRMServer);
  const hidden = useSyncExternalStore(subscribeVis, getHidden, getHiddenServer);
  const [index, setIndex] = useState(0);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  // Only the first photo is in the initial HTML; the rest mount progressively.
  const [mounted, setMounted] = useState(bit(0));

  const wantsPlay = userChoice ?? !reduced;
  const playing = wantsPlay && !hidden;

  const goTo = useCallback((i: number) => {
    const next = ((i % N) + N) % N;
    setIndex(next);
    // mount the target and pre-mount the one after it so it is decoded before its turn
    setMounted((m) => m | bit(next) | bit((next + 1) % N));
  }, []);

  const toggle = useCallback(() => setUserChoice(!wantsPlay), [wantsPlay]);

  // Pre-mount the 2nd slide once the page has settled (first image has priority).
  useEffect(() => {
    const t = window.setTimeout(() => setMounted((m) => m | bit(1 % N)), 1800);
    return () => window.clearTimeout(t);
  }, []);

  // Autoplay: one timeout per slide; restarts cleanly on pause/resume.
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => goTo(index + 1), HERO_INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, index, goTo]);

  const value = useMemo<Ctx>(
    () => ({ index, playing, wantsPlay, mounted, goTo, toggle }),
    [index, playing, wantsPlay, mounted, goTo, toggle],
  );

  return <SlideshowContext.Provider value={value}>{children}</SlideshowContext.Provider>;
}

/**
 * Full-bleed background: cross-fading real photos with Ken Burns motion,
 * the theme-aware translucent overlay and the tech grid.
 */
export function HeroBackdrop() {
  const { index, playing, mounted } = useSlideshow();

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      {HERO_SLIDES.map((slug, i) => {
        if (!(mounted & bit(i))) return null;
        const p = photo(slug);
        const active = i === index;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slug}
            src={photoSrc(slug, "lg")}
            srcSet={`${photoSrc(slug, "sm")} 720w, ${photoSrc(slug, "lg")} 1600w`}
            sizes="100vw"
            alt=""
            width={p.w}
            height={p.h}
            decoding="async"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out will-change-[opacity,transform]",
              active ? "animate-kenburns opacity-100 [animation-duration:9s]" : "opacity-0",
            )}
            style={{ animationPlayState: playing ? "running" : "paused" }}
          />
        );
      })}

      {/* Theme overlay: white veil (light) / navy (dark) */}
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      {/* Extra veil on small screens where copy spans the full width */}
      <div className="absolute inset-0 bg-bg/55 lg:bg-transparent" />
      {/* Brand light + tech grid */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_80%_40%,color-mix(in_srgb,var(--brand-violet)_16%,transparent),transparent_70%),radial-gradient(40%_40%_at_10%_10%,color-mix(in_srgb,var(--brand-cyan)_14%,transparent),transparent_70%)]" />
      <div className="absolute inset-0 bg-grid-tech opacity-60 mask-fade-b" />
      {/* Blend into the page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

/** Caption of the current photo + slide indicators + accessible pause/play. */
export function HeroControls({ className }: { className?: string }) {
  const { index, playing, wantsPlay, goTo, toggle } = useSlideshow();
  const current = photo(HERO_SLIDES[index]);

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      <p className="inline-flex min-w-0 items-center gap-2 font-gothic text-xs text-fg-muted sm:text-sm">
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 animate-pulse-dot rounded-full bg-brand-cyan" />
        <span className="font-tech text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-accent">Operación real</span>
        <span aria-hidden className="text-fg-subtle">·</span>
        <span className="truncate">{current.caption}</span>
      </p>

      <div className="flex items-center gap-3">
        <div role="group" aria-label="Fotografías de la operación" className="flex items-center gap-1.5">
          {HERO_SLIDES.map((slug, i) => {
            const active = i === index;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver foto ${i + 1} de ${N}: ${photo(slug).caption}`}
                aria-current={active ? "true" : undefined}
                className="group grid h-8 place-items-center px-0.5"
              >
                <span
                  className={cn(
                    "relative block h-1 overflow-hidden rounded-full bg-fg/15 transition-all duration-500 group-hover:bg-fg/30",
                    active ? "w-9" : "w-4",
                  )}
                >
                  {active ? (
                    <span
                      key={`${index}-${playing}`}
                      className="absolute inset-0 origin-left rounded-full bg-gradient-brand"
                      style={
                        playing
                          ? { animation: `ajs-hero-progress ${HERO_INTERVAL}ms linear both` }
                          : undefined
                      }
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={wantsPlay ? "Pausar presentación de fotos" : "Reproducir presentación de fotos"}
          className="glass grid h-9 w-9 place-items-center rounded-full text-fg transition-colors hover:border-border-strong hover:text-accent"
        >
          {wantsPlay ? <PauseIcon className="h-3.5 w-3.5" /> : <PlayIcon className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
