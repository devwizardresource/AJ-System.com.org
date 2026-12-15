"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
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
 * Compact, opaque notice about technically necessary storage.
 * - Mobile: slim bottom sheet (one short line + inline button), flush with the
 *   bottom edge so it never covers the hero CTAs.
 * - ≥sm: small card at bottom-left (the WhatsApp button lives at bottom-right).
 * While visible it sets `data-cookie-open` on <html> so global CSS can lift
 * floating elements (WhatsApp FAB) above the sheet on mobile.
 */
export default function CookieNotice() {
  const acknowledged = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (acknowledged) return;
    const root = document.documentElement;
    root.setAttribute("data-cookie-open", "");
    return () => root.removeAttribute("data-cookie-open");
  }, [acknowledged]);

  if (acknowledged) return null;

  return (
    <div
      role="region"
      aria-label="Aviso sobre cookies y almacenamiento local"
      className="fixed inset-x-0 bottom-0 z-40 animate-fade-up sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[21rem]"
    >
      <div className="flex items-center gap-3 rounded-t-2xl border-t border-border bg-surface-solid px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lift sm:items-start sm:rounded-2xl sm:border sm:p-4">
        <span
          aria-hidden
          className="hidden h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-accent ring-1 ring-border sm:grid"
        >
          <ShieldCheckIcon className="h-4.5 w-4.5" gradient />
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:flex-col sm:items-stretch sm:gap-3">
          <p className="min-w-0 flex-1 text-[0.8rem] leading-snug text-fg-muted sm:text-[0.85rem] sm:leading-relaxed">
            <span className="sm:hidden">Solo almacenamiento técnico necesario, sin rastreo. </span>
            <span className="hidden sm:inline">
              <span className="font-semibold text-fg">Sin rastreo ni publicidad.</span> Solo usamos almacenamiento local
              técnicamente necesario.{" "}
            </span>
            <Link href="/legal/cookies/" className="font-medium whitespace-nowrap text-accent underline underline-offset-2">
              Más información
            </Link>
          </p>
          <button
            type="button"
            onClick={acknowledge}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-gradient-cta px-4 font-gothic text-sm font-semibold text-white shadow-soft transition hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 sm:self-end sm:px-5"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
