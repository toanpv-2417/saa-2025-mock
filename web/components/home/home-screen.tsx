import { KudosPromoSection } from "@/components/kudos/kudos-promo-section";
import { SiteShell } from "@/components/layout/site-shell";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import {
  getAwards,
  getEventInfo,
  getKudosPromo,
  getRootFurtherContent,
} from "@/lib/services/saa-content-service";
import { AwardGridSection } from "./award-grid-section";
import { HomeHeroBackground, HomeHeroSection } from "./home-hero-section";
import { RootFurtherSection } from "./root-further-section";

export async function HomeScreen() {
  const locale = await getLocaleFromCookies();
  const [event, content, awards, promo] = await Promise.all([
    getEventInfo(),
    getRootFurtherContent(locale),
    getAwards(locale),
    getKudosPromo(locale),
  ]);
  return (
    <SiteShell>
      {(dict) => (
        <>
          <HomeHeroBackground />
          <div className="relative mx-auto flex w-full max-w-[1512px] flex-col px-4 pt-[120px] pb-24 md:px-12 md:pt-[184px] lg:pb-[124px] xl:px-36">
            <HomeHeroSection dict={dict} event={event} />
            <div className="mt-20 md:mt-[101px]">
              <RootFurtherSection content={content} />
            </div>
            <div className="mt-20 md:mt-[102px]">
              <AwardGridSection dict={dict} awards={awards} />
            </div>
            <div className="mt-20 lg:mt-[120px]">
              <KudosPromoSection dict={dict} promo={promo} className="mx-auto w-full max-w-[1120px]" />
            </div>
          </div>
        </>
      )}
    </SiteShell>
  );
}
