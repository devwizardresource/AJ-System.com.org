import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { DIFFERENTIATORS } from "@/content/about";
import { photoSrc } from "@/content/media";
import { cn } from "@/lib/asset";

/** Concrete reasons to hire AJ System — capabilities, not numbers. */
export default function Differentiators() {
  const [first, ...rest] = DIFFERENTIATORS;
  return (
    <Section id="diferenciadores" className="scroll-mt-14">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Diferenciadores"
            title={
              <>
                Por qué elegir <span className="text-gradient">AJ System</span>
              </>
            }
            lead="Lo que hace distinta nuestra forma de trabajar, explicado en capacidades concretas."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Featured: the integrated model, on a real photo */}
          <Reveal className="md:col-span-2 lg:row-span-2">
            <article className="group relative flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white shadow-lift sm:min-h-[22rem] sm:p-9">
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] group-hover:scale-105"
                style={{ backgroundImage: `url(${photoSrc("estibas-equipos")})` }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/75 to-[#050816]/20" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-cyan/25 via-transparent to-brand-magenta/30 mix-blend-screen" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-cta shadow-lift sm:h-14 sm:w-14">
                  <first.Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                </span>
                <p className="mt-5 font-tech text-[0.7rem] font-semibold tracking-[0.16em] text-[#5fe0ff] uppercase sm:mt-6">01 · Modelo integral</p>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{first.title}</h3>
                <p className="mt-3 max-w-lg font-gothic text-lg leading-relaxed text-white/85">{first.description}</p>
              </div>
            </article>
          </Reveal>

          {/* Mobile: horizontal snap rail · md+: bento grid (contents flattens the wrapper) */}
          <div className="md:contents">
            <p aria-hidden className="flex items-center gap-2 font-tech text-[0.65rem] tracking-[0.14em] text-fg-subtle uppercase md:hidden">
              Desliza para ver más
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </p>
            <ul className="-mx-5 mt-3 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:contents [&::-webkit-scrollbar]:hidden">
              {rest.map(({ id, title, description, Icon }, i) => (
                <Reveal
                  as="li"
                  key={id}
                  delay={(i % 2) * 90}
                  className={cn("w-[80%] max-w-[20rem] shrink-0 snap-start md:w-auto md:max-w-none", i >= 4 && "lg:col-span-2")}
                >
                  <article className="glass border-gradient group relative h-full rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-accent transition-colors duration-500 group-hover:bg-gradient-cta group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span aria-hidden className="font-tech text-xs font-bold tracking-widest text-fg-subtle">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg leading-snug font-bold text-fg">{title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{description}</p>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
