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
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  // close the panel if the viewport grows past the mobile breakpoint
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  // While open: lock scroll, make everything outside the header inert (focus
  // can't escape to the page behind), Escape closes and returns focus.
  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const inerted: Element[] = [];
    for (const el of Array.from(document.body.children)) {
      if (el === header || (header && el.contains(header)) || el.hasAttribute("inert")) continue;
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") continue;
      el.setAttribute("inert", "");
      inerted.push(el);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();

    const panel = panelRef.current;
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      inerted.forEach((el) => el.removeAttribute("inert"));
      // If focus was inside the (now hidden) panel, put it back on the toggle
      if (panel && panel.contains(document.activeElement)) toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const h = normalize(href);
    return h === "/" ? pathname === "/" : pathname.startsWith(h);
  };

  return (
    <header
      ref={headerRef}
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
      <nav
        aria-label="Principal"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:h-20 lg:px-8"
      >
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="AJ System — inicio">
          <BrandLogo size={56} plate priority glow={false} className="h-12 w-12 sm:h-14 sm:w-14" />
          <Wordmark className="text-[0.82rem] sm:text-[1rem]" />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 font-gothic text-sm font-medium whitespace-nowrap transition-colors xl:px-3.5",
                  isActive(n.href) ? "text-accent" : "text-fg-muted hover:text-fg",
                )}
              >
                {n.label}
                {isActive(n.href) ? (
                  <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand xl:inset-x-3.5" />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Link href="/contacto/" className={buttonClass("primary", "md", "hidden px-5 sm:inline-flex")}>
            {/* Short label where space is tight (lg shows 6 nav links); full label on xl */}
            <span className="xl:hidden">Cotizar</span>
            <span className="hidden xl:inline">Solicitar cotización</span>
          </Link>
          <button
            ref={toggleRef}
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

      {/* Mobile panel — scrolls on short / landscape screens */}
      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-border bg-surface-solid/95 backdrop-blur-xl lg:hidden"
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
                <span aria-hidden className="font-tech text-xs text-fg-subtle">
                  →
                </span>
              </Link>
            </li>
          ))}
          <li className="pt-5 pb-2">
            <Link href="/contacto/" onClick={() => setOpen(false)} className={buttonClass("primary", "lg", "w-full")}>
              Solicitar cotización
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
