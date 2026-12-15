/**
 * Browser storage keys used by the site. Kept in a plain module (not "use client")
 * so server components such as the cookie policy can read the actual strings.
 * Keep in sync with THEME_KEY in components/layout/theme.tsx.
 */
export const COOKIE_ACK_KEY = "ajs-cookies-ack";
export const THEME_STORAGE_KEY = "ajs-theme";
/** Timestamp of the last successful contact-form submission (anti-duplicate / anti-abuse cooldown). */
export const CONTACT_COOLDOWN_KEY = "ajs-contact-last-sent";
