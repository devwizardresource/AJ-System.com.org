/**
 * AJ System custom iconography.
 * All icons: 24×24 grid, 1.6 stroke, rounded joins, a "node" motif (small
 * circles) that ties them to the integration idea of the brand ring.
 *
 * `gradient` paints the stroke with the brand gradient defined once in
 * <BrandDefs/> (rendered in the root layout).
 */
import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & { gradient?: boolean; title?: string };

function Base({ gradient, title, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={gradient ? "url(#ajs-grad)" : "currentColor"}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/** Gerencia — dirección: hexágono con trayectoria ascendente */
export function GerenciaIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z" />
      <path d="m7.5 14.5 3-3 2 2 4-4.5" />
      <path d="M14 9h2.5v2.5" />
      <circle cx="7.5" cy="14.5" r=".9" fill="currentColor" stroke="none" />
    </Base>
  );
}

/** Ingeniería — chip con código */
export function IngenieriaIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
      <path d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5" />
      <path d="m10 10-2 2 2 2M14 10l2 2-2 2" />
    </Base>
  );
}

/** Logística — caja con ruta */
export function LogisticaIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 8.2 10 4.5l7 3.7v7.6l-7 3.7-7-3.7z" />
      <path d="m3 8.2 7 3.7 7-3.7M10 11.9v7.6" />
      <path d="M17 15.5c2 0 3.8-.6 3.8-2.6 0-1.8-1.8-2.3-1.8-3.8 0-1 .8-1.6 1.8-1.6" strokeDasharray="1.6 1.8" />
      <circle cx="20.8" cy="7.5" r="1" />
    </Base>
  );
}

/** Soporte técnico — diadema con pulso */
export function SoporteIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.6" />
      <path d="M19 19c0 1.6-1.6 2.5-4 2.5h-1.5" />
      <path d="M9 12h1.6l1-2 1.6 4 1-2H16" />
    </Base>
  );
}

/** Jurídica — escudo con documento y sello */
export function JuridicaIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 2.8 19.5 5.6v5.6c0 4.8-3.2 8.3-7.5 10-4.3-1.7-7.5-5.2-7.5-10V5.6z" />
      <path d="M12 7v10M8 9.5h8" />
      <path d="m8 9.5-1.6 3.4a1.8 1.8 0 0 0 3.2 0zM16 9.5l-1.6 3.4a1.8 1.8 0 0 0 3.2 0z" />
    </Base>
  );
}

/** Contabilidad — barras con moneda */
export function ContabilidadIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 20.5h17" />
      <rect x="5" y="12" width="3" height="6" rx=".8" />
      <rect x="10.5" y="8.5" width="3" height="9.5" rx=".8" />
      <circle cx="17.5" cy="8" r="3.5" />
      <path d="M17.5 6.4v3.2M16.4 7.2c.2-.5.6-.8 1.1-.8.7 0 1.1.4 1.1.9 0 1.2-2.2.6-2.2 1.7 0 .5.5.9 1.1.9.5 0 .9-.3 1.1-.8" strokeWidth={1.1} />
      <path d="M16 14v4h3v-4" />
    </Base>
  );
}

/** Línea: Servicios tecnológicos — engranaje + chispa */
export function ServiciosIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="11" cy="13" r="3" />
      <path d="M11 6.5v1.8M11 17.7v1.8M4.5 13h1.8M15.7 13h1.8M6.4 8.4l1.3 1.3M14.3 16.3l1.3 1.3M6.4 17.6l1.3-1.3M14.3 9.7l1.3-1.3" />
      <path d="M19 2.5v3M17.5 4h3" />
    </Base>
  );
}

/** Línea: Venta de equipos — portátil + monitor */
export function EquiposIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="7" y="3.5" width="14" height="10" rx="1.6" />
      <path d="M12 17h6M15 13.5V17" />
      <rect x="2.5" y="9.5" width="8" height="6" rx="1.2" />
      <path d="M1.5 18.5h10" />
    </Base>
  );
}

/** Línea: Software — ventana con nodos */
export function SoftwareIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.4" />
      <path d="M2.5 8.5h19" />
      <circle cx="5.3" cy="6.3" r=".6" fill="currentColor" stroke="none" />
      <circle cx="7.4" cy="6.3" r=".6" fill="currentColor" stroke="none" />
      <path d="m8 12.5-2 2 2 2M16 12.5l2 2-2 2M13 11.5l-2 6" />
    </Base>
  );
}

/* ---- Generic UI icons ---- */
export function ArrowRightIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Base>
  );
}
export function CheckIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m4.5 12.5 4.5 4.5 10.5-11" />
    </Base>
  );
}
export function MailIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.4" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Base>
  );
}
export function PhoneIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4V17a3 3 0 0 1-3.3 3A16 16 0 0 1 3.6 6.8 3 3 0 0 1 6.6 3.5z" />
    </Base>
  );
}
export function ClockIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Base>
  );
}
export function MapPinIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Base>
  );
}
export function SunIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </Base>
  );
}
export function MoonIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
    </Base>
  );
}
export function MenuIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Base>
  );
}
export function CloseIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  );
}
export function PlayIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
    </Base>
  );
}
export function PauseIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8 5v14M16 5v14" strokeWidth={2.6} />
    </Base>
  );
}
export function ShieldCheckIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 2.8 19.5 5.6v5.6c0 4.8-3.2 8.3-7.5 10-4.3-1.7-7.5-5.2-7.5-10V5.6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </Base>
  );
}
export function SparkIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
    </Base>
  );
}
export function WhatsAppIcon({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 0 0-2.9-7.01A9.83 9.83 0 0 0 12.04 2zm.01 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06a6.74 6.74 0 0 1-1.99-1.22 7.43 7.43 0 0 1-1.37-1.71c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29z" />
    </svg>
  );
}

/** Hidden SVG with shared gradient definitions. Render once in the root layout. */
export function BrandDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="pointer-events-none absolute" focusable="false">
      <defs>
        <linearGradient id="ajs-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1ccaed" />
          <stop offset=".45" stopColor="#3845c4" />
          <stop offset="1" stopColor="#c824e4" />
        </linearGradient>
        <linearGradient id="ajs-grad-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1ccaed" />
          <stop offset=".5" stopColor="#3845c4" />
          <stop offset="1" stopColor="#c824e4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
