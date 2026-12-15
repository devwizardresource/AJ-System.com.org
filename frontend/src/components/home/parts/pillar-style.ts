import type { PillarId } from "@/content/areas";

/** Accent per business line (taken from the logo spectrum) — decorative only, never behind text. */
export const PILLAR_TINT: Record<PillarId, string> = {
  equipos: "var(--brand-cyan)",
  servicios: "var(--brand-indigo)",
  software: "var(--brand-magenta)",
};

/** Same accents as raw hex, for places that need alpha suffixes or SVG stops. */
export const PILLAR_HEX: Record<PillarId, string> = {
  equipos: "#1ccaed",
  servicios: "#3845c4",
  software: "#c824e4",
};
