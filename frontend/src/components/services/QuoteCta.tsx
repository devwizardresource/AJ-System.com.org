import type { ReactNode } from "react";
import { BrandRing } from "@/components/brand/Brand";
import { ClockIcon, MailIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ButtonLink, Kicker, buttonClass } from "@/components/ui/primitives";
import { SITE, whatsappHref } from "@/lib/site";

/**
 * Quote call-to-action card. Always rendered as a dark navy band (forced
 * `.dark` tokens) so it stands out in both themes.
 */
export default function QuoteCta({
  id,
  kicker = "Cotización sin compromiso",
  title,
  lead,
  href = "/contacto/",
  whatsappMessage,
}: {
  id?: string;
  kicker?: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  href?: string;
  whatsappMessage?: string;
}) {
  return (
    <div
      id={id}
      className="dark relative isolate scroll-mt-36 overflow-hidden rounded-[2rem] bg-[#050816] px-6 py-12 text-fg shadow-lift sm:px-10 md:px-14 md:py-16 lg:scroll-mt-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-tech opacity-60 mask-fade-b" />
      <div
        aria-hidden
        className="absolute -top-32 -left-24 -z-10 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--brand-cyan)" }}
      />
      <div
        aria-hidden
        className="absolute -right-24 -bottom-40 -z-10 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--brand-magenta)" }}
      />
      <BrandRing
        spin
        strokeWidth={4}
        className="pointer-events-none absolute -top-16 -right-16 -z-10 h-64 w-64 opacity-30 md:top-1/2 md:right-8 md:h-72 md:w-72 md:-translate-y-1/2"
      />

      <div className="max-w-2xl">
        <Kicker>{kicker}</Kicker>
        <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl">{title}</h2>
        <p className="mt-5 font-gothic text-lg leading-relaxed text-fg-muted">{lead}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={href} size="lg" arrow>
            Solicitar cotización
          </ButtonLink>
          <a
            href={whatsappHref(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("light", "lg")}
          >
            <WhatsAppIcon className="h-5 w-5 text-[#1fa855]" />
            Escribir por WhatsApp
            <span className="sr-only"> (se abre en una nueva pestaña)</span>
          </a>
        </div>

        <ul className="mt-8 flex flex-col gap-3 text-sm text-fg-muted sm:flex-row sm:flex-wrap sm:gap-x-8">
          <li className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 shrink-0 text-accent" />
            Respuesta estimada: {SITE.responseTime}
          </li>
          <li className="flex items-center gap-2">
            <MailIcon className="h-4 w-4 shrink-0 text-accent" />
            <a href={`mailto:${SITE.email}`} className="break-all hover:text-accent">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
