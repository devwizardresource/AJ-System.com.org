import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { LEGAL_UPDATED, type LegalSection } from "@/components/legal/LegalDoc";
import { List } from "@/components/legal/Prose";
import { pageMeta } from "@/lib/seo";
import { SITE, telHref } from "@/lib/site";

const PATH = "/legal/terminos/";

export const metadata: Metadata = pageMeta({
  path: PATH,
  title: "Términos y condiciones de uso",
  description: `Condiciones de uso del sitio web de ${SITE.name}: uso permitido, propiedad intelectual, alcance de las cotizaciones, enlaces externos, responsabilidad y ley aplicable en Colombia.`,
});

const email = (
  <a href={`mailto:${SITE.email}`} className="break-all">
    {SITE.email}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "aceptacion",
    title: "Aceptación de los términos",
    body: (
      <>
        <p>
          Estos términos y condiciones regulan el acceso y el uso del sitio web de <strong>{SITE.legalName}</strong> (en adelante,
          «{SITE.name}»). Al navegar por el sitio o usar sus formularios y canales de contacto, aceptas estas condiciones. Si no
          estás de acuerdo con ellas, te pedimos no usar el sitio.
        </p>
      </>
    ),
  },
  {
    id: "sitio",
    title: "Sobre este sitio",
    body: (
      <p>
        Este sitio tiene una finalidad informativa y comercial: presentar a {SITE.name}, sus líneas de negocio, servicios,
        contenidos y canales de contacto. La información publicada es de carácter general y no constituye una oferta mercantil, una asesoría
        técnica, jurídica o contable para un caso particular, ni un compromiso contractual.
      </p>
    ),
  },
  {
    id: "uso",
    title: "Uso permitido",
    body: (
      <>
        <p>Te comprometes a usar el sitio de forma lícita, de buena fe y conforme a estos términos. En particular, no está permitido:</p>
        <List
          items={[
            "Enviar información falsa, incompleta o de terceros sin su autorización a través de los formularios.",
            "Usar el sitio para enviar publicidad no solicitada, contenido ilícito, ofensivo o que vulnere derechos de terceros.",
            "Intentar acceder sin autorización a sistemas, datos o áreas restringidas, o interferir con el funcionamiento del sitio.",
            "Introducir virus, código malicioso o realizar acciones que sobrecarguen la infraestructura del sitio.",
            "Extraer contenidos de forma masiva o automatizada sin autorización previa y por escrito.",
          ]}
        />
      </>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: (
      <>
        <p>
          El nombre {SITE.name}, el logotipo, el diseño del sitio, los textos, las fotografías propias, los videos, los íconos y
          los demás contenidos son de titularidad de {SITE.legalName} o se usan con autorización, y están protegidos por las normas
          de propiedad intelectual y de derechos de autor vigentes en Colombia.
        </p>
        <p>
          Puedes consultar y compartir los enlaces del sitio para fines personales o informativos. Cualquier reproducción,
          distribución, modificación o uso comercial de sus contenidos requiere autorización previa y por escrito de {SITE.name}.
        </p>
        <p>
          Las marcas, nombres comerciales o signos distintivos de terceros que puedan aparecer en fotografías o contenidos del
          sitio pertenecen a sus respectivos titulares. Su aparición no implica relación comercial, patrocinio ni respaldo.
        </p>
      </>
    ),
  },
  {
    id: "cotizaciones",
    title: "Información comercial y cotizaciones",
    body: (
      <>
        <p>
          Las descripciones de servicios, equipos y soluciones publicadas en el sitio son orientativas. Las fotografías y
          videos corresponden a nuestra operación real; las marcas, modelos y referencias que aparecen en ellos son ejemplos y
          pueden no coincidir con los que se suministren en cada caso.
        </p>
        <p>
          Las cotizaciones o propuestas que te enviemos como respuesta a una solicitud son <strong>informativas y no vinculantes</strong>{" "}
          hasta que se formalicen mediante un contrato, una orden de compra aceptada o un documento equivalente firmado por las
          partes. Los precios, la disponibilidad de equipos, los tiempos de entrega y las condiciones de garantía están sujetos a
          confirmación en ese momento y a la vigencia indicada en cada propuesta.
        </p>
      </>
    ),
  },
  {
    id: "formularios",
    title: "Formularios y comunicaciones",
    body: (
      <p>
        Al enviarnos un formulario o escribirnos por cualquiera de nuestros canales, declaras que la información suministrada es
        veraz y que estás autorizado para compartirla. Los datos personales que nos envíes se tratan de acuerdo con nuestra{" "}
        <Link href="/legal/privacidad/">Política de privacidad y tratamiento de datos personales</Link>. Haremos lo posible por
        responder en un plazo estimado de {SITE.responseTime}, sin que este plazo constituya una obligación contractual.
      </p>
    ),
  },
  {
    id: "enlaces",
    title: "Enlaces a sitios de terceros",
    body: (
      <p>
        El sitio puede contener enlaces a servicios de terceros, como WhatsApp o clientes de correo electrónico. {SITE.name} no
        controla esos servicios ni es responsable de sus contenidos, políticas de privacidad o prácticas. Te recomendamos revisar
        los términos y políticas de cada tercero antes de usarlos.
      </p>
    ),
  },
  {
    id: "disponibilidad",
    title: "Disponibilidad del sitio",
    body: (
      <p>
        Procuramos que el sitio esté disponible y actualizado, pero no garantizamos que funcione sin interrupciones o errores.
        Podemos suspender temporalmente el acceso por mantenimiento, actualizar contenidos o modificar su estructura en cualquier
        momento y sin previo aviso.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "Limitación de responsabilidad",
    body: (
      <>
        <p>En la medida permitida por la ley colombiana, {SITE.name} no será responsable por:</p>
        <List
          items={[
            "Decisiones tomadas exclusivamente con base en la información general publicada en el sitio, sin una asesoría o propuesta específica.",
            "Daños derivados de interrupciones, fallas técnicas, virus o accesos no autorizados que no sean atribuibles a su culpa.",
            "Los contenidos, servicios o políticas de sitios de terceros enlazados.",
            "El uso indebido del sitio por parte de los usuarios.",
          ]}
        />
        <p>
          Esta limitación no afecta los derechos que la ley reconoce de forma irrenunciable ni las obligaciones que {SITE.name}{" "}
          asuma en los contratos que celebre con sus clientes.
        </p>
      </>
    ),
  },
  {
    id: "modificaciones",
    title: "Modificaciones",
    body: (
      <p>
        Podemos modificar estos términos en cualquier momento. La versión vigente es la publicada en esta página, con su fecha de
        última actualización ({LEGAL_UPDATED}). El uso del sitio después de una modificación implica la aceptación de los nuevos
        términos.
      </p>
    ),
  },
  {
    id: "ley",
    title: "Ley aplicable y jurisdicción",
    body: (
      <p>
        Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia relacionada con el uso del sitio
        se procurará resolver primero de forma directa y amistosa; de no ser posible, se someterá a los jueces competentes de
        Colombia.
      </p>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    body: (
      <p>
        Si tienes preguntas sobre estos términos, escríbenos a {email}, llámanos al <a href={telHref()}>{SITE.phone}</a> o usa
        nuestro <Link href="/contacto/">formulario de contacto</Link>.
      </p>
    ),
  },
];

export default function TerminosPage() {
  return (
    <LegalDoc
      title="Términos y condiciones de uso"
      lead="Las reglas para usar este sitio web: qué puedes hacer, cómo protegemos nuestros contenidos y qué alcance tiene la información comercial que publicamos."
      crumb="Términos"
      current={PATH}
      sections={sections}
    />
  );
}
