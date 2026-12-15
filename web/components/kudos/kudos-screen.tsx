import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { kudosDictionaries } from "@/lib/i18n/kudos-dictionaries";
import { getKudosBoard } from "@/lib/services/kudos-service";
import { KudosAllSection } from "./kudos-all-section";
import { KudosBoardProvider } from "./kudos-board-provider";
import { KudosHeroBackground, KudosHeroSection } from "./kudos-hero-section";
import { KudosHighlightSection } from "./kudos-highlight-section";
import { KudosSpotlightBoard } from "./kudos-spotlight-board";

const CONTAINER_CLASS = "mx-auto w-full max-w-[1440px] px-4 md:px-12 xl:px-36";

export async function KudosScreen() {
  const [locale, board] = await Promise.all([getLocaleFromCookies(), getKudosBoard()]);
  const dict = kudosDictionaries[locale];
  return (
    <SiteShell>
      {() => (
        <KudosBoardProvider locale={locale} currentUserId={board.currentUserId} kudos={board.kudos} hashtags={board.hashtags}>
          <KudosHeroBackground />
          <div className="relative flex flex-col gap-20 pt-[120px] pb-24 md:pt-[184px] lg:gap-[120px] lg:pb-[120px]">
            <div className="flex flex-col gap-16">
              <div className={CONTAINER_CLASS}>
                <KudosHeroSection />
              </div>
              <KudosHighlightSection hashtags={board.hashtags} departments={board.departments} />
            </div>
            <section aria-labelledby="kudos-spotlight-title" className={`${CONTAINER_CLASS} flex flex-col gap-10 xl:px-[142px]`}>
              <SectionHeading id="kudos-spotlight-title" caption={dict.sectionCaption} title={dict.spotlightTitle} align="left" />
              <KudosSpotlightBoard spotlight={board.spotlight} />
            </section>
            <div className={CONTAINER_CLASS}>
              <KudosAllSection stats={board.stats} giftRecipients={board.giftRecipients} />
            </div>
          </div>
        </KudosBoardProvider>
      )}
    </SiteShell>
  );
}
