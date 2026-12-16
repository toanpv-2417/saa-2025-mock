import type { ReactNode } from "react";
import { requireUser } from "@/lib/auth/require-user";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { siteDictionaries, type SiteDictionary } from "@/lib/i18n/site-dictionaries";
import { getNotifications } from "@/lib/services/saa-content-service";
import { HtmlLangSync } from "./html-lang-sync";
import { QuickActionWidget } from "./quick-action-widget";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

interface SiteShellProps {
  children: (dict: SiteDictionary) => ReactNode;
}

export async function SiteShell({ children }: SiteShellProps) {
  const user = await requireUser();
  const locale = await getLocaleFromCookies();
  const notifications = await getNotifications(locale);
  const dict = siteDictionaries[locale];
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-page">
      <HtmlLangSync locale={locale} />
      <SiteHeader locale={locale} dict={dict} notifications={notifications} user={user} />
      <main className="relative flex flex-1 flex-col">{children(dict)}</main>
      <SiteFooter dict={dict} />
      <QuickActionWidget label={dict.quickActions} writeKudosLabel={dict.writeKudos} rulesLabel={dict.saaRules} />
    </div>
  );
}
