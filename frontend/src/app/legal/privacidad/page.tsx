import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { LEGAL_UPDATED, type LegalSection } from "@/components/legal/LegalDoc";
import { Callout, DataList, List } from "@/components/legal/Prose";
import { asset } from "@/lib/asset";
import { pageMeta } from "@/lib/seo";
import { SITE, telHref } from "@/lib/site";

const PATH = "/legal/privacidad/";

export const metadata: Metadata = pageMeta({
  path: PATH,
  title: "Política de privacidad y tratamiento de datos personales",
  description: `Conoce cómo ${SITE.name} recolecta, usa y protege tus datos personales conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013, y cómo ejercer tus derechos como titular.`,
});

/** Public address of this policy (shown in the privacy notice), basePath-safe */
const POLICY_URL = `${SITE.url.replace(/^https?:\/\//, "").replace(/\/+$/, "")}${asset(PATH)}`;

const email = (
  <a href={`mailto:${SITE.email}`} className="break-all">
    {SITE.email}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "objeto",
    title: "Objeto y alcance",
    body: (
      <>
        <p>
          Esta política establece los lineamientos con los que <strong>{SITE.legalName}</strong> (en adelante, «{SITE.name}»)
          realiza el tratamiento de los datos personales que recolecta a través de este sitio web y de sus canales de contacto, en
          cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto Único Reglamentario
          1074 de 2015) y las demás normas que los modifiquen o complementen.
        </p>
        <p>
          Aplica a todas las bases de datos y archivos que contengan datos personales tratados por {SITE.name}, ya sea como
          responsable o como encargado del tratamiento.
        </p>
      </>
    ),
  },
  {
    id: "responsable",
    title: "Responsable del tratamiento",
    body: (
      <>
        <p>El responsable del tratamiento de tus datos personales es:</p>
        <DataList
          rows={[
            { label: "Razón social", value: SITE.legalName },
            ...(SITE.nit ? [{ label: "NIT", value: SITE.nit }] : []),
            { label: "Domicilio", value: SITE.address ? `${SITE.address}, ${SITE.city}` : SITE.city },
            { label: "Correo electrónico", value: email },
            { label: "Teléfono", value: <a href={telHref()}>{SITE.phone}</a> },
            { label: "Horario de atención", value: SITE.businessHours },
          ]}
        />
      </>
    ),
  },
  {
    id: "definiciones",
    title: "Definiciones",
    body: (
      <>
        <p>Para efectos de esta política, y de acuerdo con el artículo 3 de la Ley 1581 de 2012, se entiende por:</p>
        <List
          items={[
            <><strong>Titular:</strong> persona natural cuyos datos personales son objeto de tratamiento.</>,
            <><strong>Dato personal:</strong> cualquier información vinculada o que pueda asociarse a una o varias personas naturales determinadas o determinables.</>,
            <><strong>Tratamiento:</strong> cualquier operación sobre datos personales, como la recolección, el almacenamiento, el uso, la circulación o la supresión.</>,
            <><strong>Autorización:</strong> consentimiento previo, expreso e informado del titular para llevar a cabo el tratamiento.</>,
            <><strong>Responsable del tratamiento:</strong> persona que decide sobre la base de datos y/o el tratamiento de los datos.</>,
            <><strong>Encargado del tratamiento:</strong> persona que realiza el tratamiento de datos personales por cuenta del responsable.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "principios",
    title: "Principios que aplicamos",
    body: (
      <>
        <p>
          En el tratamiento de datos personales aplicamos los principios de legalidad, finalidad, libertad, veracidad o calidad,
          transparencia, acceso y circulación restringida, seguridad y confidencialidad previstos en la ley. Esto significa, entre
          otras cosas, que solo usamos tus datos para las finalidades que te informamos, que no los compartimos con terceros no
          autorizados y que los protegemos con medidas razonables.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "Datos que recolectamos",
    body: (
      <>
        <p>Cuando diligencias el formulario de contacto de este sitio, recolectamos los siguientes datos:</p>
        <List
          items={[
            "Nombre completo.",
            "Empresa o entidad a la que perteneces.",
            "Cargo.",
            "Correo electrónico.",
            "Número de teléfono.",
            "Servicio de interés.",
            "Mensaje o descripción de tu necesidad.",
            "La constancia de tu autorización para el tratamiento de datos y, solo si la marcas, de tu autorización opcional para recibir información comercial.",
          ]}
        />
        <p>
          Junto con cada envío del formulario registramos, además, algunos <strong>datos técnicos</strong>: la fecha y hora, la
          página desde la que escribes, el navegador que usas (user agent) y un identificador seudonimizado de tu dirección IP,
          que no permite conocer la IP original. Los usamos únicamente para proteger el sitio contra envíos automatizados y abusos.
        </p>
        <p>
          También tratamos los datos que nos compartes voluntariamente cuando nos escribes por correo electrónico, nos llamas o
          nos contactas por WhatsApp, así como los datos de contacto de los representantes de empresas clientes y proveedores
          necesarios para la relación comercial.
        </p>
        <p>
          No solicitamos datos sensibles (como origen racial, salud, orientación política o religiosa, o datos biométricos) ni
          datos de niños, niñas o adolescentes. Te pedimos no incluir este tipo de información en los mensajes que nos envíes.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Finalidades del tratamiento",
    body: (
      <>
        <p>Tus datos personales serán tratados para las siguientes finalidades:</p>
        <List
          items={[
            "Atender tu solicitud de información, cotización, contacto o soporte.",
            "Enviarte propuestas comerciales relacionadas con lo que nos solicitaste.",
            "Gestionar la relación comercial, precontractual y contractual, con tu empresa o entidad.",
            "Cumplir obligaciones legales, contables, tributarias y requerimientos de autoridades competentes.",
            "Proteger el sitio y nuestros canales contra envíos automatizados, fraude y abuso.",
            "Elaborar estadísticas internas con datos agregados, que no te identifican, para mejorar la atención.",
          ]}
        />
        <p>
          <strong>Información comercial (opcional).</strong> Solo te enviaremos novedades, ofertas o información comercial que no
          hayas pedido si lo autorizas de forma expresa, marcando la casilla opcional del formulario o por otro medio verificable.
          No otorgar esta autorización no afecta la atención de tu solicitud, y puedes retirarla en cualquier momento escribiendo
          a {email}.
        </p>
        <p>No vendemos ni alquilamos tus datos personales a terceros.</p>
      </>
    ),
  },
  {
    id: "autorizacion",
    title: "Autorización",
    body: (
      <>
        <p>
          El tratamiento de tus datos requiere tu autorización previa, expresa e informada. La obtenemos cuando marcas la casilla
          de aceptación en el formulario de contacto o por cualquier otro medio que permita su consulta posterior, como un correo
          electrónico o una conducta inequívoca de la que se pueda concluir razonablemente que nos otorgaste la autorización.
        </p>
        <p>
          La autorización para recibir información comercial es independiente y opcional: puedes otorgarla o no sin que eso
          cambie la atención de tu solicitud.
        </p>
        <p>
          No se requiere autorización en los casos previstos en el artículo 10 de la Ley 1581 de 2012, como la información
          requerida por una entidad pública en ejercicio de sus funciones legales o los datos de naturaleza pública.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Derechos del titular",
    body: (
      <>
        <p>Como titular de los datos personales, de acuerdo con el artículo 8 de la Ley 1581 de 2012, tienes derecho a:</p>
        <List
          items={[
            <><strong>Conocer, actualizar y rectificar</strong> tus datos personales, incluidos los datos parciales, inexactos, incompletos, fraccionados o que induzcan a error.</>,
            <><strong>Solicitar prueba de la autorización</strong> otorgada, salvo cuando no sea requerida por la ley.</>,
            <><strong>Ser informado</strong>, previa solicitud, sobre el uso que se ha dado a tus datos.</>,
            <><strong>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC)</strong> por infracciones a la ley, una vez hayas agotado el trámite de consulta o reclamo ante {SITE.name}.</>,
            <><strong>Revocar la autorización y/o solicitar la supresión</strong> de tus datos cuando no se respeten los principios, derechos y garantías legales, siempre que no exista un deber legal o contractual de conservarlos.</>,
            <><strong>Acceder de forma gratuita</strong> a tus datos personales que hayan sido objeto de tratamiento.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "procedimiento",
    title: "Procedimiento para consultas y reclamos",
    body: (
      <>
        <p>
          Puedes ejercer tus derechos enviando tu solicitud al correo {email}, indicando tu nombre completo, número de
          identificación, datos de contacto, la descripción clara de lo que solicitas y, si aplica, los documentos que quieras
          hacer valer. Si actúas en nombre de otra persona, adjunta el documento que acredite tu representación.
        </p>
        <h3>Consultas</h3>
        <p>
          Las consultas sobre la información personal que reposa en nuestras bases de datos serán atendidas en un término máximo
          de <strong>diez (10) días hábiles</strong> contados a partir de la fecha de recibo. Si no es posible atenderlas en ese
          plazo, te informaremos los motivos de la demora y la fecha en que se atenderá tu consulta, que no superará los cinco (5)
          días hábiles siguientes al vencimiento del primer término.
        </p>
        <h3>Reclamos</h3>
        <p>
          Si consideras que tu información debe ser corregida, actualizada o suprimida, o que existe un incumplimiento de la ley,
          puedes presentar un reclamo. Será atendido en un término máximo de <strong>quince (15) días hábiles</strong> contados a
          partir del día siguiente a la fecha de su recibo. Si no es posible atenderlo en ese plazo, te informaremos los motivos de
          la demora y la fecha en que se atenderá, que no superará los ocho (8) días hábiles siguientes al vencimiento del primer
          término.
        </p>
        <p>
          Si el reclamo está incompleto, te pediremos dentro de los cinco (5) días siguientes a su recepción que subsanes las
          fallas. Si transcurridos dos (2) meses desde el requerimiento no presentas la información solicitada, se entenderá que
          desististe del reclamo.
        </p>
        <h3>Requisito ante la SIC</h3>
        <p>
          Antes de presentar una queja ante la Superintendencia de Industria y Comercio, debes agotar el trámite de consulta o
          reclamo directamente ante {SITE.name}.
        </p>
      </>
    ),
  },
  {
    id: "area-responsable",
    title: "Área encargada de atender solicitudes",
    body: (
      <p>
        Las consultas, reclamos y solicitudes relacionadas con datos personales son atendidas por el área Jurídica de{" "}
        {SITE.name}, a través del correo {email} y del teléfono <a href={telHref()}>{SITE.phone}</a>, en horario de atención (
        {SITE.businessHours.toLowerCase()}).
      </p>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad de la información",
    body: (
      <p>
        Adoptamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra adulteración, pérdida,
        consulta, uso o acceso no autorizado o fraudulento. Entre ellas: acceso restringido a la información solo para el personal
        que la necesita, uso de conexiones cifradas en este sitio y en el envío de formularios, y compromisos de confidencialidad.
        Ningún sistema es completamente infalible, por lo que te recomendamos no enviar información que no sea necesaria para tu
        solicitud.
      </p>
    ),
  },
  {
    id: "transferencia",
    title: "Transferencia y transmisión de datos",
    body: (
      <>
        <p>
          Para operar este sitio y nuestros canales de comunicación podemos apoyarnos en proveedores tecnológicos (por ejemplo, de
          alojamiento web, correo electrónico o mensajería) que actúan como encargados del tratamiento y que pueden estar ubicados
          dentro o fuera de Colombia. En esos casos, la transmisión se realiza bajo las condiciones del artículo 25 del Decreto
          1377 de 2013 (compilado en el Decreto 1074 de 2015), exigiendo al encargado que trate los datos solo para las finalidades
          autorizadas y con medidas de seguridad adecuadas.
        </p>
        <p>
          Solo realizaremos transferencias internacionales de datos cuando se cumplan los requisitos del artículo 26 de la Ley 1581
          de 2012 o cuando cuentes con tu autorización expresa.
        </p>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "Conservación de los datos",
    body: (
      <p>
        Conservamos tus datos personales durante el tiempo necesario para cumplir las finalidades descritas y los deberes legales
        o contractuales aplicables. Cumplidas esas finalidades, los datos serán suprimidos o anonimizados, salvo que exista una
        obligación legal de conservarlos.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies y almacenamiento local",
    body: (
      <p>
        Este sitio no usa cookies de rastreo ni de publicidad. Solo utiliza almacenamiento local técnicamente necesario para
        recordar tu preferencia de tema (claro u oscuro), que ya viste el aviso de cookies y la hora de tu último envío del
        formulario de contacto, con el fin de evitar envíos duplicados o automatizados. Estos datos permanecen en tu navegador.
        Consulta los detalles en nuestra{" "}
        <Link href="/legal/cookies/">Política de cookies</Link>.
      </p>
    ),
  },
  {
    id: "aviso",
    title: "Aviso de privacidad",
    body: (
      <>
        <p>Esta es la versión resumida de la política, que ponemos a tu disposición en los puntos de recolección de datos:</p>
        <Callout title="Aviso de privacidad">
          <p>
            <strong>{SITE.legalName}</strong>
            {SITE.nit ? `, identificada con NIT ${SITE.nit},` : ","} con domicilio en {SITE.city}, como responsable del
            tratamiento, te informa que los datos personales que suministres a través de este sitio web y de sus canales de
            contacto serán tratados para atender tus solicitudes de información y cotización, enviarte propuestas, gestionar la
            relación comercial con tu empresa, proteger el sitio contra abusos y cumplir obligaciones legales. Solo te enviaremos
            información comercial si lo autorizas de forma expresa y opcional.
          </p>
          <p>
            Como titular tienes derecho a conocer, actualizar, rectificar y suprimir tus datos, a solicitar prueba de la
            autorización, a revocarla, a ser informado sobre el uso de tus datos y a presentar quejas ante la Superintendencia de
            Industria y Comercio. Puedes ejercer estos derechos escribiendo a {email}.
          </p>
          <p>
            Consulta la política completa de tratamiento de datos personales en esta misma página:{" "}
            <Link href={PATH}>{POLICY_URL}</Link>.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "vigencia",
    title: "Vigencia y cambios a esta política",
    body: (
      <>
        <p>
          Esta política rige a partir del <strong>{LEGAL_UPDATED}</strong>. Las bases de datos se conservarán mientras se
          mantengan las finalidades para las cuales se recolectaron los datos y no exista una solicitud de supresión procedente.
        </p>
        <p>
          Podemos actualizar esta política para reflejar cambios normativos o en nuestros procesos. Cualquier cambio sustancial se
          publicará en esta página con su nueva fecha de actualización y, cuando corresponda, te lo comunicaremos por los medios
          de contacto que nos hayas suministrado antes de su aplicación.
        </p>
      </>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalDoc
      title="Política de privacidad y tratamiento de datos personales"
      lead="Cómo recolectamos, usamos y protegemos tus datos personales, y cómo puedes ejercer tus derechos como titular, de acuerdo con la Ley 1581 de 2012 y sus normas reglamentarias."
      crumb="Privacidad"
      current={PATH}
      sections={sections}
    />
  );
}
