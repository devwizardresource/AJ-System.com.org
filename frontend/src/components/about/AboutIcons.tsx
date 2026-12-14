/**
 * Extra icons for the "Nosotros" page. Same grammar as BrandIcons:
 * 24×24 grid, 1.6 stroke, rounded joins and the small "node" motif.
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

export type AboutIcon = (p: IconProps) => React.ReactElement;

/* ---- Misión / visión ---- */
export function CompassIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2z" />
      <circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none" />
      <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21" />
    </Base>
  );
}

export function HorizonIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M2.5 17.5h19" />
      <path d="M6 17.5a6 6 0 0 1 12 0" />
      <path d="M12 4v3M5.2 7.2l2 2M18.8 7.2l-2 2M2.8 12.6l2.4.6M21.2 12.6l-2.4.6" />
      <path d="M7 20.5h10" strokeDasharray="1.5 2" />
      <circle cx="12" cy="11.5" r=".9" fill="currentColor" stroke="none" />
    </Base>
  );
}

/* ---- Objetivos ---- */
export function TargetIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="11" cy="13" r="8" />
      <circle cx="11" cy="13" r="4.4" />
      <circle cx="11" cy="13" r="1" fill="currentColor" stroke="none" />
      <path d="m11 13 7.5-7.5M16 5.5h2.5V3M18.5 5.5H21" />
    </Base>
  );
}

export function ClientCareIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="9" cy="7.5" r="3.5" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M18.2 9.4c-.9-1.4-3-1-3 .7 0 1.4 1.7 2.4 3 3.4 1.3-1 3-2 3-3.4 0-1.7-2.1-2.1-3-.7z" />
    </Base>
  );
}

export function TruckIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M2.5 6.5h11v9.5h-11z" />
      <path d="M13.5 9.5h4l3.5 3.5v3h-7.5" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
      <path d="M5.5 10.5h4.5" strokeDasharray="1.4 1.6" />
    </Base>
  );
}

export function GrowthIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 20.5h17" />
      <path d="M4.5 16.5 9 12l3.5 3 7-7.5" />
      <path d="M15.5 7.5h4v4" />
      <circle cx="9" cy="12" r=".9" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="15" r=".9" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function InnovationIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M9 17.5h6M9.8 20.5h4.4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.3v.4h6v-.4c0-.5.2-1 .6-1.3A6 6 0 0 0 12 3z" />
      <path d="m10.5 10.5 1.5-1.5 1.5 1.5M12 9v4" />
    </Base>
  );
}

export function TalentIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5" cy="10" r="2.2" />
      <circle cx="19" cy="10" r="2.2" />
      <path d="M7 20a5 5 0 0 1 10 0" />
      <path d="M1.8 18a3.4 3.4 0 0 1 4.6-3.2M22.2 18a3.4 3.4 0 0 0-4.6-3.2" />
    </Base>
  );
}

export function ScaleIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 3.5v17M7.5 20.5h9M5 7h14" />
      <circle cx="12" cy="3.5" r=".9" fill="currentColor" stroke="none" />
      <path d="m5 7-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z" />
    </Base>
  );
}

/* ---- Valores ---- */
export function IntegrityIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6.5 3.5h11l3.5 5-9 12-9-12z" />
      <path d="M3 8.5h18M9.5 3.5 8 8.5l4 12 4-12-1.5-5" />
    </Base>
  );
}

export function HandshakeIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m2.5 11 3.5-4 4 1.5 2-1.5h3l3.5 4" />
      <path d="M2.5 11 7 15.5c.6.6 1.5.6 2 0l.6-.6M21.5 11 17 15.5c-.6.6-1.5.6-2 0l-3.6-3.6" />
      <path d="m9.6 14.9 1.4 1.4c.6.6 1.4.6 2 0M11.5 12l2.2-2.2" />
    </Base>
  );
}

export function QualityIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m12 2.8 2.2 1.6 2.7-.1.9 2.6 2.2 1.6-.8 2.6.8 2.6-2.2 1.6-.9 2.6-2.7-.1L12 19.4l-2.2-1.6-2.7.1-.9-2.6L4 13.7l.8-2.6L4 8.5l2.2-1.6.9-2.6 2.7.1z" />
      <path d="m8.8 11.2 2.2 2.2 4.2-4.4" />
    </Base>
  );
}

export function NodesIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="12" cy="3.8" r="1.6" />
      <circle cx="19.2" cy="16.2" r="1.6" />
      <circle cx="4.8" cy="16.2" r="1.6" />
      <path d="M12 5.4v4.2M17.8 15.4l-3.7-2.2M6.2 15.4l3.7-2.2" />
      <path d="M5.2 14.6A8 8 0 0 1 10.4 4M13.6 4a8 8 0 0 1 5.2 10.6M17.6 17.6a8 8 0 0 1-11.2 0" strokeDasharray="1.4 1.8" />
    </Base>
  );
}

export function ResponsibilityIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 13.5h3.5l3 2.5h4.5a1.5 1.5 0 0 0 0-3h-3" />
      <path d="M6.5 20H3v-6.5M14.5 16l4.6-2.4a1.6 1.6 0 0 1 1.9 2.5L15.5 20H9" />
      <path d="M14 3.5c-1-1.5-3.5-1-3.5.8 0 1.6 2 2.8 3.5 4 1.5-1.2 3.5-2.4 3.5-4 0-1.8-2.5-2.3-3.5-.8z" />
    </Base>
  );
}

export function ServiceIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-8l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 15V7A1.5 1.5 0 0 1 4 5.5z" />
      <circle cx="8" cy="11" r=".9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="11" r=".9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="11" r=".9" fill="currentColor" stroke="none" />
    </Base>
  );
}

/* ---- Sectores ---- */
export function InstitutionIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 9.5 12 4l9 5.5z" />
      <path d="M5 9.5v8M9.7 9.5v8M14.3 9.5v8M19 9.5v8M3 20.5h18M4 17.5h16" />
    </Base>
  );
}

export function OfficeIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 20.5V4.5A1 1 0 0 1 5 3.5h9a1 1 0 0 1 1 1v16" />
      <path d="M15 9.5h4a1 1 0 0 1 1 1v10M2.5 20.5h19" />
      <path d="M7.5 7h4M7.5 10.5h4M7.5 14h4M17.5 13v.01M17.5 16.5v.01" />
    </Base>
  );
}

export function EducationIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M2 9 12 4.5 22 9l-10 4.5z" />
      <path d="M6 11v4.5c0 1.6 2.7 3 6 3s6-1.4 6-3V11M22 9v5" />
    </Base>
  );
}

export function HealthIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M12 7.5v9M7.5 12h9" />
    </Base>
  );
}

export function MultiSiteIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 11s-3.8-3.4-3.8-6.2a3.8 3.8 0 0 1 7.6 0C15.8 7.6 12 11 12 11z" />
      <circle cx="12" cy="4.8" r="1.2" />
      <circle cx="4.5" cy="18.5" r="2" />
      <circle cx="19.5" cy="18.5" r="2" />
      <path d="M6.5 18.5h11M12 11v7.5" strokeDasharray="1.4 1.8" />
    </Base>
  );
}

export function BriefcaseIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="2.5" y="7" width="19" height="13" rx="2" />
      <path d="M8.5 7V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5V7M2.5 12.5h19" />
      <path d="M11 12.5v1.5h2v-1.5" />
    </Base>
  );
}

/* ---- Diferenciadores ---- */
export function BarcodeIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 7V4.5h3M17.5 4.5h3V7M20.5 17v2.5h-3M6.5 19.5h-3V17" />
      <path d="M7 8v8M9.5 8v8M12 8v5M14.5 8v8M17 8v8" />
      <path d="M11.5 16h1" />
    </Base>
  );
}

export function ConfigIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.8" />
      <path d="M8.5 20.5h7M12 16.5v4" />
      <path d="M7 8.5h4M7 12h2M15 8.5h2M13 12h4" />
      <circle cx="12.5" cy="8.5" r="1.2" />
      <circle cx="10.8" cy="12" r="1.2" />
    </Base>
  );
}

export function DocumentCheckIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M14 2.8H6.5A1.5 1.5 0 0 0 5 4.3v15.4a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V7.8z" />
      <path d="M14 2.8v5h5" />
      <path d="m8.8 14 2.2 2.2 4.2-4.4" />
    </Base>
  );
}

export function SingleContactIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.6 18.2a6 6 0 0 1 10.8 0" />
    </Base>
  );
}

export function LifecycleIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6" />
      <path d="M17.7 2.8v3.6h-3.6M6.3 21.2v-3.6h3.6" />
      <circle cx="12" cy="12" r="2.2" />
    </Base>
  );
}

export function QuoteIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 17.5c0-4.5 1.2-8 5-10M13 17.5c0-4.5 1.2-8 5-10" />
      <circle cx="6" cy="15.5" r="2.5" />
      <circle cx="15" cy="15.5" r="2.5" />
    </Base>
  );
}
