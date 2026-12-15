"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AMBIENT_SLIDES, ambientSrc } from "@/content/media";

/* Live "should this rotate?" signal: off with reduced motion, on touch-first
   devices (saves GPU/battery while scrolling) and with Save-Data. Re-evaluates
   when the reduced-motion preference changes. */
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const COARSE_QUERY = "(pointer: coarse)";

function subscribe(onChange: () => void) {
  const mqs = [window.matchMedia(REDUCE_QUERY), window.matchMedia(COARSE_QUERY)];
  mqs.forEach((mq) => mq.addEventListener("change", onChange));
  return () => mqs.forEach((mq) => mq.removeEventListener("change", onChange));
}

function canRotate() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return !saveData && !window.matchMedia(REDUCE_QUERY).matches && !window.matchMedia(COARSE_QUERY).matches;
}

/**
 * Site-wide translucent photo backdrop. Real AJ System photos cross-fade
 * behind every page (fixed, low opacity), tinted with the brand gradient.
 * The images are tiny pre-blurred copies (/media/ambient, <1 KB each), so no
 * CSS blur filter runs on the GPU. Pauses when the tab is hidden; static with
 * reduced motion, on touch devices and with Save-Data.
 */
export default function AmbientBackdrop({ interval = 9000 }: { interval?: number }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const rotate = useSyncExternalStore(subscribe, canRotate, () => false);

  useEffect(() => {
    if (!rotate) return;
    let timer: number | undefined;
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        setIndex((i) => {
          const n = (i + 1) % AMBIENT_SLIDES.length;
          setLoaded((s) => (s.has(n) ? s : new Set(s).add(n)));
          return n;
        });
      }, interval);
    };
    const stop = () => window.clearInterval(timer);
    const onVis = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [interval, rotate]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {AMBIENT_SLIDES.map((slug, i) =>
        loaded.has(i) ? (
          <div
            key={slug}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-[2500ms] ease-in-out"
            style={{
              backgroundImage: `url(${ambientSrc(slug)})`,
              opacity: i === index ? "var(--backdrop-opacity)" : 0,
            }}
          />
        ) : null,
      )}
      {/* brand tint + readability veil */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(28,202,237,0.10),transparent_70%),radial-gradient(50%_45%_at_10%_90%,rgba(200,36,228,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-grid-tech opacity-[0.35] mask-fade-b" />
    </div>
  );
}
