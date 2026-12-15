"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { SERVICES } from "@/content/services";
import { SITE, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/asset";
import { CONTACT_COOLDOWN_KEY } from "@/components/legal/storage";
import { buttonClass } from "@/components/ui/primitives";
import { ArrowRightIcon, CheckIcon, ClockIcon, MailIcon, ShieldCheckIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */
const OTHER_EQUIPOS = "Otros equipos o accesorios";
/** Label used before OTHER_EQUIPOS was renamed: still accepted in ?servicio= links. */
const LEGACY_OTHER_EQUIPOS = "Venta de equipos (otro)";
const OTHER = "Otro";
const MIN_ELAPSED_MS = 3_000; // time-trap: faster than this = bot
const MAX_ELAPSED_MS = 86_400_000; // the API clamps to this as well
const COOLDOWN_MS = 60_000; // client-side rate limit between successful sends (API mode only)
const REQUEST_TIMEOUT_MS = 15_000;
/** Windows / Outlook mail handlers truncate or refuse mailto: URLs above ~2,000 chars. */
const MAILTO_HREF_MAX = 1_900;
/** Fields the API may report that have no visible control (anti-bot / attribution). */
const HIDDEN_FIELDS = new Set(["elapsed_ms", "page", "website"]);

type FieldName = "full_name" | "company" | "position" | "email" | "phone" | "service" | "message" | "consent";

type Values = {
  full_name: string;
  company: string;
  position: string;
  email: string;
  phone: string;
  /** null = not chosen yet (the URL / prop preset applies) */
  service: string | null;
  message: string;
  consent: boolean;
  /** Optional, unchecked by default: separate authorisation for commercial information. */
  marketing_opt_in: boolean;
  website: string;
};

type Resolved = Omit<Values, "service"> & { service: string };
type Errors = Partial<Record<FieldName, string>>;
type Mailto = { href: string; truncated: boolean; text: string };
type Result =
  | { mode: "api"; id?: string; message?: string }
  | { mode: "mailto"; href: string; whatsapp: string; truncated: boolean; text: string };

const INITIAL: Values = {
  full_name: "",
  company: "",
  position: "",
  email: "",
  phone: "",
  service: null,
  message: "",
  consent: false,
  marketing_opt_in: false,
  website: "",
};

const FIELD_ORDER: FieldName[] = ["full_name", "company", "position", "email", "phone", "service", "message", "consent"];

const LABELS: Record<FieldName, string> = {
  full_name: "Nombre completo",
  company: "Empresa",
  position: "Cargo",
  email: "Correo electrónico",
  phone: "Teléfono",
  service: "Servicio de interés",
  message: "Descripción de la necesidad",
  consent: "Autorización de tratamiento de datos",
};

const MAX: Record<Exclude<FieldName, "consent" | "service">, number> = {
  full_name: 120,
  company: 160,
  position: 120,
  email: 254,
  phone: 20,
  message: 4000,
};

function resolveService(input?: string | null): string | undefined {
  if (!input) return undefined;
  const value = input.trim();
  const bySlug = SERVICES.find((s) => s.slug === value);
  if (bySlug) return bySlug.title;
  const byTitle = SERVICES.find((s) => s.title.toLowerCase() === value.toLowerCase());
  if (byTitle) return byTitle.title;
  if (value === OTHER_EQUIPOS || value === LEGACY_OTHER_EQUIPOS || value === "equipos") return OTHER_EQUIPOS;
  if (value.toLowerCase() === "otro") return OTHER;
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Validation (mirrors the FastAPI model)                              */
/* ------------------------------------------------------------------ */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Special-use TLDs the API (email-validator) rejects. */
const RESERVED_TLDS = new Set(["local", "localhost", "test", "invalid", "example", "onion", "arpa", "internal"]);
/** Same rule as the API once `-().` are turned into spaces. */
const PHONE_RE = /^\+?\d[\d ]*\d$/;
const squash = (s: string) => s.replace(/\s+/g, " ").trim();
/** Mirrors the API's multi-line normalisation (models/contact.py `_multi_line`). */
const normaliseMessage = (s: string) =>
  s
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, " ")
    .split("\n")
    .map((line) => line.replace(/ {2,}/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

function validateField(name: FieldName, v: Resolved): string | undefined {
  switch (name) {
    case "full_name": {
      const s = squash(v.full_name);
      if (!s) return "Escribe tu nombre completo.";
      if (s.length < 3) return "El nombre debe tener al menos 3 caracteres.";
      return undefined;
    }
    case "company": {
      const s = squash(v.company);
      if (!s) return "Escribe el nombre de tu empresa o entidad.";
      if (s.length < 2) return "El nombre de la empresa es muy corto.";
      return undefined;
    }
    case "position":
      return v.position.length > MAX.position ? "El cargo es demasiado largo." : undefined;
    case "email": {
      const s = v.email.trim();
      if (!s) return "Escribe tu correo electrónico.";
      if (!EMAIL_RE.test(s)) return "Revisa el correo: debe tener el formato nombre@empresa.com.";
      if (RESERVED_TLDS.has(s.split(".").pop()!.toLowerCase())) return "Usa un correo con un dominio real (por ejemplo, nombre@empresa.com).";
      return undefined;
    }
    case "phone": {
      const s = squash(v.phone);
      if (!s) return "Escribe un teléfono de contacto.";
      const cleaned = squash(s.replace(/[-().]/g, " "));
      const digits = cleaned.replace(/\D/g, "").length;
      if (!PHONE_RE.test(cleaned)) return "Usa solo números, espacios y el signo + al inicio.";
      if (digits < 7 || digits > 15 || s.length > MAX.phone) return "El teléfono debe tener entre 7 y 15 dígitos.";
      return undefined;
    }
    case "service":
      return v.service ? undefined : "Selecciona el servicio que te interesa.";
    case "message": {
      const s = normaliseMessage(v.message);
      if (!s) return "Cuéntanos qué necesitas.";
      if (s.length < 10) return "Danos un poco más de detalle (mínimo 10 caracteres).";
      if (s.length > MAX.message) return "La descripción supera los 4000 caracteres.";
      return undefined;
    }
    case "consent":
      return v.consent ? undefined : "Debes autorizar el tratamiento de tus datos para poder responderte.";
  }
}

function validateAll(v: Resolved): Errors {
  const errors: Errors = {};
  for (const name of FIELD_ORDER) {
    const e = validateField(name, v);
    if (e) errors[name] = e;
  }
  return errors;
}

/* ------------------------------------------------------------------ */
/* Fallback channels                                                   */
/* ------------------------------------------------------------------ */
const CONSENT_TEXT = `Autorizo a ${SITE.legalName} a tratar mis datos personales para atender esta solicitud, enviarme propuestas y gestionar la relación comercial, conforme a la Ley 1581 de 2012 y a la Política de tratamiento de datos personales.`;
const TRUNCATED_NOTE = "… (mensaje recortado; lo completo al responder)";

function mailtoText(v: Resolved, message: string): { subject: string; body: string } {
  const subject = `Solicitud de contacto: ${v.service} – ${squash(v.company)}`;
  const body = [
    "Hola, equipo de AJ System:",
    "",
    "Les escribo desde el formulario del sitio web con la siguiente solicitud.",
    "",
    `Nombre completo: ${squash(v.full_name)}`,
    `Empresa: ${squash(v.company)}`,
    `Cargo: ${squash(v.position) || "—"}`,
    `Correo electrónico: ${v.email.trim()}`,
    `Teléfono: ${squash(v.phone)}`,
    `Servicio de interés: ${v.service}`,
    "",
    "Descripción de la necesidad:",
    message,
    "",
    CONSENT_TEXT,
    `Acepto recibir información comercial de ${SITE.name}: ${v.marketing_opt_in ? "Sí" : "No"}.`,
  ].join("\n");
  return { subject, body };
}

const mailtoHref = (subject: string, body: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Pre-filled e-mail. The budget is measured on the ENCODED URL (accents, spaces and
 * line breaks grow 3–6×), and the message is cut on code points so emoji never
 * leave a lone surrogate (encodeURIComponent would throw).
 */
function buildMailto(v: Resolved): Mailto {
  const full = normaliseMessage(v.message);
  const complete = mailtoText(v, full);
  const text = `Asunto: ${complete.subject}\n\n${complete.body}`;
  const href = mailtoHref(complete.subject, complete.body);
  if (href.length <= MAILTO_HREF_MAX) return { href, truncated: false, text };

  const chars = Array.from(full);
  let lo = 0;
  let hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    const t = mailtoText(v, chars.slice(0, mid).join("").trimEnd() + TRUNCATED_NOTE);
    if (mailtoHref(t.subject, t.body).length <= MAILTO_HREF_MAX) lo = mid;
    else hi = mid - 1;
  }
  const cut = mailtoText(v, chars.slice(0, lo).join("").trimEnd() + TRUNCATED_NOTE);
  return { href: mailtoHref(cut.subject, cut.body), truncated: true, text };
}

function buildWhatsapp(v?: Partial<Resolved>): string {
  if (!v || !v.full_name) return whatsappHref();
  const intro = `Hola, ${SITE.name}. Soy ${squash(v.full_name)}${v.company ? ` de ${squash(v.company)}` : ""}`;
  const parts = [
    /[.!?]$/.test(intro) ? intro : `${intro}.`,
    v.service ? `Me interesa: ${v.service}.` : "",
    v.message ? squash(v.message).slice(0, 400) : "",
  ].filter(Boolean);
  return whatsappHref(parts.join(" "));
}

/** Wall clock & navigation helpers (kept outside the component: only called from event handlers). */
const now = () => Date.now();
const openUrl = (href: string) => window.location.assign(href);

function readCooldown(): number {
  try {
    return Number(window.localStorage.getItem(CONTACT_COOLDOWN_KEY)) || 0;
  } catch {
    return 0;
  }
}

function writeCooldown() {
  try {
    window.localStorage.setItem(CONTACT_COOLDOWN_KEY, String(Date.now()));
  } catch {
    /* storage unavailable (private mode): ignore */
  }
}

/* Read ?servicio=<slug> without useSearchParams (no Suspense needed in static export) */
const noopSubscribe = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => "";

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function ContactForm({
  defaultService,
  compact = false,
  headingLevel = "h3",
}: {
  defaultService?: string;
  compact?: boolean;
  /** Level of the confirmation heading (one below the heading that introduces the form). */
  headingLevel?: "h3" | "h4";
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  /** true when formError refers to field errors (hidden once they are fixed) */
  const [formErrorIsFields, setFormErrorIsFields] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const mountedAt = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const search = useSyncExternalStore(noopSubscribe, getSearch, getServerSearch);
  const preset = resolveService(new URLSearchParams(search).get("servicio")) ?? resolveService(defaultService) ?? "";
  const resolved: Resolved = { ...values, service: values.service ?? preset };

  useEffect(() => {
    mountedAt.current = now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const setField = (name: keyof Values, value: string | boolean) => {
    const next = { ...values, [name]: value } as Values;
    setValues(next);
    if (name !== "website" && touched[name as FieldName]) {
      const err = validateField(name as FieldName, { ...next, service: next.service ?? preset });
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
      const checked = e.target.checked;
      setField(name as keyof Values, checked);
      if (name === "consent") {
        // Validate the checkbox immediately: it has no meaningful "blur" moment.
        setTouched((t) => ({ ...t, consent: true }));
        setErrors((prev) => ({ ...prev, consent: validateField("consent", { ...resolved, consent: checked }) }));
      }
      return;
    }
    setField(name as keyof Values, value);
  };

  const onBlur = (name: FieldName) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, resolved) }));
  };

  const focusField = (name: FieldName) => {
    requestAnimationFrame(() => document.getElementById(id(name))?.focus());
  };

  const resetForm = () => {
    setValues(INITIAL);
    setErrors({});
    setTouched({});
    setFormError(null);
    setFailure(null);
    setResult(null);
    setStatus("idle");
    mountedAt.current = now();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const current = resolved;
    const errs = validateAll(current);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELD_ORDER.map((n) => [n, true])));
    setFailure(null);

    const invalid = FIELD_ORDER.filter((n) => errs[n]);
    if (invalid.length) {
      setFormErrorIsFields(true);
      setFormError(
        invalid.length === 1 ? "Revisa el campo marcado para continuar." : `Revisa los ${invalid.length} campos marcados para continuar.`,
      );
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setFormError(null);

    const elapsed = Math.min(Math.max(0, now() - mountedAt.current), MAX_ELAPSED_MS);

    // Anti-bot: honeypot filled or submitted too fast → pretend success, send nothing.
    if (current.website || elapsed < MIN_ELAPSED_MS) {
      setResult({ mode: "api" });
      setStatus("success");
      return;
    }

    // Static hosting without backend → open the visitor's e-mail client.
    // No cooldown here: nothing has been received yet, and re-opening the
    // e-mail (e.g. after "Volver al formulario") must always work.
    if (!SITE.apiUrl) {
      const mail = buildMailto(current);
      setResult({ mode: "mailto", ...mail, whatsapp: buildWhatsapp(current) });
      setStatus("success");
      openUrl(mail.href);
      return;
    }

    const last = readCooldown();
    const wait = COOLDOWN_MS - (now() - last);
    if (last && wait > 0) {
      setFormErrorIsFields(false);
      setFormError(
        `Acabamos de recibir una solicitud desde este navegador. Espera ${Math.ceil(wait / 1000)} segundos antes de enviar otra o escríbenos por WhatsApp.`,
      );
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(`${SITE.apiUrl.replace(/\/+$/, "")}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          full_name: squash(current.full_name),
          company: squash(current.company),
          position: squash(current.position),
          email: current.email.trim(),
          phone: squash(current.phone),
          service: current.service,
          message: normaliseMessage(current.message),
          consent: current.consent,
          marketing_opt_in: current.marketing_opt_in,
          website: current.website,
          elapsed_ms: elapsed,
          page: window.location.pathname,
        }),
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; id?: string; message?: string; errors?: { field: string; message: string }[] }
        | null;

      if (res.ok && data?.ok) {
        writeCooldown();
        setResult({ mode: "api", id: data.id, message: data.message });
        setValues(INITIAL);
        setErrors({});
        setTouched({});
        setStatus("success");
        return;
      }

      if (res.status === 422 && data?.errors?.length) {
        const serverErrors: Errors = {};
        for (const err of data.errors) {
          if ((FIELD_ORDER as string[]).includes(err.field)) serverErrors[err.field as FieldName] = err.message;
        }
        const first = FIELD_ORDER.find((n) => serverErrors[n]);
        if (first) {
          setErrors(serverErrors);
          setFormErrorIsFields(true);
          setFormError("Revisa los campos marcados para continuar.");
          setStatus("idle");
          requestAnimationFrame(() => summaryRef.current?.focus());
          return;
        }
        if (data.errors.every((err) => HIDDEN_FIELDS.has(err.field))) {
          // Nothing the visitor can fix in the form (e.g. a stale page): restart the timer.
          mountedAt.current = now();
          setStatus("error");
          setFailure(
            "No pudimos validar el envío. Recarga la página e inténtalo de nuevo; tus datos siguen en el formulario. También puedes enviarnos la información por correo o WhatsApp.",
          );
          return;
        }
      }

      setStatus("error");
      setFailure(
        res.status === 429
          ? "Recibimos varias solicitudes desde tu conexión en poco tiempo. Intenta de nuevo en unos minutos o usa una de estas alternativas."
          : res.status >= 500
            ? "Hubo un error del servidor y no pudimos registrar tu solicitud. Tus datos siguen en el formulario: inténtalo de nuevo en unos minutos o envíanos la información por correo o WhatsApp."
            : "No pudimos registrar tu solicitud en este momento. Tus datos siguen en el formulario: inténtalo de nuevo o envíanos la información por correo o WhatsApp.",
      );
    } catch (err) {
      setStatus("error");
      setFailure(
        err instanceof DOMException && err.name === "AbortError"
          ? "El servidor tardó demasiado en responder. Tus datos siguen en el formulario: inténtalo de nuevo o envíanos la información por correo o WhatsApp."
          : "No hay conexión con el servidor. Revisa tu conexión a internet o envíanos la información por correo o WhatsApp.",
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  /* ---------------- Success ---------------- */
  if (status === "success" && result) {
    const back =
      result.mode === "mailto"
        ? () => {
            // Keep the data: the visitor may not have completed the e-mail.
            setResult(null);
            setStatus("idle");
          }
        : resetForm;
    return <SuccessPanel result={result} headingRef={successRef} onReset={back} compact={compact} headingLevel={headingLevel} />;
  }

  /* ---------------- Form ---------------- */
  const describedBy = (name: FieldName, hint?: boolean) =>
    [hint ? id(`${name}-hint`) : null, errors[name] ? id(`${name}-error`) : null].filter(Boolean).join(" ") || undefined;

  const control = (name: Exclude<FieldName, "consent">, hint = false) => ({
    id: id(name),
    name,
    onBlur: onBlur(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(name, hint),
    className: cn(inputBase, errors[name] ? inputInvalid : "border-border"),
  });

  const invalidList = FIELD_ORDER.filter((n) => errors[n]);
  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} className="relative" aria-describedby={id("required-note")} aria-busy={submitting}>
      <p id={id("required-note")} className="mb-5 font-gothic text-sm text-fg-subtle">
        Los campos marcados con <span className="font-semibold text-accent">*</span> son obligatorios.
      </p>

      {formError && (!formErrorIsFields || invalidList.length > 0) ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-2xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-800 outline-none focus-visible:outline-2 dark:text-red-200"
        >
          <p className="font-gothic font-semibold">{formError}</p>
          {invalidList.length ? (
            <ul className="mt-2 list-inside list-disc space-y-1">
              {invalidList.map((n) => (
                <li key={n}>
                  <a
                    href={`#${id(n)}`}
                    onClick={(ev) => {
                      ev.preventDefault();
                      focusField(n);
                    }}
                    className="underline underline-offset-2 hover:no-underline"
                  >
                    {LABELS[n]}
                  </a>
                  : {errors[n]}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className={cn("grid gap-x-5", compact ? "gap-y-4" : "gap-y-5", "sm:grid-cols-2")}>
        <Field id={id("full_name")} label={LABELS.full_name} required error={errors.full_name} errorId={id("full_name-error")}>
          <input
            {...control("full_name")}
            type="text"
            autoComplete="name"
            maxLength={MAX.full_name}
            value={values.full_name}
            onChange={onChange}
            required
            aria-required
          />
        </Field>

        <Field id={id("company")} label={LABELS.company} required error={errors.company} errorId={id("company-error")}>
          <input
            {...control("company")}
            type="text"
            autoComplete="organization"
            maxLength={MAX.company}
            value={values.company}
            onChange={onChange}
            required
            aria-required
          />
        </Field>

        <Field id={id("position")} label={LABELS.position} error={errors.position} errorId={id("position-error")}>
          <input
            {...control("position")}
            type="text"
            autoComplete="organization-title"
            maxLength={MAX.position}
            value={values.position}
            onChange={onChange}
          />
        </Field>

        <Field id={id("email")} label={LABELS.email} required error={errors.email} errorId={id("email-error")}>
          <input
            {...control("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            maxLength={MAX.email}
            value={values.email}
            onChange={onChange}
            required
            aria-required
          />
        </Field>

        <Field
          id={id("phone")}
          label={LABELS.phone}
          required
          error={errors.phone}
          errorId={id("phone-error")}
          hint="Con indicativo si es fuera de Colombia. Ej.: +57 300 123 4567"
          hintId={id("phone-hint")}
        >
          <input
            {...control("phone", true)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={MAX.phone}
            value={values.phone}
            onChange={onChange}
            required
            aria-required
          />
        </Field>

        <Field id={id("service")} label={LABELS.service} required error={errors.service} errorId={id("service-error")}>
          <div className="relative">
            <select
              {...control("service")}
              className={cn(control("service").className, "cursor-pointer appearance-none pr-11")}
              value={resolved.service}
              onChange={onChange}
              required
              aria-required
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <optgroup label="Servicios">
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Otras solicitudes">
                <option value={OTHER_EQUIPOS}>{OTHER_EQUIPOS}</option>
                <option value={OTHER}>{OTHER}</option>
              </optgroup>
            </select>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-fg-subtle"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </Field>

        <Field
          id={id("message")}
          label={LABELS.message}
          required
          error={errors.message}
          errorId={id("message-error")}
          hint="Incluye tipo de equipos o servicio, cantidades aproximadas, ciudad y plazos si los tienes."
          hintId={id("message-hint")}
          className="sm:col-span-2"
          aside={
            <span className="font-tech text-[0.65rem] tracking-wider text-fg-subtle" aria-hidden>
              {values.message.length.toLocaleString("es-CO")}/{MAX.message.toLocaleString("es-CO")}
            </span>
          }
        >
          <textarea
            {...control("message", true)}
            className={cn(control("message", true).className, "min-h-32 resize-y py-3 leading-relaxed")}
            rows={compact ? 4 : 6}
            maxLength={MAX.message}
            value={values.message}
            onChange={onChange}
            required
            aria-required
          />
        </Field>

        {/* Consent — Ley 1581 de 2012 */}
        <div className="sm:col-span-2">
          <div
            className={cn(
              "flex items-start gap-3 rounded-2xl border p-4 transition-colors",
              errors.consent ? "border-red-500/50 bg-red-500/5" : "border-border bg-surface-2/50",
            )}
          >
            <input
              id={id("consent")}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={onChange}
              required
              aria-required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? id("consent-error") : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--brand-indigo)] dark:accent-[var(--brand-cyan)]"
            />
            <label htmlFor={id("consent")} className="cursor-pointer text-sm leading-relaxed text-fg-muted">
              <span className="font-semibold text-fg">
                Autorizo el tratamiento de mis datos personales.
                <span aria-hidden className="ml-0.5 text-accent">
                  *
                </span>
                <span className="sr-only"> (obligatorio)</span>
              </span>{" "}
              {SITE.legalName} los usará para atender esta solicitud, enviarme propuestas y gestionar la relación comercial,
              según las finalidades de la{" "}
              <Link
                href="/legal/privacidad/"
                target="_blank"
                rel="noopener"
                className="font-semibold text-accent underline underline-offset-2 hover:no-underline"
              >
                Política de tratamiento de datos personales
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </Link>{" "}
              y la Ley 1581 de 2012. Puedo conocer, actualizar, rectificar o suprimir mis datos escribiendo a{" "}
              <span className="whitespace-nowrap font-semibold text-fg">{SITE.email}</span>.
            </label>
          </div>
          {errors.consent ? <ErrorText id={id("consent-error")}>{errors.consent}</ErrorText> : null}

          {/* Optional marketing authorisation: separate, never pre-checked. */}
          <div className="mt-3 flex items-start gap-3 px-4">
            <input
              id={id("marketing_opt_in")}
              name="marketing_opt_in"
              type="checkbox"
              checked={values.marketing_opt_in}
              onChange={onChange}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--brand-indigo)] dark:accent-[var(--brand-cyan)]"
            />
            <label htmlFor={id("marketing_opt_in")} className="cursor-pointer text-sm leading-relaxed text-fg-muted">
              Acepto recibir información comercial de {SITE.name}.{" "}
              <span className="text-fg-subtle">(Opcional; puedo retirar esta autorización cuando quiera).</span>
            </label>
          </div>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-0 h-px w-px overflow-hidden opacity-0">
        <label htmlFor={id("website")}>Sitio web (deja este campo vacío)</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={onChange}
        />
      </div>

      {failure ? (
        <div role="alert" className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/5 p-5">
          <p className="font-gothic text-sm font-semibold text-red-800 dark:text-red-200">{failure}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={buildMailto(resolved).href} className={buttonClass("secondary", "md")}>
              <MailIcon className="h-4 w-4" />
              Enviar por correo
            </a>
            <a href={buildWhatsapp(resolved)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "md")}>
              <WhatsAppIcon className="h-4 w-4 text-[#1faa53]" />
              Escribir por WhatsApp
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submitting} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
          {submitting ? (
            <>
              <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Enviando solicitud…
            </>
          ) : (
            <>
              Enviar solicitud
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
        <p className="flex items-center gap-2 font-gothic text-sm text-fg-muted">
          <ClockIcon gradient className="h-5 w-5 shrink-0" />
          Respuesta estimada: <span className="font-semibold text-fg">{SITE.responseTime}</span>
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {submitting ? "Enviando tu solicitud…" : ""}
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */
const inputBase =
  "block h-12 w-full rounded-xl border bg-surface-solid/85 px-4 font-sans text-[0.95rem] text-fg shadow-soft transition-colors duration-200 placeholder:text-fg-subtle hover:border-border-strong focus:border-accent";
const inputInvalid = "border-red-500/80 dark:border-red-400/80";

function Field({
  id,
  label,
  required,
  error,
  errorId,
  hint,
  hintId,
  aside,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  errorId: string;
  hint?: string;
  hintId?: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-end justify-between gap-3">
        <label htmlFor={id} className="font-gothic text-sm font-semibold text-fg">
          {label}
          {required ? (
            <>
              <span aria-hidden className="ml-0.5 text-accent">
                *
              </span>
              <span className="sr-only"> (obligatorio)</span>
            </>
          ) : (
            <span className="ml-1.5 font-normal text-fg-subtle">(opcional)</span>
          )}
        </label>
        {aside}
      </div>
      {children}
      {hint && hintId ? (
        <p id={hintId} className="mt-1.5 text-xs leading-relaxed text-fg-subtle">
          {hint}
        </p>
      ) : null}
      {error ? <ErrorText id={errorId}>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[0.8rem] leading-snug font-medium text-red-700 dark:text-red-300">
      <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.2}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5v5.5M12 16.5v.01" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

function SuccessPanel({
  result,
  headingRef,
  onReset,
  compact,
  headingLevel: Heading,
}: {
  result: Result;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onReset: () => void;
  compact: boolean;
  headingLevel: "h3" | "h4";
}) {
  const isMail = result.mode === "mailto";
  const steps = isMail
    ? [
        "Revisa la ventana de tu cliente de correo y pulsa «Enviar».",
        `Recibimos tu mensaje en ${SITE.email} y lo asignamos al área responsable.`,
        `Te respondemos en un plazo estimado de ${SITE.responseTime}.`,
      ]
    : [
        "Revisamos tu necesidad y la asignamos al área responsable.",
        "Te contactamos por correo o teléfono para precisar alcance, cantidades y tiempos.",
        "Te enviamos una propuesta o cotización acorde con lo conversado.",
      ];

  return (
    <div className={cn("relative text-center sm:text-left", compact ? "py-2" : "py-4")}>
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-cta text-white shadow-lift">
          <span aria-hidden className="absolute inset-0 animate-pulse-dot rounded-2xl" />
          {isMail ? <MailIcon className="h-8 w-8" /> : <CheckIcon className="h-8 w-8" />}
        </span>
        <div className="min-w-0">
          <p className="kicker">{isMail ? "Último paso" : "Solicitud recibida"}</p>
          <Heading
            ref={headingRef}
            tabIndex={-1}
            className="mt-2 font-display text-2xl font-bold tracking-tight text-fg outline-none sm:text-3xl"
          >
            {isMail ? "Abrimos tu correo para completar el envío" : "¡Gracias! Ya tenemos tu solicitud"}
          </Heading>
          <p className="mt-3 font-gothic leading-relaxed text-fg-muted">
            {isMail ? (
              <>
                Preparamos un mensaje con tus datos dirigido a{" "}
                <span className="whitespace-nowrap font-semibold text-fg">{SITE.email}</span>. Si tu cliente de correo no se abrió, usa
                los botones de abajo o copia el mensaje y pégalo en tu correo web.
              </>
            ) : (
              (result.message ??
              `Nuestro equipo la revisará y te responderá en un plazo estimado de ${SITE.responseTime}.`)
            )}
          </p>
          {!isMail && result.id ? (
            <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-surface-2/70 px-4 py-2 text-sm text-fg-muted">
              Número de referencia:
              <span className="font-tech font-semibold tracking-wider text-accent">{result.id}</span>
            </p>
          ) : null}
          {isMail && result.truncated ? (
            <p className="mt-4 rounded-2xl border border-amber-500/40 bg-amber-500/5 px-4 py-3 text-left text-sm leading-relaxed text-amber-900 dark:text-amber-100">
              Tu descripción es extensa y la acortamos para que tu programa de correo pueda abrirla. Copia el mensaje completo y
              pégalo en el correo antes de enviarlo.
            </p>
          ) : null}
        </div>
      </div>

      <ol className="mt-8 grid gap-3 text-left">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-4 rounded-2xl border border-border bg-surface/70 p-4">
            <span className="font-tech text-sm font-bold text-gradient">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-sm leading-relaxed text-fg-muted">{s}</span>
          </li>
        ))}
      </ol>

      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-fg-subtle sm:justify-start">
        <ShieldCheckIcon gradient className="h-4 w-4 shrink-0" />
        Horario de atención: {SITE.businessHours.toLowerCase()}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3 sm:justify-start">
        {isMail ? (
          <a href={result.href} className={buttonClass("primary", "md")}>
            <MailIcon className="h-4 w-4" />
            Abrir el correo de nuevo
          </a>
        ) : null}
        {isMail ? <CopyButton text={result.text} emphasize={result.truncated} /> : null}
        <a
          href={isMail ? result.whatsapp : whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass(isMail ? "secondary" : "primary", "md")}
        >
          <WhatsAppIcon className={cn("h-4 w-4", isMail && "text-[#1faa53]")} />
          {isMail ? "Enviar por WhatsApp" : "¿Es urgente? Escríbenos por WhatsApp"}
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        <button type="button" onClick={onReset} className={buttonClass("secondary", "md")}>
          {isMail ? "Volver al formulario" : "Enviar otra solicitud"}
        </button>
      </div>
    </div>
  );
}

/** Copies the full plain-text request (for webmail users or when the mailto: body was shortened). */
function CopyButton({ text, emphasize }: { text: string; emphasize: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  return (
    <>
      <button type="button" onClick={copy} className={buttonClass(emphasize ? "primary" : "secondary", "md")}>
        {state === "copied" ? (
          <CheckIcon className="h-4 w-4" />
        ) : (
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V6a2 2 0 0 1 2-2h9" />
          </svg>
        )}
        {state === "copied" ? "Mensaje copiado" : "Copiar mensaje completo"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied"
          ? "Mensaje copiado al portapapeles."
          : state === "failed"
            ? `No pudimos copiar el mensaje. Escríbenos directamente a ${SITE.email}.`
            : ""}
      </span>
      {state === "failed" ? (
        <p className="w-full text-sm text-red-700 dark:text-red-300">
          Tu navegador no permitió copiar el mensaje. Escríbenos directamente a{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold underline underline-offset-2">
            {SITE.email}
          </a>
          .
        </p>
      ) : null}
    </>
  );
}
