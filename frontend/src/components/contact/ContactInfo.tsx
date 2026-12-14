import type { ReactNode } from "react";
import { SITE, telHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/asset";
import { IconTile } from "@/components/ui/primitives";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";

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
      key: "hours",
      label: "Horario de atención",
      value: SITE.businessHours,
      icon: <ClockIcon gradient className="h-5 w-5" />,
    },
    {
      key: "response",
      label: "Tiempo estimado de respuesta",
      value: SITE.responseTime,
      detail: "Para solicitudes recibidas en horario de atención",
      icon: <ShieldCheckIcon gradient className="h-5 w-5" />,
    },
    {
      key: "location",
      label: "Ubicación",
      value: location || SITE.country,
      icon: <MapPinIcon gradient className="h-5 w-5" />,
    },
  ];
}

/**
 * Corporate contact channels. Server component.
 * layout="stack"  → vertical list (beside the form)
 * layout="grid"   → responsive card grid
 */
export default function ContactInfo({
  layout = "stack",
  className,
  exclude = [],
}: {
  layout?: "stack" | "grid";
  className?: string;
  /** keys to hide: email | phone | whatsapp | hours | response | location */
  exclude?: string[];
}) {
  const list = items().filter((i) => !exclude.includes(i.key));
  return (
    <ul
      className={cn(
        layout === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-1",
        className,
      )}
    >
      {list.map((item) => {
        const body = (
          <>
            <IconTile size="sm">{item.icon}</IconTile>
            <span className="min-w-0 flex-1">
              <span className="block font-tech text-[0.62rem] font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                {item.label}
              </span>
              <span className="mt-1 block font-gothic text-[0.95rem] leading-snug font-semibold break-words text-fg">
                {item.value}
              </span>
              {item.detail ? <span className="mt-0.5 block text-xs leading-relaxed text-fg-subtle">{item.detail}</span> : null}
              {item.href && item.action ? (
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  {item.action}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              ) : null}
            </span>
          </>
        );
        const base = "flex h-full items-start gap-4 rounded-2xl p-4 transition-all duration-300";
        return (
          <li key={item.key}>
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
