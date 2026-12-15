"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { VIDEOS, posterSrc, videoSrc, type Video } from "@/content/media";
import { PauseIcon, PlayIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

const RM_QUERY = "(prefers-reduced-motion: reduce)";
/** Literal classes so Tailwind generates them; 1–2 reels don't leave empty columns */
const MD_COLS: Record<number, string> = {
  0: "md:grid-cols-1",
  1: "md:grid-cols-1 md:max-w-xs",
  2: "md:grid-cols-2 md:max-w-2xl",
  3: "md:grid-cols-3",
};

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(RM_QUERY).matches,
    () => true, // server: assume reduced (no autoplay) until hydrated
  );
}

/** "0:25" → "PT0M25S" */
function isoDuration(d: string) {
  const [m = "0", s = "0"] = d.split(":");
  return `PT${Number(m)}M${Number(s)}S`;
}

/**
 * Vertical 9:16 "reels" of AJ System's real operation.
 * Muted, inline, looped; autoplay only while visible and when the user has not
 * requested reduced motion. Every reel has an explicit play/pause button.
 */
export default function VideoReels({ slugs, className }: { slugs?: string[]; className?: string }) {
  const list = slugs && slugs.length ? VIDEOS.filter((v) => slugs.includes(v.slug)) : VIDEOS;
  return (
    <div className={className}>
      <ul
        aria-label="Videos de nuestra operación"
        className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-1 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:gap-5 ${MD_COLS[Math.min(list.length, 3)]} md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden`}
      >
        {list.map((v, i) => (
          <li key={v.slug} className="w-[72%] max-w-[300px] shrink-0 snap-center sm:w-[44%] md:w-auto md:max-w-none">
            <ReelCard video={v} index={i} />
          </li>
        ))}
      </ul>
      {list.length > 1 ? (
        <p className="mt-2 flex items-center gap-2 font-gothic text-xs text-fg-subtle md:hidden" aria-hidden>
          <span className="h-px w-6 bg-gradient-brand" />
          Desliza para ver más videos
        </p>
      ) : null}
    </div>
  );
}

function ReelCard({ video, index }: { video: Video; index: number }) {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  // The poster is a lazy <img> (the native `poster` attribute downloads eagerly);
  // it is hidden once the first frame is on screen.
  const [started, setStarted] = useState(false);
  const descId = useId();

  // Autoplay while in viewport (unless reduced motion or the user paused it)
  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          if (!reduced && !userPaused.current && el.paused) el.play().catch(() => {});
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: [0, 0.55, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <article className="group relative">
      {/* Phone-like glass frame */}
      <div className="glass border-gradient relative rounded-[2rem] p-2 shadow-lift transition-transform duration-500 group-hover:-translate-y-1">
        <div className="@container relative aspect-[9/16] overflow-hidden rounded-[1.55rem] bg-[#050816]">
          <video
            ref={videoRef}
            src={videoSrc(video.slug)}
            muted
            playsInline
            loop
            preload="none"
            disablePictureInPicture
            aria-label={`Video: ${video.title}`}
            aria-describedby={descId}
            onPlay={() => setPlaying(true)}
            onPlaying={() => setStarted(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterSrc(video.slug)}
            alt=""
            aria-hidden
            width={540}
            height={960}
            loading="lazy"
            decoding="async"
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              started && "opacity-0",
            )}
          />

          {/* Top scrim so the status row stays legible on bright frames */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050816]/75 to-transparent"
          />

          {/* Notch + status */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 pt-3">
            <span className="font-tech text-[0.6rem] font-semibold tracking-[0.12em] whitespace-nowrap text-white">
              REEL {String(index + 1).padStart(2, "0")}
            </span>
            <span className="hidden h-1.5 w-10 rounded-full bg-white/25 @[16rem]:block" />
            <span className="flex items-center gap-1.5 font-tech text-[0.6rem] font-semibold tracking-[0.1em] whitespace-nowrap text-white">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  playing ? "animate-pulse-dot bg-[#1ccaed]" : "bg-white/50",
                )}
              />
              {playing ? "PLAY" : "PAUSA"}
            </span>
          </div>

          {/* Bottom info over gradient */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,8,22,0.92)_0%,rgba(5,8,22,0.55)_30%,transparent_58%)]"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
            <div className="min-w-0 flex-1">
              <time
                dateTime={isoDuration(video.duration)}
                className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-tech text-[0.6rem] font-semibold tracking-[0.08em] text-white backdrop-blur"
              >
                {video.duration}
              </time>
              <h3 className="mt-2 font-display text-base leading-tight font-bold text-white">{video.title}</h3>
              <p id={descId} className="mt-1 line-clamp-4 text-xs leading-relaxed text-white/80">
                {video.description}
              </p>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={`${playing ? "Pausar" : "Reproducir"} video: ${video.title}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#0b1230] shadow-lift transition-transform duration-300 hover:scale-105 focus-visible:outline-[#5fe0ff]"
            >
              {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
