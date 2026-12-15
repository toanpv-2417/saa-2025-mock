export const LOCALES = ["vn", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "vn";
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const HTML_LANG: Record<Locale, string> = { vn: "vi", en: "en" };

export interface Dictionary {
  code: string;
  logoAlt: string;
  languageLabel: string;
  subtitle: string;
  tagline: string;
  loginButton: string;
  loginError: string;
  sessionExpired: string;
  footer: string;
}
