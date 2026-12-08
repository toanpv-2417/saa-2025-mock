import Image from "next/image";
import { ArrowLinkButton } from "@/components/ui/arrow-link-button";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import { ROUTES } from "@/lib/site-routes";
import type { KudosPromo } from "@/types/saa";

interface KudosPromoSectionProps {
  dict: SiteDictionary;
  promo: KudosPromo;
  className?: string;
}

export function KudosPromoSection({ dict, promo, className = "" }: KudosPromoSectionProps) {
  return (
    <section
      aria-labelledby="kudos-promo-title"
      className={`relative overflow-hidden rounded-2xl bg-kudos-surface ${className}`}
    >
      <Image src="/assets/saa/kudos-bg.jpg" alt="" fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
      <div className="relative flex flex-col gap-10 px-6 py-10 md:px-16 lg:min-h-[500px] lg:flex-row lg:items-center lg:justify-between lg:py-[46px] lg:pr-[76px]">
        <div className="flex max-w-[470px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-lg leading-7 font-bold text-white sm:text-2xl sm:leading-8">{dict.kudosLabel}</p>
            <h2
              id="kudos-promo-title"
              className="text-[40px] leading-[48px] font-bold tracking-[-0.25px] text-gold lg:text-[57px] lg:leading-16"
            >
              Sun* Kudos
            </h2>
            <p className="text-base leading-6 font-bold tracking-[0.5px] text-white text-justify">
              <span className="block">{promo.headline}</span>
              {promo.description}
            </p>
          </div>
          <ArrowLinkButton href={ROUTES.kudos} variant="solid-small" className="self-start">
            {dict.detail}
          </ArrowLinkButton>
        </div>
        <Image
          src="/assets/saa/kudos-logo.svg"
          alt="Sun* Kudos"
          width={364}
          height={74}
          className="h-auto w-56 self-center sm:w-[364px]"
        />
      </div>
    </section>
  );
}
