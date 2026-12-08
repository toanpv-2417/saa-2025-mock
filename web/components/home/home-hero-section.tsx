import Image from "next/image";
import { ArrowLinkButton } from "@/components/ui/arrow-link-button";
import { RootFurtherLogo } from "@/components/ui/root-further-logo";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import { ROUTES } from "@/lib/site-routes";
import type { EventInfo } from "@/types/saa";
import { HomeHeroCountdown } from "./home-hero-countdown";

export function HomeHeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 aspect-[1512/1480] min-h-[1100px] md:min-h-[1200px]">
      <div className="absolute inset-x-0 top-0 h-[94%]">
        <Image
          src="/assets/saa/keyvisual-home.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_top]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(193deg,transparent_50%,var(--color-page)_76.5%)]" />
    </div>
  );
}

export function HomeHeroSection({ dict, event }: { dict: SiteDictionary; event: EventInfo }) {
  return (
    <section className="flex flex-col gap-10">
      <RootFurtherLogo className="w-[280px] md:w-[451px]" />
      <div className="flex flex-col gap-4">
        <HomeHeroCountdown targetIso={event.startAt} comingSoonLabel={dict.comingSoon} labels={dict.countdownUnits} />
        <div className="flex flex-col gap-2">
          <dl className="flex flex-wrap items-baseline gap-x-[60px] gap-y-2">
            <div className="flex items-baseline gap-1">
              <dt className="text-base leading-6 font-bold tracking-[0.15px] text-white">{dict.timeLabel}</dt>
              <dd className="text-lg leading-7 font-bold text-gold sm:text-2xl sm:leading-8">{event.displayDate}</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="text-base leading-6 font-bold tracking-[0.15px] text-white">{dict.venueLabel}</dt>
              <dd className="text-lg leading-7 font-bold text-gold sm:text-2xl sm:leading-8">{event.venue}</dd>
            </div>
          </dl>
          <p className="text-base leading-6 font-bold tracking-[0.5px] text-white">{dict.livestream}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 sm:gap-10">
        <ArrowLinkButton href={ROUTES.awards} variant="primary">
          {dict.aboutAwards}
        </ArrowLinkButton>
        <ArrowLinkButton href={ROUTES.kudos} variant="outline">
          {dict.aboutKudos}
        </ArrowLinkButton>
      </div>
    </section>
  );
}
