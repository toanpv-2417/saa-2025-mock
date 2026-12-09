import Image from "next/image";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { siteDictionaries } from "@/lib/i18n/site-dictionaries";
import { getEventInfo, getPrelaunchSchedule } from "@/lib/services/saa-content-service";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { PrelaunchCountdown } from "./prelaunch-countdown";

export async function PrelaunchScreen() {
  const [locale, event, schedule] = await Promise.all([
    getLocaleFromCookies(),
    getEventInfo(),
    getPrelaunchSchedule(),
  ]);
  const dict = siteDictionaries[locale];
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-page px-4 py-24 md:pt-0 md:pb-[185px]">
      <HtmlLangSync locale={locale} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/assets/saa/keyvisual-countdown-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(190deg,transparent_29%,var(--color-page)_80%)]" />
      </div>
      <div className="relative flex flex-col items-center gap-6">
        <h1 className="text-center text-2xl leading-8 font-bold text-white sm:text-4xl sm:leading-[48px]">
          {dict.prelaunchTitle}
        </h1>
        <PrelaunchCountdown
          targetIso={schedule.endAt ?? event.startAt}
          unlocksNavigation={schedule.endAt !== null}
          labels={dict.countdownUnits}
        />
      </div>
    </main>
  );
}
