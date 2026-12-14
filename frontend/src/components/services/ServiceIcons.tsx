/**
 * Extra icons used by the services pages. Same grid/stroke language as
 * components/icons/BrandIcons.tsx (24×24, 1.6 stroke, node motif).
 */
import type { IconProps } from "@/components/icons/BrandIcons";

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

/** Necesidad — objetivo con punto central */
export function TargetIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3" />
    </Base>
  );
}

/** Descripción — documento con líneas */
export function DocumentIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6 2.8h8.2L19 7.6v13.6H6z" />
      <path d="M14 2.8v5h5" />
      <path d="M9 12h7M9 15.5h7M9 19h4" />
    </Base>
  );
}

/** Alcance — capas apiladas */
export function LayersIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m12 3 9 4.8-9 4.8-9-4.8z" />
      <path d="m3 12 9 4.8 9-4.8" />
      <path d="m3 16.2 9 4.8 9-4.8" />
    </Base>
  );
}

/** Metodología — ruta con nodos */
export function RouteIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="5.5" cy="5.5" r="2.2" />
      <circle cx="18.5" cy="18.5" r="2.2" />
      <path d="M7.7 5.5h7.8a3 3 0 0 1 0 6h-7a3 3 0 0 0 0 6h7.8" />
    </Base>
  );
}

/** Beneficios — estrella / destello en círculo */
export function StarIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m12 3.2 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.6l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z" />
    </Base>
  );
}

/** Entregables — paquete con check */
export function DeliverableIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 7.5 12 3.5l8 4v9l-8 4-8-4z" />
      <path d="m4 7.5 8 4 8-4M12 11.5v9" />
      <path d="m14.6 15.4 1.4 1.4 2.6-2.8" />
    </Base>
  );
}

/** Sectores — edificios */
export function BuildingIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 21h17" />
      <path d="M5 21V5.5L12 3v18" />
      <path d="M12 9h7v12" />
      <path d="M8 8h1M8 11.5h1M8 15h1M15 12.5h1M15 16h1" />
    </Base>
  );
}

/** Áreas — red de nodos */
export function NetworkIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <circle cx="12" cy="13" r="1.4" />
      <path d="M12 7.2v4.4M10.9 13.8 6.6 16.6M13.1 13.8l4.3 2.8" />
    </Base>
  );
}

/** Galería — fotografía */
export function PhotoIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.4" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m3.5 17 5-4.5 3.5 3 3-2.5 5.5 4.5" />
    </Base>
  );
}

/** Cotización — documento con signo */
export function QuoteRequestIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="4" y="3" width="16" height="18" rx="2.4" />
      <path d="M8 7.5h8M8 11h5" />
      <path d="M14.5 14.5h-2a1.25 1.25 0 0 0 0 2.5h1a1.25 1.25 0 0 1 0 2.5h-2M13 13.5v1M13 19.5v1" />
    </Base>
  );
}
