import Image from "next/image";
import type { Sunner } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";

const BADGE_IMAGES: Record<Sunner["heroTitle"], string> = {
  new: "/assets/kudos/badges/new-hero.png",
  rising: "/assets/kudos/badges/rising-hero.png",
  super: "/assets/kudos/badges/super-hero.png",
  legend: "/assets/kudos/badges/legend-hero.png",
};

interface KudosSunnerInfoProps {
  sunner: Sunner;
  anonymous?: boolean;
}

export function KudosSunnerInfo({ sunner, anonymous = false }: KudosSunnerInfoProps) {
  const { dict } = useKudosBoard();
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-[13px]">
      <Image
        src={sunner.avatar}
        alt={sunner.name}
        width={64}
        height={64}
        className="size-12 rounded-full border-[1.5px] border-white bg-[#eeeeee] object-cover sm:size-16"
      />
      <div className="flex w-full flex-col items-center gap-0.5">
        <p className="w-full truncate text-center text-sm leading-6 font-bold tracking-[0.15px] text-page sm:text-base">
          {sunner.name}
        </p>
        {!anonymous && (
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className="text-xs leading-5 font-bold tracking-[0.1px] text-kudos-muted sm:text-sm">
            {sunner.department}
          </span>
          <span aria-hidden className="hidden size-1 rounded-full bg-kudos-muted sm:block" />
          <Image
            src={BADGE_IMAGES[sunner.heroTitle]}
            alt={dict.heroTitles[sunner.heroTitle]}
            width={109}
            height={19}
            className="h-[19px] w-[109px]"
          />
        </div>
        )}
      </div>
    </div>
  );
}
