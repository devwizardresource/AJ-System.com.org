/**
 * Frequently asked questions (home + FAQPage JSON-LD).
 * Keep answers honest: no invented durations, coverage areas or certifications.
 */
import { SITE } from "@/lib/site";

export type FaqItem = { q: string; a: string };

export const FAQ: FaqItem[] = [
  {
    q: "¿Cómo solicito una cotización?",
    a: `Puedes escribirnos desde el formulario de contacto, al correo ${SITE.email} o por WhatsApp. Cuéntanos qué necesitas (tipo de equipos, cantidades, servicios o software), el lugar de entrega y los tiempos esperados. Con esa información preparamos una propuesta formal adaptada a tu empresa.`,
  },
  {
    q: "¿A quién le venden: empresas, entidades o personas?",
    a: "Nuestro enfoque es corporativo: atendemos empresas privadas y entidades que requieren equipos tecnológicos, servicios técnicos o software para su operación. Si tienes un requerimiento particular, escríbenos y revisamos cómo podemos ayudarte.",
  },
  {
    q: "¿Qué tipo de equipos suministran?",
    a: "Computadores de escritorio, portátiles, equipos todo en uno, impresoras y periféricos, además de software y licenciamiento. Te asesoramos para que la configuración de cada equipo corresponda al uso real que tendrá en tu organización.",
  },
  {
    q: "¿Realizan la entrega e instalación de los equipos?",
    a: "Sí. Coordinamos la logística completa: recepción, alistamiento, transporte y entrega, ya sea por lotes o puesto a puesto. Cuando el proyecto lo incluye, nuestro equipo de soporte técnico instala y deja configurados los equipos en tus instalaciones.",
  },
  {
    q: "¿Cómo funciona la garantía de los equipos?",
    a: "Los equipos cuentan con la garantía que otorga cada fabricante, cuyas condiciones y vigencia dependen de la marca y la referencia. En AJ System gestionamos el proceso por ti: recibimos el caso, hacemos el diagnóstico inicial y acompañamos el trámite hasta su solución.",
  },
  {
    q: "¿Ofrecen soporte técnico después de la entrega?",
    a: "Sí. Nuestra área de soporte técnico atiende incidencias, mantenimiento y requerimientos posteriores a la entrega. El alcance (horarios, modalidad y niveles de atención) se define en la propuesta según las necesidades de tu empresa.",
  },
  {
    q: "¿También trabajan con software y licencias?",
    a: "Sí. Suministramos software y licenciamiento, y nuestra área de ingeniería apoya la implementación, configuración e integración de plataformas con tu infraestructura actual.",
  },
  {
    q: "¿En qué ciudades tienen cobertura?",
    a: "Atendemos proyectos para empresas y entidades en Colombia. La cobertura de entrega, instalación y soporte se confirma en cada cotización según la ubicación y el alcance del proyecto; cuéntanos dónde lo necesitas y te damos una respuesta concreta.",
  },
  {
    q: "¿Cuánto tardan en responder una solicitud?",
    a: `Respondemos las solicitudes comerciales en un tiempo estimado de ${SITE.responseTime}. Nuestro horario de atención es ${SITE.businessHours}. Los tiempos de entrega de cada proyecto se acuerdan en la propuesta.`,
  },
  {
    q: "¿Cómo manejan la facturación y la información de mi empresa?",
    a: "Nuestra área de contabilidad gestiona la facturación y los soportes requeridos por tu organización, y el área jurídica acompaña la contratación. Los datos que nos compartes se tratan conforme a nuestra política de tratamiento de datos personales (Ley 1581 de 2012).",
  },
];
