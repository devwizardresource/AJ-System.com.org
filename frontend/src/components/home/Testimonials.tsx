import { TESTIMONIALS } from "@/content/testimonials";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/asset";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/**
 * Home — client testimonials. Renders nothing until REAL, authorized
 * testimonials are added in src/content/testimonials.ts.
 */
export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  const scroll = TESTIMONIALS.length > 3;

  return (
    <Section aria-labelledby="testimonios-title" className="overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Testimonios"
            title={
              <span id="testimonios-title">
                Lo que dicen <span className="text-gradient">nuestros clientes</span>
              </span>
            }
          />
        </Reveal>
        <ul
          className={cn(
            "mt-14 gap-5",
            scroll
              ? "-mx-5 flex snap-x snap-mandatory overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:-mx-6 sm:px-6"
              : "grid md:grid-cols-2 lg:grid-cols-3",
            !scroll && TESTIMONIALS.length === 1 && "mx-auto max-w-2xl md:grid-cols-1 lg:grid-cols-1",
          )}
          {...(scroll ? { tabIndex: 0, "aria-label": "Testimonios de clientes (desplazable)" } : {})}
        >
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              as="li"
              key={`${t.author}-${i}`}
              delay={(i % 3) * 100}
              className={cn(scroll && "w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[32%]")}
            >
              <figure className="glass border-gradient flex h-full flex-col rounded-3xl p-7 shadow-soft">
                <svg aria-hidden viewBox="0 0 32 24" className="h-7 w-9" fill="url(#ajs-grad-h)">
                  <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12zm18 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12z" />
                </svg>
                <blockquote className="mt-5 flex-1 font-gothic text-lg leading-relaxed text-fg">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span
                    aria-hidden
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-brand font-tech text-xs font-bold text-white"
                  >
                    {initials(t.author)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold text-fg">{t.author}</span>
                    <span className="block text-xs text-fg-muted">
                      {t.role}
                      {t.company ? ` · ${t.company}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
