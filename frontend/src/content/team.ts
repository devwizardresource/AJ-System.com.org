/**
 * Leadership team — one leader per area.
 *
 * ⚠️ PENDIENTE DE VERIFICACIÓN: names, roles and profiles were carried over from
 * the previous version of the site. Before publishing, confirm that each person
 * is real, holds that role and has authorized appearing on the site. Add a
 * professional photo in /public/media/team/<id>.webp and set `photo`.
 * PENDIENTE: `competencies` are role-based proposals — confirm them with each leader.
 */
import type { AreaId } from "./areas";

export type Leader = {
  id: string;
  name: string;
  role: string;
  areaId: AreaId;
  bio: string;
  /** Core competencies / specialties (3–5) */
  competencies: string[];
  /** Optional: /media/team/<id>.webp once a real professional photo exists */
  photo?: string;
  linkedin?: string;
};

export const TEAM: Leader[] = [
  {
    id: "adrian-jimenez",
    name: "Adrián Jiménez",
    role: "Director General",
    areaId: "gerencia",
    bio: "Conduce la estrategia y la mesa directiva. Experiencia en operaciones y dirección general en empresas de servicios y tecnología.",
    competencies: ["Planeación estratégica", "Dirección comercial", "Gestión de proyectos", "Indicadores de gestión", "Relación con clientes"],
  },
  {
    id: "camila-restrepo",
    name: "Camila Restrepo",
    role: "Directora de Ingeniería",
    areaId: "ingenieria",
    bio: "Lidera la plataforma técnica y el equipo de desarrollo: arquitectura de soluciones, integración con fabricantes y automatización.",
    competencies: ["Arquitectura de soluciones", "Desarrollo e integración de software", "Configuración de equipos", "Automatización de procesos"],
  },
  {
    id: "esteban-morales",
    name: "Esteban Morales",
    role: "Jefe de Logística",
    areaId: "logistica",
    bio: "Diseña la operación de abastecimiento, bodega y entrega. Optimiza tiempos y costos con trazabilidad en cada despacho.",
    competencies: ["Abastecimiento y compras", "Gestión de bodega e inventario", "Transporte y última milla", "Trazabilidad por serial"],
  },
  {
    id: "lucia-gallego",
    name: "Lucía Gallego",
    role: "Líder de Soporte Técnico",
    areaId: "soporte",
    bio: "Construye la mesa de servicio y los procesos de atención de incidentes, con trazabilidad por caso y mejora continua.",
    competencies: ["Mesa de ayuda", "Instalación y puesta en marcha", "Mantenimiento preventivo y correctivo", "Gestión de incidentes"],
  },
  {
    id: "mauricio-velez",
    name: "Mauricio Vélez",
    role: "Jefe Jurídico",
    areaId: "juridica",
    bio: "Acompaña contratos, cumplimiento normativo y protección de datos personales. Estructura legal de toda la operación.",
    competencies: ["Contratación empresarial y estatal", "Cumplimiento normativo", "Protección de datos personales", "Gestión de garantías"],
  },
  {
    id: "sofia-aragon",
    name: "Sofía Aragón",
    role: "Jefa de Contabilidad",
    areaId: "contabilidad",
    bio: "Responsable del cierre contable, los reportes financieros y las obligaciones tributarias. Visibilidad financiera para la dirección.",
    competencies: ["Cierre contable", "Obligaciones tributarias", "Facturación electrónica", "Reportes financieros"],
  },
];
