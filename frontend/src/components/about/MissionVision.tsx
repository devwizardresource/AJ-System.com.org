import { BrandRing } from "@/components/brand/Brand";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { STATEMENTS } from "@/content/about";
import { photoSrc } from "@/content/media";

/** Mission & vision on the forced-dark contrast band. */
export default function MissionVision() {
  return (
    <Section id="mision-vision" tone="contrast" className="scroll-mt-14 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-[0.14]"
        style={{ backgroundImage: `url(${photoSrc("bodega-estibas", "sm")})` }}
      />
      <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand-violet/25 blur-3xl"
      />
      <BrandRing
        spin
        strokeWidth={3}
        className="pointer-events-none absolute -right-40 -bottom-40 h-[28rem] w-[28rem] opacity-25"
      />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Misión y visión"
            title={
              <>
                Un propósito claro, <span className="text-gradient">un rumbo compartido</span>
              </>
            }
            lead="Todo el equipo trabaja con la misma brújula: entregar tecnología que funcione y acompañar a cada cliente en el tiempo."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-2 lg:gap-6">
          {STATEMENTS.map(({ id, label, title, text, Icon }, i) => (
            <Reveal key={id} delay={i * 120}>
              <article
                id={id}
                className="glass border-gradient group relative h-full overflow-hidden rounded-3xl p-6 sm:p-10"
                aria-labelledby={`${id}-title`}
              >
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-brand opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-35"
                />
                <div className="relative flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-cta text-white shadow-lift sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <div>
                    <p className="font-tech text-[0.7rem] font-semibold tracking-[0.16em] text-accent uppercase">
                      {String(i + 1).padStart(2, "0")} · {label}
                    </p>
                    <h3 id={`${id}-title`} className="mt-1 font-display text-2xl font-bold text-fg">
                      {title}
                    </h3>
                  </div>
                </div>
                <p className="relative mt-6 font-gothic text-lg leading-relaxed text-fg-muted sm:mt-7 sm:text-xl sm:leading-relaxed">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
