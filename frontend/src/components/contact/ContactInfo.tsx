import type { ReactNode } from "react";
import { SITE, telHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/asset";
import { IconTile } from "@/components/ui/primitives";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";

type Item = {
  key: string;
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  icon: ReactNode;
  href?: string;
  external?: boolean;
  /** visible call-to-action text for linked items */
  action?: string;
  /** spans both columns of the compact mobile grid (long values) */
  wide?: boolean;
};

function items(): Item[] {
  const location = [SITE.address, SITE.city].filter(Boolean).join(", ");
  return [
    {
      key: "email",
      label: "Correo corporativo",
      value: SITE.email,
      icon: <MailIcon gradient className="h-5 w-5" />,
      href: `mailto:${SITE.email}`,
      action: "Escribir correo",
    },
    {
      key: "phone",
      label: "Teléfono",
      value: SITE.phone,
      icon: <PhoneIcon gradient className="h-5 w-5" />,
      href: telHref(),
      action: "Llamar",
    },
    {
      key: "whatsapp",
      label: "WhatsApp empresarial",
      value: "Chatea con nuestro equipo",
      detail: "Atención en horario laboral",
      icon: <WhatsAppIcon className="h-5 w-5 text-[#1faa53]" />,
      href: whatsappHref(),
      external: true,
      action: "Abrir WhatsApp",
    },
    {
      key: "location",
      label: "Ubicación",
      value: location || SITE.country,
      icon: <MapPinIcon gradient className="h-5 w-5" />,
    },
    {
      key: "hours",
      label: "Horario de atención",
      value: SITE.businessHours,
      detail: `Respuesta estimada: ${SITE.responseTime}`,
      icon: <ClockIcon gradient className="h-5 w-5" />,
      wide: true,
    },
  ];
}

/**
 * Corporate contact channels. Server component.
 * layout="stack"  → compact 2-column grid on mobile, vertical list beside the form on desktop
 * layout="grid"   → responsive card grid
 */
export default function ContactInfo({
  layout = "stack",
  className,
  exclude = [],
}: {
  layout?: "stack" | "grid";
  className?: string;
  /** keys to hide: email | phone | whatsapp | location | hours */
  exclude?: string[];
}) {
  const list = items().filter((i) => !exclude.includes(i.key));
  return (
    <ul
      className={cn(
        layout === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid grid-cols-2 gap-3 lg:grid-cols-1",
        className,
      )}
    >
      {list.map((item) => {
        const body = (
          <>
            <IconTile size="sm">{item.icon}</IconTile>
            <span className="min-w-0 flex-1">
              <span className="block font-tech text-[0.65rem] font-semibold tracking-[0.12em] text-fg-subtle uppercase sm:tracking-[0.14em]">
                {item.label}
              </span>
              <span
                className={cn(
                  "mt-1 block font-gothic leading-snug font-semibold text-fg",
                  item.key === "email" ? "text-sm break-all sm:text-[0.95rem]" : "text-sm break-words sm:text-[0.95rem]",
                )}
              >
                {item.value}
              </span>
              {item.detail ? (
                <span
                  className={cn(
                    "mt-0.5 text-xs leading-relaxed text-fg-subtle",
                    layout === "stack" && !item.wide ? "hidden sm:block" : "block",
                  )}
                >
                  {item.detail}
                </span>
              ) : null}
              {item.href && item.action ? (
                <span className="mt-1.5 hidden items-center gap-1 text-xs font-semibold text-accent sm:inline-flex">
                  {item.action}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              ) : null}
            </span>
          </>
        );
        // Compact on phones (icon above text, no action line); row layout from sm up.
        const base =
          layout === "stack"
            ? "flex h-full flex-col items-start gap-3 rounded-2xl p-3.5 transition-all duration-300 sm:flex-row sm:gap-4 sm:p-4"
            : "flex h-full items-start gap-4 rounded-2xl p-4 transition-all duration-300";
        return (
          <li key={item.key} className={cn(layout === "stack" && item.wide && "col-span-2 lg:col-span-1")}>
            {item.href ? (
              <a
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(base, "group glass hover:-translate-y-0.5 hover:border-border-strong hover:shadow-soft")}
              >
                {body}
                {item.external ? <span className="sr-only"> (se abre en una pestaña nueva)</span> : null}
              </a>
            ) : (
              <div className={cn(base, "glass")}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
