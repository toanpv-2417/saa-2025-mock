"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useKudosBoard } from "./kudos-board-provider";
import { KudosFilterDropdown } from "./kudos-filter-dropdown";
import { KudosHighlightCarousel } from "./kudos-highlight-carousel";

interface KudosHighlightSectionProps {
  hashtags: string[];
  departments: string[];
}

const formatHashtag = (tag: string) => `#${tag}`;

export function KudosHighlightSection({ hashtags, departments }: KudosHighlightSectionProps) {
  const { dict, filter, setHashtag, setDepartment, highlightKudos } = useKudosBoard();
  return (
    <section aria-labelledby="kudos-highlight-title" className="flex flex-col gap-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-12 xl:px-36">
        <SectionHeading
          id="kudos-highlight-title"
          caption={dict.sectionCaption}
          title={dict.highlightTitle}
          align="left"
          actions={
            <>
              <KudosFilterDropdown
                label={dict.hashtagFilter}
                options={hashtags}
                value={filter.hashtag}
                formatOption={formatHashtag}
                onChange={setHashtag}
              />
              <KudosFilterDropdown
                label={dict.departmentFilter}
                options={departments}
                value={filter.department}
                onChange={setDepartment}
              />
            </>
          }
        />
      </div>
      {highlightKudos.length > 0 ? (
        <KudosHighlightCarousel key={`${filter.hashtag}|${filter.department}`} kudos={highlightKudos} />
      ) : (
        <p className="px-4 text-center text-base leading-6 font-bold text-white">{dict.emptyKudos}</p>
      )}
    </section>
  );
}
