"use client";

import { useEffect, useState } from "react";
import { AMBIENT_SLIDES, photoSrc } from "@/content/media";

/**
 * Site-wide translucent photo backdrop. Real AJ System photos cross-fade
 * automatically behind every page (fixed, blurred, low opacity), tinted with
 * the brand gradient. Pauses when the tab is hidden; static with reduced motion.
 */
export default function AmbientBackdrop({ interval = 9000 }: { interval?: number }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let timer: number | undefined;
    const start = () => {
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
  }, [interval]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {AMBIENT_SLIDES.map((slug, i) =>
        loaded.has(i) ? (
          <div
            key={slug}
            className="absolute inset-[-40px] bg-cover bg-center transition-opacity duration-[2500ms] ease-in-out"
            style={{
              backgroundImage: `url(${photoSrc(slug, "sm")})`,
              opacity: i === index ? "var(--backdrop-opacity)" : 0,
              filter: "blur(18px) saturate(120%)",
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
