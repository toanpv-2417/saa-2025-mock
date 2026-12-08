import { SectionHeading } from "@/components/ui/section-heading";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import type { Award } from "@/types/saa";
import { AwardGridCard } from "./award-grid-card";

export function AwardGridSection({ dict, awards }: { dict: SiteDictionary; awards: Award[] }) {
  return (
    <section aria-labelledby="home-awards-title" className="flex flex-col gap-12 lg:gap-20">
      <SectionHeading id="home-awards-title" caption={dict.awardsCaption} title={dict.awardsTitle} align="left" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20 design:gap-x-[108px]">
        {awards.map((award) => (
          <AwardGridCard key={award.slug} award={award} detailLabel={dict.detail} />
        ))}
      </div>
    </section>
  );
}
