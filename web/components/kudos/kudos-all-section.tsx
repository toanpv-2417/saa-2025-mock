"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { kudoAnchorId } from "@/lib/kudos/kudos-board-selectors";
import type { GiftRecipient, KudosStats } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import { KudosPostCard } from "./kudos-post-card";
import { KudosSidebar } from "./kudos-sidebar";

const PAGE_SIZE = 4;

interface KudosAllSectionProps {
  stats: KudosStats;
  giftRecipients: GiftRecipient[];
}

export function KudosAllSection({ stats, giftRecipients }: KudosAllSectionProps) {
  const { dict, filteredKudos } = useKudosBoard();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = visibleCount < filteredKudos.length;

  useEffect(() => {
    const revealHashTarget = () => {
      const index = filteredKudos.findIndex((kudo) => `#${kudoAnchorId(kudo.id)}` === window.location.hash);
      if (index < 0) return;
      setVisibleCount((count) => Math.max(count, index + 1));
      requestAnimationFrame(() => document.getElementById(kudoAnchorId(filteredKudos[index].id))?.scrollIntoView());
    };
    revealHashTarget();
    window.addEventListener("hashchange", revealHashTarget);
    return () => window.removeEventListener("hashchange", revealHashTarget);
  }, [filteredKudos]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!hasMore || !sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setVisibleCount((count) => count + PAGE_SIZE);
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  return (
    <section aria-labelledby="kudos-all-title" className="flex flex-col gap-10">
      <SectionHeading id="kudos-all-title" caption={dict.sectionCaption} title={dict.allKudosTitle} align="left" />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,680px)_minmax(0,422px)] lg:justify-between lg:gap-8">
        <div className="flex flex-col gap-6">
          {filteredKudos.length === 0 ? (
            <p className="py-10 text-center text-base leading-6 font-bold text-white">{dict.emptyKudos}</p>
          ) : (
            <ul aria-label={dict.allKudosTitle} className="flex flex-col gap-6">
              {filteredKudos.slice(0, visibleCount).map((kudo) => (
                <li key={kudo.id}>
                  <KudosPostCard kudo={kudo} />
                </li>
              ))}
            </ul>
          )}
          {hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}
        </div>
        <KudosSidebar stats={stats} giftRecipients={giftRecipients} />
      </div>
    </section>
  );
}
