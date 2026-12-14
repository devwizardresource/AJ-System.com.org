"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo, Wordmark } from "@/components/brand/Brand";
import { CloseIcon, MenuIcon } from "@/components/icons/BrandIcons";
import { buttonClass } from "@/components/ui/primitives";
import { ThemeToggle } from "@/components/layout/theme";
import { NAV } from "@/lib/site";
import { cn } from "@/lib/asset";

function normalize(p: string) {
  return p.replace(/\/+$/, "") || "/";
}

export default function Navbar() {
  const pathname = normalize(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI on navigation
    setOpen(false);
  }, [pathname]);

  // lock scroll + Escape to close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const h = normalize(href);
    return h === "/" ? pathname === "/" : pathname.startsWith(h);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "glass shadow-soft border-x-0 border-t-0" : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-surface-solid focus:px-4 focus:py-2 focus:text-fg"
      >
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="AJ System — inicio">
          <BrandLogo size={46} priority className="h-11 w-11" />
          <Wordmark className="hidden text-[0.95rem] sm:inline" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 font-gothic text-sm font-medium transition-colors",
                  isActive(n.href) ? "text-accent" : "text-fg-muted hover:text-fg",
                )}
              >
                {n.label}
                {isActive(n.href) ? (
                  <span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand" />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contacto/" className={buttonClass("primary", "md", "hidden sm:inline-flex")}>
            Solicitar cotización
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        className="border-t border-border bg-surface-solid/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-6">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-border py-4 font-display text-lg font-semibold",
                  isActive(n.href) ? "text-accent" : "text-fg",
                )}
              >
                {n.label}
                <span aria-hidden className="font-tech text-xs text-fg-subtle">→</span>
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Link href="/contacto/" onClick={() => setOpen(false)} className={buttonClass("primary", "lg", "w-full")}>
              Solicitar cotización
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
