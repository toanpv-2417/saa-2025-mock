import type { ReactNode } from "react";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { siteDictionaries, type SiteDictionary } from "@/lib/i18n/site-dictionaries";
import { getNotifications } from "@/lib/services/saa-content-service";
import { QuickActionWidget } from "./quick-action-widget";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

interface SiteShellProps {
  children: (dict: SiteDictionary) => ReactNode;
}

export async function SiteShell({ children }: SiteShellProps) {
  const [locale, notifications] = await Promise.all([getLocaleFromCookies(), getNotifications()]);
  const dict = siteDictionaries[locale];
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-page">
      <SiteHeader locale={locale} dict={dict} notifications={notifications} />
      <main className="relative flex flex-1 flex-col">{children(dict)}</main>
      <SiteFooter dict={dict} />
      <QuickActionWidget label={dict.quickActions} writeKudosLabel={dict.writeKudos} rulesLabel={dict.saaRules} />
    </div>
  );
}
