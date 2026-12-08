import { AwardThumbnail } from "@/components/ui/award-thumbnail";
import { DiamondIcon, LicenseIcon, TargetIcon } from "@/components/ui/icons";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import type { Award, AwardPrize } from "@/types/saa";

const LABEL_CLASS = "text-lg leading-7 font-bold text-gold sm:text-2xl sm:leading-8";
const VALUE_CLASS = "text-[28px] leading-9 font-bold text-white sm:text-4xl sm:leading-[44px]";
const SMALL_CLASS = "text-sm leading-5 font-bold tracking-[0.1px] text-white";

function PrizeBlock({ prize, label }: { prize: AwardPrize; label: string }) {
  return (
    <div className="flex flex-col gap-4">
      <p className={`flex items-center gap-4 ${LABEL_CLASS}`}>
        <LicenseIcon className="size-6 shrink-0 text-white" />
        {label}
      </p>
      <p className={VALUE_CLASS}>{prize.value}</p>
      {prize.note && <p className={SMALL_CLASS}>{prize.note}</p>}
    </div>
  );
}

interface AwardDetailCardProps {
  award: Award;
  dict: SiteDictionary;
  imageFirst: boolean;
}

export function AwardDetailCard({ award, dict, imageFirst }: AwardDetailCardProps) {
  return (
    <article id={award.slug} aria-labelledby={`${award.slug}-title`} className="flex scroll-mt-40 flex-col gap-20 lg:scroll-mt-24">
      <div className={`flex flex-col gap-8 md:flex-row md:items-start md:gap-10 ${imageFirst ? "" : "md:flex-row-reverse"}`}>
        <AwardThumbnail award={award} className="max-w-[336px] shrink-0 self-center md:w-[260px] md:self-start lg:w-[336px]" />
        <div className="flex flex-1 flex-col gap-8 md:max-w-[480px]">
          <div className="flex flex-col gap-6">
            <h3 id={`${award.slug}-title`} className={`flex items-center gap-4 ${LABEL_CLASS}`}>
              <TargetIcon className="size-6 shrink-0 text-white" />
              {award.name}
            </h3>
            <p className="text-base leading-6 font-bold tracking-[0.5px] whitespace-pre-line text-white text-justify">
              {award.description}
            </p>
          </div>
          <hr className="border-divider" />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className={`flex items-center gap-4 ${LABEL_CLASS}`}>
              <DiamondIcon className="size-6 shrink-0 text-white" />
              {dict.quantityLabel}
            </p>
            <p className="flex items-center gap-2">
              <span data-testid="award-quantity" className={VALUE_CLASS}>
                {award.quantity}
              </span>
              <span className={`max-w-[60px] ${SMALL_CLASS}`}>{award.unit}</span>
            </p>
          </div>
          <hr className="border-divider" />
          {award.prizes.map((prize, index) => (
            <div key={prize.value} className="flex flex-col gap-8">
              {index > 0 && (
                <p className="flex items-center gap-2 text-sm leading-5 font-bold tracking-[0.1px] text-divider">
                  {dict.or}
                  <span aria-hidden className="h-px flex-1 bg-divider" />
                </p>
              )}
              <PrizeBlock prize={prize} label={dict.prizeLabel} />
            </div>
          ))}
        </div>
      </div>
      <hr className="border-divider" />
    </article>
  );
}
