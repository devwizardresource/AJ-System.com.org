import { Container, Kicker, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { BrandLogo } from "@/components/brand/Brand";
import { COMPANY_FACTS, MILESTONES, WHO_WE_ARE } from "@/content/about";
import { PILLARS } from "@/content/areas";
import { photo } from "@/content/media";
import AboutPhoto from "./AboutPhoto";

export default function WhoWeAre() {
  const facts = COMPANY_FACTS.filter((f) => f.value);
  const [main, ...rest] = WHO_WE_ARE.collage;

  return (
    <Section id="quienes-somos" className="scroll-mt-14 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-dots-tech opacity-40 mask-fade-b" />
      <Container>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <Kicker>Quiénes somos</Kicker>
              <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
                {WHO_WE_ARE.title} <span className="text-gradient">{WHO_WE_ARE.titleHighlight}</span>
              </h2>
              <p className="mt-6 font-gothic text-lg leading-relaxed text-fg-muted">{WHO_WE_ARE.lead}</p>
              {WHO_WE_ARE.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-fg-muted">
                  {p}
                </p>
              ))}
            </Reveal>

            {/* Three business lines */}
            <Reveal delay={120}>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PILLARS.map(({ id, name, Icon }) => (
                  <li key={id} className="glass flex items-center gap-3 rounded-2xl px-4 py-3 sm:flex-col sm:items-start">
                    <Icon gradient className="h-7 w-7 shrink-0" />
                    <span className="font-gothic text-sm leading-snug font-semibold text-fg">{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Verified facts — rendered only when the company fills them in */}
            {facts.length > 0 ? (
              <Reveal delay={160}>
                <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {facts.map((f) => (
                    <div key={f.id} className="border-gradient rounded-2xl bg-surface p-4">
                      <dt className="text-xs leading-snug text-fg-subtle">{f.label}</dt>
                      <dd className="mt-1 font-num text-3xl font-black text-gradient">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ) : null}
          </div>

          {/* Photo collage */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative">
              <div className="grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4" style={{ aspectRatio: "1 / 1.05" }}>
                <figure className="group relative col-span-4 row-span-4 overflow-hidden rounded-3xl shadow-lift">
                  <AboutPhoto slug={main} className="transition-transform duration-700 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050816]/85 to-transparent p-4 pt-10 font-gothic text-sm text-white">
                    {photo(main).caption}
                  </figcaption>
                </figure>
                {rest.slice(0, 4).map((slug, i) => {
                  const pos = [
                    "col-span-2 row-span-2",
                    "col-span-2 row-span-2",
                    "col-span-3 row-span-2",
                    "col-span-3 row-span-2",
                  ][i];
                  return (
                    <figure key={slug} className={`group relative overflow-hidden rounded-2xl shadow-soft ${pos}`}>
                      <AboutPhoto slug={slug} size="sm" className="transition-transform duration-700 group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-cyan/15 via-transparent to-brand-magenta/20 mix-blend-multiply" />
                      <figcaption className="sr-only">{photo(slug).caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
              {/* Floating brand badge */}
              <div className="glass absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-5 pl-2 shadow-lift sm:left-auto sm:-right-3 sm:translate-x-0">
                <BrandLogo size={44} plate glow={false} className="h-11 w-11" />
                <span className="font-tech text-[0.62rem] leading-tight tracking-[0.14em] text-fg uppercase">
                  Equipos · servicios · software
                  <br />
                  <span className="text-fg-subtle">de la propuesta a la operación</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Main activity */}
        <Reveal delay={80}>
          <div className="glass border-gradient mt-16 rounded-3xl p-6 sm:p-8 lg:mt-20 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="kicker">Actividad principal</p>
                <h3 className="mt-3 font-display text-2xl font-bold text-fg">{WHO_WE_ARE.activityTitle}</h3>
                <p className="mt-3 font-gothic leading-relaxed text-fg-muted">
                  Tecnología completa para empresas y entidades: equipos, servicios y software con gestión integral.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 sm:gap-y-4 lg:col-span-8">
                {WHO_WE_ARE.activities.map((a, i) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-surface-2 font-tech text-[0.62rem] font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] leading-relaxed text-fg-muted">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* History timeline — rendered only with verified milestones */}
        {MILESTONES.length > 0 ? (
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-fg">Nuestra trayectoria</h3>
            <ol className="relative mt-8 space-y-8 border-l border-border pl-8">
              {MILESTONES.map((m) => (
                <li key={m.year + m.title} className="relative">
                  <span aria-hidden className="absolute top-1.5 -left-[2.4rem] h-3 w-3 rounded-full bg-gradient-brand ring-4 ring-bg" />
                  <p className="font-tech text-sm font-bold text-accent">{m.year}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-fg">{m.title}</p>
                  <p className="mt-1 text-fg-muted">{m.description}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
