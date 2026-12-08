import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALES, type Locale } from "./types";

export async function getLocaleFromCookies(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return LOCALES.find((locale) => locale === value) ?? DEFAULT_LOCALE;
}
