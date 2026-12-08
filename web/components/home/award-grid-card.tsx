import Link from "next/link";
import { ArrowLinkButton } from "@/components/ui/arrow-link-button";
import { AwardThumbnail } from "@/components/ui/award-thumbnail";
import { awardDetailHref } from "@/lib/site-routes";
import type { Award } from "@/types/saa";

export function AwardGridCard({ award, detailLabel }: { award: Award; detailLabel: string }) {
  const href = awardDetailHref(award.slug);
  return (
    <article className="group flex flex-col gap-6">
      <Link href={href} tabIndex={-1} aria-hidden className="block transition-transform duration-200 group-hover:-translate-y-1">
        <AwardThumbnail award={award} className="group-hover:shadow-gold-strong" />
      </Link>
      <div className="flex flex-col gap-1">
        <h3 className="text-lg leading-7 text-gold sm:text-2xl sm:leading-8">
          <Link href={href} className="rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            {award.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-5 tracking-[0.5px] text-white sm:text-base sm:leading-6">
          {award.shortDescription}
        </p>
        <ArrowLinkButton href={href} variant="text" ariaLabel={`${detailLabel} ${award.name}`} className="self-start">
          {detailLabel}
        </ArrowLinkButton>
      </div>
    </article>
  );
}
