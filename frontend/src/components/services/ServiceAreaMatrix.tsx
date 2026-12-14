import Link from "next/link";
import { AREAS } from "@/content/areas";
import { SERVICES } from "@/content/services";

/**
 * Services × areas matrix: which area leads each service and which ones support it.
 * Accessible data table (row/column headers, textual cell values for screen readers).
 */
export default function ServiceAreaMatrix() {
  return (
    <div className="glass overflow-hidden rounded-3xl shadow-soft">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Matriz de servicios y áreas (desplazable)">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">
            Áreas que lideran y apoyan cada servicio de AJ System
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="px-5 py-4 font-tech text-[0.62rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">
                Servicio
              </th>
              {AREAS.map((a) => (
                <th key={a.id} scope="col" className="px-2 py-4 text-center">
                  <span className="flex flex-col items-center gap-1.5">
                    <span
                      aria-hidden
                      className="grid h-8 w-8 place-items-center rounded-lg"
                      style={{ color: a.color, background: `color-mix(in srgb, ${a.color} 16%, transparent)` }}
                    >
                      <a.Icon className="h-4 w-4" />
                    </span>
                    <span className="font-tech text-[0.58rem] font-semibold tracking-[0.12em] text-fg-muted uppercase">
                      {a.short}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SERVICES.map((s, i) => (
              <tr key={s.slug} className="border-b border-border/70 transition-colors last:border-0 hover:bg-surface-2/60">
                <th scope="row" className="px-5 py-3.5 font-normal">
                  <Link
                    href={`/servicios/${s.slug}/`}
                    className="flex items-center gap-3 font-gothic text-sm font-semibold text-fg hover:text-accent"
                  >
                    <span aria-hidden className="font-tech text-[0.65rem] text-fg-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </Link>
                </th>
                {AREAS.map((a) => {
                  const lead = s.areaId === a.id;
                  const support = !lead && s.supportAreas.includes(a.id);
                  return (
                    <td key={a.id} className="px-2 py-3.5 text-center">
                      {lead ? (
                        <span className="inline-flex flex-col items-center gap-1">
                          <span
                            aria-hidden
                            className="h-3.5 w-3.5 rounded-full"
                            style={{ background: a.color, boxShadow: `0 0 0 4px color-mix(in srgb, ${a.color} 22%, transparent)` }}
                          />
                          <span className="font-tech text-[0.5rem] font-semibold tracking-[0.12em] text-fg-muted uppercase">Líder</span>
                        </span>
                      ) : support ? (
                        <span className="inline-flex flex-col items-center gap-1">
                          <span aria-hidden className="h-3 w-3 rounded-full border-2" style={{ borderColor: a.color }} />
                          <span className="sr-only">Apoyo</span>
                        </span>
                      ) : (
                        <>
                          <span aria-hidden className="text-fg-subtle/50">·</span>
                          <span className="sr-only">No interviene</span>
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border px-5 py-3 text-xs text-fg-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-3 rounded-full bg-gradient-brand" /> Área líder del servicio
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-3 rounded-full border-2 border-brand-violet" /> Área de apoyo
        </span>
        <span className="lg:hidden">Desliza horizontalmente para ver todas las áreas.</span>
      </div>
    </div>
  );
}
