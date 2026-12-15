/**
 * Who is responsible for each area (rendered inside the area cards on /nosotros/).
 *
 * Two layers:
 *  1. AREA_ROLES — role-based responsibility per area (no personal names). This
 *     is what the site shows by default.
 *  2. TEAM — named people. A person is shown ONLY when `verified: true`, i.e.
 *     the company has confirmed that the person is real, holds that role and has
 *     authorized appearing on the site. Optional professional photo in
 *     /public/media/team/<id>.webp → set `photo: "/media/team/<id>.webp"`.
 *
 * ⚠️ PENDIENTE DE VERIFICACIÓN: the names below were carried over from the
 * previous version of the site and are NOT published until verified.
 * PENDIENTE: `competencies` are role-based proposals — confirm them with the company.
 */
import type { AreaId } from "./areas";

export type AreaRole = {
  areaId: AreaId;
  /** Gender-neutral role title shown when no verified person exists */
  title: string;
  /** 2–3 core competencies of the role */
  competencies: string[];
};

export const AREA_ROLES: AreaRole[] = [
  { areaId: "gerencia", title: "Gerencia General", competencies: ["Planeación estratégica", "Dirección comercial", "Relación con clientes"] },
  { areaId: "ingenieria", title: "Dirección de Ingeniería", competencies: ["Arquitectura de soluciones", "Desarrollo e integración", "Configuración de equipos"] },
  { areaId: "logistica", title: "Dirección de Logística", competencies: ["Abastecimiento y compras", "Bodega e inventario", "Trazabilidad por serial"] },
  { areaId: "soporte", title: "Dirección de Soporte Técnico", competencies: ["Mesa de ayuda", "Instalación en sitio", "Gestión de incidentes"] },
  { areaId: "juridica", title: "Dirección Jurídica", competencies: ["Contratación", "Cumplimiento normativo", "Protección de datos"] },
  { areaId: "contabilidad", title: "Dirección de Contabilidad", competencies: ["Cierre contable", "Facturación electrónica", "Obligaciones tributarias"] },
];

export type Leader = {
  id: string;
  name: string;
  role: string;
  areaId: AreaId;
  /** Set to true ONLY after the company confirms identity, role and consent. */
  verified?: boolean;
  /** Optional: /media/team/<id>.webp once a real professional photo exists */
  photo?: string;
  linkedin?: string;
};

export const TEAM: Leader[] = [
  { id: "adrian-jimenez", name: "Adrián Jiménez", role: "Director General", areaId: "gerencia" },
  { id: "camila-restrepo", name: "Camila Restrepo", role: "Directora de Ingeniería", areaId: "ingenieria" },
  { id: "esteban-morales", name: "Esteban Morales", role: "Jefe de Logística", areaId: "logistica" },
  { id: "lucia-gallego", name: "Lucía Gallego", role: "Líder de Soporte Técnico", areaId: "soporte" },
  { id: "mauricio-velez", name: "Mauricio Vélez", role: "Jefe Jurídico", areaId: "juridica" },
  { id: "sofia-aragon", name: "Sofía Aragón", role: "Jefa de Contabilidad", areaId: "contabilidad" },
];

/** People the site is allowed to show. */
export const VERIFIED_TEAM = TEAM.filter((l) => l.verified === true);

export type AreaResponsible = {
  /** Verified person, if any */
  leader?: Leader;
  /** Role title (the person's role when verified, else the neutral role title) */
  title: string;
  competencies: string[];
};

export function areaResponsible(id: AreaId): AreaResponsible {
  const role = AREA_ROLES.find((r) => r.areaId === id)!;
  const leader = VERIFIED_TEAM.find((l) => l.areaId === id);
  return { leader, title: leader?.role ?? role.title, competencies: role.competencies.slice(0, 3) };
}
