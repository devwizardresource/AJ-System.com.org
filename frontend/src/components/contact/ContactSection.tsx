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
 * Glass panel with the contact channels (+ real photo accent) and the form.
 * Reused by the home section and the /contacto/ page.
 */
export function ContactPanel({
  photoSlug = "puesto-todo-en-uno-01",
  compact = false,
  defaultService,
  className,
}: {
  photoSlug?: string;
  compact?: boolean;
  defaultService?: string;
  className?: string;
}) {
  const p = photo(photoSlug);
  return (
    <div className={cn("glass border-gradient relative overflow-hidden rounded-[2rem] shadow-lift", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand-cyan/15 blur-3xl" />

      <div className="relative grid lg:grid-cols-12">
        {/* Channels */}
        <aside
          aria-labelledby="contacto-canales"
          className="border-b border-border p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10"
        >
          <figure className="relative overflow-hidden rounded-2xl shadow-soft">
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
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 font-tech text-[0.62rem] font-semibold tracking-[0.18em] text-white/90 uppercase">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-cyan" />
              {p.caption}
            </figcaption>
          </figure>

          <h3 id="contacto-canales" className="mt-8 font-display text-xl font-bold tracking-tight text-fg">
            Canales directos
          </h3>
          <p className="mt-2 font-gothic text-sm leading-relaxed text-fg-muted">
            Si prefieres, escríbenos o llámanos. Un mismo equipo coordina tu solicitud con el área responsable.
          </p>
          <ContactInfo className="mt-5" />
        </aside>

        {/* Form */}
        <div className="p-5 sm:p-8 lg:col-span-7 lg:p-10">
          <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">Envíanos tu solicitud</h3>
          <p className="mt-2 mb-6 font-gothic text-sm leading-relaxed text-fg-muted">
            Completa el formulario y te responderemos en un plazo estimado de{" "}
            <span className="font-semibold text-fg">{SITE.responseTime}</span>.
          </p>
          <ContactForm compact={compact} defaultService={defaultService} />
        </div>
      </div>
    </div>
  );
}

export const TRUST_NOTES = [
  {
    Icon: ClockIcon,
    title: `Respuesta en ${SITE.responseTime}`,
    text: `Tiempo estimado para solicitudes recibidas de ${SITE.businessHours.toLowerCase()}.`,
  },
  {
    Icon: ShieldCheckIcon,
    title: "Datos protegidos",
    text: "Tratamos tu información conforme a la Ley 1581 de 2012, solo para atender tu solicitud.",
  },
  {
    Icon: SparkIcon,
    title: "Un solo punto de contacto",
    text: "Tu solicitud llega al área responsable: equipos, servicios, software o soporte administrativo.",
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
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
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
