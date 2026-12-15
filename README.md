# AJ System

Sitio corporativo de **AJ System** — servicios tecnológicos, venta de equipos y software para empresas, con seis áreas integradas: Gerencia, Ingeniería, Logística, Soporte Técnico, Jurídica y Contabilidad.

- **Frontend**: Next.js 16 + TypeScript + Tailwind CSS v4, exportado como sitio estático (GitHub Pages o cualquier hosting estático).
- **Backend**: FastAPI (Python) para recibir, validar y almacenar las solicitudes del formulario de contacto.
- El proyecto no usa PHP.

```
ajsystem/
├── frontend/                 # Next.js (sitio público)
│   ├── public/brand/         # Logo limpio (PNG/WebP transparente)
│   ├── public/media/         # Fotos (WebP) y videos (MP4) optimizados desde resources/
│   └── src/
│       ├── app/              # Rutas: /, /nosotros, /servicios, /servicios/[slug], /contacto,
│       │                     #        /novedades, /novedades/[slug], /legal/*, sitemap, robots
│       ├── components/       # UI, layout, secciones, media, contacto
│       ├── content/          # Contenido editable: áreas, servicios, equipo, medios, FAQ, novedades…
│       └── lib/site.ts       # Datos de la empresa (correo, teléfono, WhatsApp, razón social…)
├── backend/python/           # FastAPI: POST /contact (SQLite + JSONL, anti-spam, SMTP opcional)
└── resources/                # Material original (logos, fotos y videos)
```

## Identidad visual

| Elemento | Valor |
| --- | --- |
| Paleta (del aro del logo) | `#1CCAED` cian · `#2F7BFF` azul · `#3845C4` índigo · `#7A3CF0` violeta · `#A43BE8` púrpura · `#C824E4` magenta |
| Tema | Fondo blanco por defecto, modo oscuro con el botón sol/luna (se recuerda en el navegador) |
| Tipografías | **Montserrat** (títulos) · **Inter** (texto) · **Century Gothic** (subtítulos; si el equipo no la tiene se usa *Didact Gothic*) · **Orbitron** (fuente tech: etiquetas y cifras) |
| Logo | `resources/logos/logo-ajsystem-transparente.png`: versión con transparencia real. El original traía el fondo de cuadros pintado dentro de la imagen |

## Datos pendientes antes de publicar

Busca `PENDIENTE` en `frontend/src`. Son valores de la empresa que hay que confirmar. Casi todos se pueden fijar con variables de entorno, sin tocar código:

| Variable (`NEXT_PUBLIC_*`) | Qué es |
| --- | --- |
| `SITE_URL` | Dominio definitivo (SEO, sitemap, canonical) |
| `CONTACT_EMAIL`, `CONTACT_PHONE` | Correo y teléfono corporativos |
| `WHATSAPP_NUMBER` | WhatsApp empresarial, solo dígitos con indicativo (p. ej. `573001234567`) |
| `LEGAL_NAME`, `NIT`, `CITY`, `ADDRESS` | Datos legales usados en el pie de página y en las políticas |
| `API_URL` | URL pública del backend FastAPI (si no se define, el formulario abre el correo del visitante) |
| `BASE_PATH` | Prefijo de ruta para GitHub Pages (`/REPO`). Vacío si se usa dominio propio |

Además:

- **Equipo directivo** (`src/content/team.ts`): confirma que nombres, cargos y perfiles son reales y que cada persona autorizó aparecer en el sitio. Agrega fotos profesionales en `public/media/team/`.
- **Testimonios** (`src/content/testimonials.ts`): la sección solo aparece cuando hay testimonios reales y autorizados.
- **Trayectoria** (`src/content/about.ts`): año de fundación, cifras y proyectos. Solo se muestran si se diligencian.
- **Redes sociales** (`SITE.social` en `src/lib/site.ts`): vacías hasta que existan las cuentas oficiales.

## Lista de verificación antes de publicar

- [ ] Aprobación escrita de misión, visión, objetivos, valores y del texto de "Quiénes somos" (`src/content/about.ts`).
- [ ] Responsables por área: confirmar nombres y cargos. Marcar `verified: true` en `src/content/team.ts` solo con el consentimiento de cada persona; mientras no se haga, el sitio muestra el cargo sin nombre.
- [ ] Validar la lista de sectores a los que se dirige la empresa (`SECTORS` en `src/content/about.ts`).
- [ ] Confirmar que Jurídica y Contabilidad prestan sus servicios a terceros (`gestion-contractual` y `reportes-financieros` en `src/content/services.ts`). Si no es así, se eliminan de la lista y los conteos se ajustan solos.
- [ ] Confirmar el tiempo de respuesta y el horario (`NEXT_PUBLIC_RESPONSE_TIME`, `NEXT_PUBLIC_BUSINESS_HOURS`, y `CONTACT_RESPONSE_TIME` en el backend).
- [ ] Revisión de los textos legales por un abogado en Colombia.
- [ ] Definir `API_URL` para que el formulario guarde las solicitudes. Sin esa variable, el formulario abre el correo del visitante y no registra nada.
- [ ] Fotos con logos de terceros (`recepcion-entidad-*`, marcadas `thirdParty`): están ocultas. Mostrarlas solo con autorización del cliente.

## Desarrollo local

### Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
npm run build        # exporta el sitio estático en frontend/out
```

### Backend

> En este equipo `python3 -m venv` falla porque falta `python3.12-venv`. Se instala con `sudo apt install python3-venv` o se usa la opción con `--target` de abajo.

```bash
cd backend/python
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

Detalles del backend (endpoints, anti-spam, SMTP y pruebas) en [`backend/python/README.md`](backend/python/README.md).

## Regenerar fotos y videos optimizados

Las fotos de `resources/photos_ajsystem` se convierten a WebP en dos tamaños: ≤1600 px y ≤720 px (`-sm`). Los videos se recodifican a H.264 de 540 px, sin audio, más una imagen de portada (póster). Si agregas fotos nuevas, conviértelas con ImageMagick y ffmpeg y regístralas en `frontend/src/content/media.ts`:

```bash
magick "foto.jpeg" -auto-orient -strip -resize '1600x1600>' -quality 72 frontend/public/media/photos/<slug>.webp
magick "foto.jpeg" -auto-orient -strip -resize '720x720>'  -quality 66 frontend/public/media/photos/<slug>-sm.webp
ffmpeg -i video.mp4 -an -c:v libx264 -crf 29 -preset slow -movflags +faststart -vf scale=540:-2 frontend/public/media/video/<slug>.mp4
```

## Despliegue

### Frontend → GitHub Pages

El workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) construye y publica el sitio en cada push a `main`.

1. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
2. En **Settings → Secrets and variables → Actions → Variables**, crea las variables que necesites: `SITE_URL`, `API_URL`, `CONTACT_EMAIL`, `CONTACT_PHONE`, `WHATSAPP_NUMBER`, `LEGAL_NAME`, `NIT`, `CITY`, `ADDRESS`. Si usas un dominio propio, crea también `CUSTOM_DOMAIN`; así el sitio se sirve sin el prefijo `/REPO`.
3. GitHub Pages sirve el sitio por HTTPS.

### Backend → Render / Railway / Fly

GitHub Pages solo sirve archivos estáticos. Para que el formulario guarde las solicitudes:

1. Despliega `backend/python/` en un servicio con disco persistente para la base SQLite.
2. Configura `CORS_ORIGINS` con el dominio del sitio y, si quieres recibir avisos por correo, las variables `SMTP_*`.
3. Define la variable `API_URL` en GitHub y vuelve a ejecutar el workflow.
