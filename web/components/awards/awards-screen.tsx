import Image from "next/image";
import { KudosPromoSection } from "@/components/kudos/kudos-promo-section";
import { SiteShell } from "@/components/layout/site-shell";
import { RootFurtherLogo } from "@/components/ui/root-further-logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { getLocaleFromCookies } from "@/lib/i18n/get-locale-from-cookies";
import { getAwards, getKudosPromo } from "@/lib/services/saa-content-service";
import { AwardCategoryNav } from "./award-category-nav";
import { AwardDetailCard } from "./award-detail-card";

function AwardsHeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[627px]">
      <div className="absolute inset-x-0 top-20 h-[547px]">
        <Image src="/assets/saa/keyvisual-awards.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_47%,rgb(0_16_26/0.7)_87%)]" />
    </div>
  );
}

export async function AwardsScreen() {
  const locale = await getLocaleFromCookies();
  const [awards, promo] = await Promise.all([getAwards(locale), getKudosPromo(locale)]);
  const navItems = awards.map((award) => ({ slug: award.slug, label: award.navLabel }));
  return (
    <SiteShell>
      {(dict) => (
        <>
          <AwardsHeroBackground />
          <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-20 px-4 pt-[120px] pb-24 md:px-12 md:pt-[184px] lg:gap-[120px] lg:pb-[124px] xl:px-36">
            <RootFurtherLogo className="w-[220px] md:w-[338px]" />
            <SectionHeading
              id="awards-page-title"
              caption={dict.awardsPageCaption}
              title={dict.awardsPageTitle}
              align="center"
            />
            <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-16">
              <AwardCategoryNav label={dict.awardCategoriesLabel} items={navItems} />
              <div className="flex flex-col gap-20 lg:w-[853px] lg:shrink">
                {awards.map((award, index) => (
                  <AwardDetailCard key={award.slug} award={award} dict={dict} imageFirst={index % 2 === 0} />
                ))}
              </div>
            </div>
            <KudosPromoSection dict={dict} promo={promo} className="w-full" />
          </div>
        </>
      )}
    </SiteShell>
  );
}
