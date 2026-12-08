export const LOCALES = ["vn", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "vn";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export interface Dictionary {
  code: string;
  logoAlt: string;
  languageLabel: string;
  subtitle: string;
  tagline: string;
  loginButton: string;
  loginError: string;
  footer: string;
}
