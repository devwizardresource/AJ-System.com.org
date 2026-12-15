import Link from "next/link";
import { FAQ } from "@/content/faq";
import { SITE, whatsappHref } from "@/lib/site";
import { jsonLdString } from "@/lib/jsonld";
import { ArrowRightIcon, ClockIcon, MailIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/** Home — FAQ accordion (native <details>, keyboard operable) + FAQPage JSON-LD. */
export default function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Section id="preguntas-frecuentes" aria-labelledby="faq-title">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  kicker="Preguntas frecuentes"
                  title={
                    <span id="faq-title">
                      Resolvemos tus <span className="text-gradient">dudas</span>
                    </span>
                  }
                  lead="Lo que más nos preguntan las empresas y entidades antes de iniciar un proyecto con nosotros."
                />
              </Reveal>
              <Reveal delay={120}>
                <div className="glass border-gradient mt-8 rounded-3xl p-6 shadow-soft">
                  <p className="font-display text-base font-bold text-fg">¿No encuentras tu respuesta?</p>
                  <p className="mt-1 text-sm text-fg-muted">Escríbenos y un asesor te responderá.</p>
                  <ul className="mt-5 space-y-3 text-sm">
                    <li>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="inline-flex items-center gap-3 font-gothic font-semibold text-fg hover:text-accent"
                      >
                        <MailIcon gradient className="h-5 w-5" />
                        {SITE.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={whatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 font-gothic font-semibold text-fg hover:text-accent"
                      >
                        <WhatsAppIcon className="h-5 w-5 text-[#1fa855] dark:text-[#25d366]" />
                        Escríbenos por WhatsApp
                        <span className="sr-only">(se abre en una nueva pestaña)</span>
                      </a>
                    </li>
                    <li className="flex items-center gap-3 text-fg-muted">
                      <ClockIcon gradient className="h-5 w-5" />
                      Respuesta estimada: {SITE.responseTime}
                    </li>
                  </ul>
                  <Link
                    href="/contacto/"
                    className="group mt-6 inline-flex items-center gap-2 font-gothic text-sm font-semibold text-accent hover:underline"
                  >
                    Ir al formulario de contacto
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {FAQ.map((f, i) => (
                <Reveal as="li" key={f.q} delay={Math.min(i, 5) * 60}>
                  <details className="glass group rounded-2xl shadow-soft transition-colors duration-300 open:border-border-strong">
                    <summary className="flex cursor-pointer list-none items-start gap-4 rounded-2xl p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                      <span aria-hidden className="mt-0.5 font-tech text-xs font-bold text-accent">
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1 font-display text-base leading-snug font-semibold text-fg sm:text-lg">{f.q}</span>
                      <span
                        aria-hidden
                        className="relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border bg-surface-solid text-fg-muted transition-all duration-300 group-open:rotate-45 group-open:border-transparent group-open:bg-gradient-cta group-open:text-white"
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-5 pb-6 pl-[3.25rem] sm:px-6 sm:pl-[3.75rem]">
                      <p className="text-[0.95rem] leading-relaxed text-fg-muted">{f.a}</p>
                    </div>
                  </details>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
    </Section>
  );
}
