"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ShieldCheckIcon } from "@/components/icons/BrandIcons";
import { COOKIE_ACK_KEY } from "./storage";

const EVENT = "ajs-cookies-ack-change";
/** Fallback when localStorage is unavailable (private mode, blocked storage) */
let memoryAck = false;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function getSnapshot(): boolean {
  if (memoryAck) return true;
  try {
    return window.localStorage.getItem(COOKIE_ACK_KEY) !== null;
  } catch {
    return false;
  }
}

/** On the server (and during hydration) treat it as acknowledged → renders nothing, no mismatch */
function getServerSnapshot(): boolean {
  return true;
}

function acknowledge() {
  memoryAck = true;
  try {
    window.localStorage.setItem(COOKIE_ACK_KEY, new Date().toISOString());
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Small, unobtrusive notice about technically necessary storage.
 * Bottom-left on ≥sm (clear of the WhatsApp button at bottom-right);
 * full width above the WhatsApp button on mobile.
 */
export default function CookieNotice() {
  const acknowledged = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (acknowledged) return null;

  return (
    <div
      role="region"
      aria-label="Aviso sobre cookies y almacenamiento local"
      className="fixed inset-x-3 bottom-[5.25rem] z-40 animate-fade-up sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <div className="border-gradient glass relative rounded-2xl p-4 shadow-lift sm:p-5">
        <div className="flex items-start gap-3">
          <span aria-hidden className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-solid text-accent ring-1 ring-border">
            <ShieldCheckIcon className="h-4.5 w-4.5" gradient />
          </span>
          <div className="min-w-0">
            <p className="font-tech text-[0.62rem] font-semibold tracking-[0.18em] text-accent uppercase">Privacidad</p>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-fg-muted">
              Solo usamos almacenamiento técnicamente necesario para recordar tus preferencias. Sin rastreo ni publicidad. Más
              información en la{" "}
              <Link href="/legal/cookies/" className="font-medium text-accent underline underline-offset-2">
                política de cookies
              </Link>{" "}
              y la{" "}
              <Link href="/legal/privacidad/" className="font-medium text-accent underline underline-offset-2">
                política de privacidad
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={acknowledge}
            className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-brand px-5 font-gothic text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
