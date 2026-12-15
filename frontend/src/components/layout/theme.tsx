"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/asset";

import { THEME_STORAGE_KEY } from "@/components/legal/storage";

export const THEME_KEY = THEME_STORAGE_KEY;

/**
 * Inline, render-blocking script for <head>: applies the saved theme before
 * first paint (no flash). Default is LIGHT (white) unless the user chose dark.
 * Also marks <html class="js"> so scroll-reveal only hides content when JS runs.
 */
export const themeInitScript = `(function(){document.documentElement.classList.add('js');try{var q=new URLSearchParams(location.search).get('theme');if(q==='dark'||q==='light'){localStorage.setItem('${THEME_KEY}',q);}var t=localStorage.getItem('${THEME_KEY}');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with class set by the inline head script
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
    setDark(next);
  }

  // Action-style label that changes with the state; no aria-pressed (it would contradict the label)
  const label = dark ? "Activar modo claro" : "Activar modo oscuro";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "relative grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-border-strong hover:text-accent",
        className,
      )}
    >
      <SunIcon className={cn("absolute h-5 w-5 transition-all duration-500", dark ? "scale-50 rotate-90 opacity-0" : "scale-100 opacity-100")} />
      <MoonIcon className={cn("absolute h-5 w-5 transition-all duration-500", dark ? "scale-100 opacity-100" : "scale-50 -rotate-90 opacity-0")} />
    </button>
  );
}
