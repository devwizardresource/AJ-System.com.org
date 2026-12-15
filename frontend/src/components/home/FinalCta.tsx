import { PILLARS } from "@/content/areas";
import { SITE, whatsappHref } from "@/lib/site";
import { ClockIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { BrandLogo, BrandRing } from "@/components/brand/Brand";
import { ButtonLink, Container, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { PILLAR_HEX } from "./parts/pillar-style";

/** Home — closing call-to-action band (forced dark), logo inside an orbit of the three business lines. */
export default function FinalCta() {
  return (
    <Section tone="contrast" aria-labelledby="cta-final-title" className="overflow-hidden">
      {/* Decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-tech opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(28,202,237,0.22),transparent_65%)] blur-2xl" />
        <div className="absolute -right-40 -bottom-48 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(200,36,228,0.22),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-brand opacity-70" />
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="kicker inline-flex items-center gap-2">
              <span aria-hidden className="h-px w-6 bg-gradient-brand" />
              Trabajemos juntos
            </p>
            <h2
              id="cta-final-title"
              className="mt-5 font-display text-3xl leading-[1.12] font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.9rem]"
            >
              Cuando la tecnología, la operación y la gestión trabajan en conjunto,{" "}
              <span className="text-gradient">los resultados marcan la diferencia.</span>
            </h2>
            <p className="mt-6 max-w-2xl font-gothic text-lg leading-relaxed text-fg-muted sm:text-xl">
              En AJ System estamos listos para acompañar a tu empresa.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contacto/" size="lg" arrow>
                Solicitar cotización
              </ButtonLink>
              <ButtonLink href={whatsappHref()} size="lg" variant="secondary">
                <WhatsAppIcon className="h-5 w-5 text-[#25d366]" />
                Escríbenos por WhatsApp
                <span className="sr-only">(se abre en una nueva pestaña)</span>
              </ButtonLink>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-gothic text-sm text-fg-subtle">
              <ClockIcon className="h-4 w-4 text-accent" />
              <span>Respuesta estimada: {SITE.responseTime}</span>
              <span aria-hidden className="hidden sm:inline">·</span>
              <span>{SITE.businessHours}</span>
            </p>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5">
            <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem]">
              <BrandRing spin strokeWidth={2.5} className="absolute inset-0 h-full w-full opacity-70" />
              <div className="absolute inset-[13%] animate-spin-slower">
                <BrandRing strokeWidth={4} className="h-full w-full opacity-50" />
              </div>
              <div className="absolute inset-[26%] rounded-full bg-[radial-gradient(circle,rgba(56,69,196,0.45),transparent_70%)] blur-xl" />
              {/* The three business lines travelling on the outer orbit */}
              <div className="absolute inset-0 animate-spin-slow">
                {PILLARS.map((p, i) => {
                  const ang = (-90 + i * 120) * (Math.PI / 180);
                  const x = 50 + Math.cos(ang) * 44;
                  const y = 50 + Math.sin(ang) * 44;
                  const c = PILLAR_HEX[p.id];
                  return (
                    <span
                      key={p.id}
                      className="absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center sm:h-14 sm:w-14"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      {/* counter-rotation keeps the icon upright while the orbit spins */}
                      <span
                        className="grid h-full w-full animate-spin-slower place-items-center rounded-2xl border border-white/15 bg-[#0b1129]/90 backdrop-blur [animation-duration:28s]"
                        style={{ boxShadow: `0 0 0 1px ${c}33, 0 0 28px -6px ${c}` }}
                      >
                        <p.Icon gradient className="h-6 w-6 sm:h-7 sm:w-7" />
                      </span>
                    </span>
                  );
                })}
              </div>
              <div className="absolute inset-0 grid place-items-center">
                <div className="animate-float">
                  <BrandLogo size={170} className="h-auto w-[8.5rem] sm:w-[10.5rem]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
