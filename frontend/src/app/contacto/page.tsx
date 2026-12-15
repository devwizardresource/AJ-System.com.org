import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { ContactPanel, TrustNotes } from "@/components/contact/ContactSection";
import { MailIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { SITE, whatsappHref } from "@/lib/site";
import { photo } from "@/content/media";
import { ogPhoto, pageMeta } from "@/lib/seo";
import { jsonLdString } from "@/lib/jsonld";

/** Neutral photo of AJ System's own operation (no third-party signage). */
const HERO_PHOTO = "equipos-portatiles-entrega";
const hero = photo(HERO_PHOTO);

const DESCRIPTION = `Solicita una cotización de equipos tecnológicos, servicios o software para tu empresa. Escríbenos por formulario, correo o WhatsApp: respuesta estimada en ${SITE.responseTime}.`;

export const metadata: Metadata = pageMeta({
  path: "/contacto/",
  title: "Contacto",
  description: DESCRIPTION,
  image: ogPhoto(hero),
  imageAlt: hero.alt,
});

const STEPS = [
  {
    title: "Recibimos y registramos",
    // Without NEXT_PUBLIC_API_URL the form opens the visitor's e-mail: no reference number is issued.
    text: SITE.apiUrl
      ? "Tu solicitud queda registrada con un número de referencia y se asigna al área responsable según el servicio que elegiste."
      : "Se abre tu correo con la solicitud lista; al enviarla, la registramos y la asignamos al área responsable.",
  },
  {
    title: "Te contactamos",
    text: `En un plazo estimado de ${SITE.responseTime} te escribimos o llamamos para precisar alcance, cantidades, especificaciones y tiempos.`,
  },
  {
    title: "Recibes una propuesta",
    text: "Preparamos una propuesta o cotización acorde con tu necesidad y acordamos contigo los siguientes pasos.",
  },
] as const;

const FAQ = [
  {
    q: "¿Qué información debo incluir en mi solicitud?",
    a: "Lo más útil es el tipo de equipos o servicio que necesitas, cantidades aproximadas, ciudad o sedes de entrega, plazos y cualquier especificación técnica que ya tengas. Si aún no lo tienes claro, cuéntanos el contexto y te ayudamos a definirlo.",
  },
  {
    q: "¿Puedo cotizar equipos por cantidad?",
    a: "Sí. Selecciona «Venta y suministro de equipos tecnológicos» u «Otros equipos o accesorios» e indica los tipos de equipo (computadores, portátiles, todo en uno, impresoras o periféricos) y las cantidades. También puedes pedir que incluyamos alistamiento, entrega e instalación.",
  },
  {
    q: "No sé qué servicio elegir, ¿qué hago?",
    a: "Elige «Otro» y describe tu necesidad. Un solo equipo revisa cada solicitud y la dirige al área responsable de atenderla; si hace falta, te llamamos para precisarla contigo.",
  },
  {
    q: "¿Cuánto tardan en responder?",
    a: `El tiempo estimado de respuesta es de ${SITE.responseTime}, contado en nuestro horario de atención (${SITE.businessHours.toLowerCase()}). Si tu solicitud es urgente, escríbenos también por WhatsApp.`,
  },
  {
    q: "¿Qué hacen con mis datos personales?",
    a: `Los usamos para atender tu solicitud, enviarte la propuesta y gestionar la relación comercial, según la Ley 1581 de 2012 y nuestra política de tratamiento de datos. Solo te enviamos información comercial si lo autorizas en la casilla opcional del formulario. Puedes conocer, actualizar, rectificar o pedir la supresión de tus datos escribiendo a ${SITE.email}.`,
    link: { href: "/legal/privacidad/", label: "Lee nuestra política de tratamiento de datos" },
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contacto"
        title={
          <>
            Hablemos de lo que <span className="text-gradient">tu empresa necesita</span>
          </>
        }
        lead="Equipos, servicios tecnológicos o software: cuéntanos tu necesidad y un solo equipo te acompaña desde la cotización hasta la entrega."
        photo={HERO_PHOTO}
        crumbs={[{ label: "Contacto" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#formulario" arrow size="lg">
            Ir al formulario
          </ButtonLink>
          <ButtonLink href={whatsappHref()} variant="secondary" size="lg">
            <WhatsAppIcon className="h-5 w-5 text-[#1faa53]" />
            WhatsApp empresarial
          </ButtonLink>
          <ButtonLink href={`mailto:${SITE.email}`} variant="ghost" size="lg" className="max-w-full">
            <MailIcon className="h-5 w-5 shrink-0" />
            <span className="truncate">{SITE.email}</span>
          </ButtonLink>
        </div>
      </PageHero>

      {/* Form + channels */}
      <section id="formulario" aria-label="Formulario de contacto" className="relative scroll-mt-24 pb-20 md:pb-28">
        <Container>
          <Reveal>
            <ContactPanel photoSlug="oficina-impresora-01" headingLevel="h2" />
          </Reveal>
          <Reveal delay={120}>
            <TrustNotes className="mt-10 px-1" />
          </Reveal>
        </Container>
      </section>

      {/* What happens next */}
      <Section tone="soft" aria-labelledby="despues-titulo">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
        <Container className="relative">
          <SectionHeading
            kicker="Proceso"
            title={<span id="despues-titulo">Qué pasa después de enviar</span>}
            lead="Un proceso simple y trazable para que sepas en todo momento en qué va tu solicitud."
            align="center"
          />
          <div className="relative mt-14">
            <span
              aria-hidden
              className="pointer-events-none absolute top-7 right-[16.66%] left-[16.66%] hidden h-px bg-gradient-brand opacity-60 md:block"
            />
            <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {STEPS.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 120} className="relative">
                  <div className="glass border-gradient relative h-full rounded-3xl p-6 text-center shadow-soft sm:p-7">
                    <span className="relative mx-auto -mt-1 grid h-14 w-14 place-items-center rounded-2xl bg-surface-solid shadow-lift">
                      <span aria-hidden className="absolute inset-0 rounded-2xl bg-gradient-brand opacity-15" />
                      <span aria-hidden className="relative font-num text-2xl leading-none font-black text-gradient">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-fg">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* FAQ lite */}
      <Section aria-labelledby="faq-contacto-titulo">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                kicker="Preguntas frecuentes"
                title={<span id="faq-contacto-titulo">Antes de escribirnos</span>}
                lead="Respuestas rápidas a las dudas más comunes sobre cómo atendemos tu solicitud."
              />
              <ButtonLink href={whatsappHref()} variant="secondary" className="mt-8">
                <WhatsAppIcon className="h-4 w-4 text-[#1faa53]" />
                ¿Otra pregunta? Escríbenos
              </ButtonLink>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group glass rounded-2xl p-0 transition-colors open:border-border-strong open:shadow-soft"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-gothic text-base font-semibold text-fg sm:p-6 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-accent transition-transform duration-300 group-open:rotate-45"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-[0.95rem] leading-relaxed text-fg-muted sm:px-6 sm:pb-6">
                    <p>{f.a}</p>
                    {"link" in f ? (
                      <Link
                        href={f.link.href}
                        className="mt-3 inline-flex font-semibold text-accent underline underline-offset-2 hover:no-underline"
                      >
                        {f.link.label}
                      </Link>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }}
      />
    </>
  );
}
