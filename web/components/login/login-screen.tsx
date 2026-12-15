import type { LoginErrorCode } from "@/lib/auth/auth-routes";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { LoginBackground } from "./login-background";
import { LoginFooter } from "./login-footer";
import { LoginHeader } from "./login-header";
import { LoginHero } from "./login-hero";

export async function LoginScreen({ errorCode }: { errorCode: LoginErrorCode | null }) {
  const locale = await getLocaleFromCookies();
  const dict = dictionaries[locale];
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-page">
      <HtmlLangSync locale={locale} />
      <LoginBackground />
      <LoginHeader locale={locale} dict={dict} />
      <LoginHero dict={dict} errorCode={errorCode} />
      <LoginFooter text={dict.footer} />
    </div>
  );
}
