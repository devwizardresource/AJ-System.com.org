/**
 * Client testimonials.
 *
 * ⚠️ Add ONLY real testimonials, with the explicit written authorization of the
 * person and the company quoted (Ley 1581 de 2012 — protección de datos).
 * Never invent, paraphrase beyond recognition or "simulate" testimonials.
 * While this list is empty the testimonials section is not rendered at all.
 *
 * Example entry (do not uncomment with fictitious data):
 * { quote: "…", author: "Nombre Apellido", role: "Cargo", company: "Empresa / Entidad" }
 */

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

// PENDIENTE: testimonios reales y autorizados por escrito de clientes.
export const TESTIMONIALS: Testimonial[] = [];
