import { photo, photoSrc } from "@/content/media";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/asset";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { BrandRing } from "@/components/brand/Brand";
import { ClockIcon, ShieldCheckIcon, SparkIcon } from "@/components/icons/BrandIcons";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

/**
 * Glass panel with the form and the contact channels (+ real photo accent).
 * Reused by the home section and the /contacto/ page.
 *
 * On mobile the form comes first (people arrive from "Solicitar cotización" /
 * "Ir al formulario"); the decorative photo is only shown from lg up.
 */
export function ContactPanel({
  photoSlug = "puesto-todo-en-uno-01",
  compact = false,
  defaultService,
  headingLevel = "h3",
  className,
}: {
  photoSlug?: string;
  compact?: boolean;
  defaultService?: string;
  /** Level of the two panel headings: "h3" under a section h2 (home), "h2" right under the page h1. */
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const p = photo(photoSlug);
  const Heading = headingLevel;
  // The panel is rendered once per page, so fixed ids are safe.
  const ids = { channels: "contacto-canales", form: "contacto-formulario-titulo" };
  return (
    <div className={cn("glass border-gradient relative overflow-hidden rounded-[2rem] shadow-lift", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand-cyan/15 blur-3xl" />

      <div className="relative grid grid-cols-1 lg:grid-cols-12">
        {/* Form (first in the DOM and on mobile; right-hand column on desktop) */}
        <div
          role="group"
          aria-labelledby={ids.form}
          className="p-5 sm:p-8 lg:order-2 lg:col-span-7 lg:p-10"
        >
          <Heading id={ids.form} className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
            Envíanos tu solicitud
          </Heading>
          <p className="mt-2 mb-6 font-gothic text-sm leading-relaxed text-fg-muted">
            Describe lo que necesitas y lo dirigimos al área responsable de atenderlo.
          </p>
          <ContactForm
            compact={compact}
            defaultService={defaultService}
            headingLevel={headingLevel === "h2" ? "h3" : "h4"}
          />
        </div>

        {/* Channels */}
        <aside
          aria-labelledby={ids.channels}
          className="border-t border-border p-5 sm:p-8 lg:order-1 lg:col-span-5 lg:border-t-0 lg:border-r lg:p-10"
        >
          <figure className="relative hidden overflow-hidden rounded-2xl shadow-soft lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc(p.slug, "sm")}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-[#050816]/25 to-transparent" />
            <div aria-hidden className="absolute inset-0 bg-gradient-brand opacity-25 mix-blend-soft-light" />
            <BrandRing spin className="absolute -top-10 -right-10 h-32 w-32 opacity-60" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 font-tech text-[0.65rem] font-semibold tracking-[0.14em] text-white/90 uppercase">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-cyan" />
              {p.caption}
            </figcaption>
          </figure>

          <Heading id={ids.channels} className="font-display text-xl font-bold tracking-tight text-fg lg:mt-8">
            Canales directos
          </Heading>
          <p className="mt-2 font-gothic text-sm leading-relaxed text-fg-muted">
            ¿Prefieres escribirnos o llamarnos? Usa el canal que te quede más cómodo.
          </p>
          <ContactInfo className="mt-5" />
        </aside>
      </div>
    </div>
  );
}

export const TRUST_NOTES = [
  {
    Icon: ClockIcon,
    title: `Respuesta estimada: ${SITE.responseTime}`,
    // Hours in parentheses: SITE.businessHours already ends in "p. m." (no double period).
    text: `Para solicitudes recibidas en horario de atención (${SITE.businessHours.toLowerCase()})`,
  },
  {
    Icon: ShieldCheckIcon,
    title: "Datos protegidos",
    text: "Tratamos tu información conforme a la Ley 1581 de 2012 y a nuestra política de tratamiento de datos.",
  },
  {
    Icon: SparkIcon,
    title: "Un solo punto de contacto",
    text: "Un solo equipo recibe tu solicitud y la coordina con el área responsable de atenderla.",
  },
] as const;

export function TrustNotes({ layout = "row", className }: { layout?: "row" | "column"; className?: string }) {
  return (
    <ul className={cn("grid gap-4", layout === "row" ? "sm:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-1", className)}>
      {TRUST_NOTES.map(({ Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface-solid/80">
            <Icon gradient className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-gothic text-sm font-semibold text-fg">{title}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-fg-subtle">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Home section: id="contacto" */
export default function ContactSection() {
  return (
    <Section id="contacto" aria-labelledby="contacto-titulo" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              kicker="Contacto"
              title={
                <span id="contacto-titulo">
                  Cuéntanos lo que <span className="text-gradient">necesitas</span>
                </span>
              }
              lead="Cotización de equipos, servicios tecnológicos o software para tu empresa o entidad: describe tu necesidad y te respondemos con una propuesta clara y un responsable asignado."
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <TrustNotes layout="column" />
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-12 md:mt-14">
          <ContactPanel compact />
        </Reveal>
      </Container>
    </Section>
  );
}
