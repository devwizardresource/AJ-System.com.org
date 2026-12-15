import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { type LegalSection } from "@/components/legal/LegalDoc";
import { Callout, List } from "@/components/legal/Prose";
import { CONTACT_COOLDOWN_KEY, COOKIE_ACK_KEY, THEME_STORAGE_KEY } from "@/components/legal/storage";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/legal/cookies/";

export const metadata: Metadata = pageMeta({
  path: PATH,
  title: "Política de cookies",
  description: `El sitio de ${SITE.name} solo usa almacenamiento local técnicamente necesario (tema, aviso de cookies y protección del formulario de contacto). No usamos cookies de rastreo ni de publicidad.`,
});

const STORAGE = [
  {
    name: THEME_STORAGE_KEY,
    type: "Almacenamiento local (localStorage) · propio",
    purpose: "Recuerda si prefieres ver el sitio en modo claro u oscuro.",
    duration: "Hasta que lo borres desde tu navegador.",
  },
  {
    name: COOKIE_ACK_KEY,
    type: "Almacenamiento local (localStorage) · propio",
    purpose: "Recuerda que ya leíste el aviso de cookies para no mostrártelo en cada visita.",
    duration: "Hasta que lo borres desde tu navegador.",
  },
  {
    name: CONTACT_COOLDOWN_KEY,
    type: "Almacenamiento local (localStorage) · propio",
    purpose:
      "Guarda la hora de tu último envío exitoso del formulario de contacto (solo cuando la solicitud se registra en nuestro sistema) para evitar envíos duplicados o automatizados.",
    duration: "Hasta que lo borres desde tu navegador.",
  },
];

const sections: LegalSection[] = [
  {
    id: "que-son",
    title: "Qué son las cookies y el almacenamiento local",
    body: (
      <>
        <p>
          Las <strong>cookies</strong> son pequeños archivos que un sitio web guarda en tu navegador para recordar información
          entre visitas. El <strong>almacenamiento local</strong> (localStorage) cumple una función similar: guarda datos simples
          en tu dispositivo, que no se envían automáticamente a ningún servidor.
        </p>
        <p>
          Ambas tecnologías pueden usarse con fines muy distintos: desde recordar una preferencia hasta medir la navegación o
          mostrar publicidad. Por eso te contamos con exactitud qué usa este sitio.
        </p>
      </>
    ),
  },
  {
    id: "que-usamos",
    title: "Qué usamos en este sitio",
    body: (
      <>
        <p>
          Actualmente, el sitio de {SITE.name} usa únicamente <strong>almacenamiento local técnicamente necesario</strong>, de
          origen propio:
        </p>
        <div className="grid gap-4">
          {STORAGE.map((s) => (
            <div key={s.name} className="glass rounded-2xl p-5">
              <p className="font-mono text-sm font-semibold break-all text-fg">
                <code>{s.name}</code>
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-2 text-[0.95rem] sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-x-4">
                <dt className="font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase sm:pt-1">Tipo</dt>
                <dd>{s.type}</dd>
                <dt className="font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase sm:pt-1">Finalidad</dt>
                <dd>{s.purpose}</dd>
                <dt className="font-tech text-[0.62rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase sm:pt-1">Duración</dt>
                <dd>{s.duration}</dd>
              </dl>
            </div>
          ))}
        </div>
        <p>
          Estos datos se quedan en tu navegador: no te identifican, no se envían a nuestros servidores ni se comparten con
          terceros, y solo se usan para que el sitio funcione como esperas.
        </p>
      </>
    ),
  },
  {
    id: "que-no-usamos",
    title: "Qué no usamos",
    body: (
      <>
        <Callout title="En este momento">
          <List
            items={[
              "No usamos cookies ni herramientas de analítica o medición de audiencia.",
              "No usamos cookies de publicidad, remarketing o perfilamiento.",
              "No incorporamos rastreadores de redes sociales ni de otros terceros.",
            ]}
          />
        </Callout>
        <p>
          Si haces clic en un enlace externo, como el botón de WhatsApp, saldrás de este sitio y el servicio de destino podrá usar
          sus propias cookies, de acuerdo con sus políticas.
        </p>
      </>
    ),
  },
  {
    id: "gestion",
    title: "Cómo gestionar o eliminar estos datos",
    body: (
      <>
        <p>Tienes control total sobre el almacenamiento local de este sitio:</p>
        <List
          items={[
            <><strong>Preferencia de tema:</strong> cámbiala en cualquier momento con el botón de modo claro/oscuro del menú.</>,
            <><strong>Borrar los datos del sitio:</strong> en la configuración de privacidad de tu navegador, busca la opción para eliminar los datos o el almacenamiento de sitios web y selecciona este sitio.</>,
            <><strong>Navegación privada:</strong> en modo incógnito o privado, el navegador borra estos datos al cerrar la ventana.</>,
          ]}
        />
        <p>
          Si los eliminas, el sitio seguirá funcionando con normalidad: se mostrará en modo claro, volverás a ver el aviso de
          cookies y el formulario de contacto no recordará tu último envío.
        </p>
      </>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en esta política",
    body: (
      <p>
        Si en el futuro incorporamos herramientas de analítica u otras tecnologías no esenciales, actualizaremos esta política
        antes de activarlas y, cuando la ley lo exija, te pediremos tu consentimiento previo.
      </p>
    ),
  },
  {
    id: "contacto",
    title: "Más información",
    body: (
      <p>
        Para conocer cómo tratamos tus datos personales, consulta la{" "}
        <Link href="/legal/privacidad/">Política de privacidad y tratamiento de datos personales</Link>. Si tienes dudas sobre
        esta política, escríbenos a{" "}
        <a href={`mailto:${SITE.email}`} className="break-all">
          {SITE.email}
        </a>
        .
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalDoc
      title="Política de cookies"
      lead="Este sitio usa solo el almacenamiento técnicamente necesario para recordar tus preferencias. Sin rastreo y sin publicidad."
      crumb="Cookies"
      current={PATH}
      sections={sections}
    />
  );
}
