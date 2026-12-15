"use client";

import Image from "next/image";
import { PenIcon } from "@/components/ui/icons";
import { useKudosBoard } from "./kudos-board-provider";
import { SearchIcon } from "./kudos-icons";

const PILL_CLASS =
  "flex h-14 min-w-0 items-center gap-4 rounded-[68px] border border-lang-border bg-gold-tint px-4 text-left text-sm leading-6 font-bold tracking-[0.15px] text-white transition-colors duration-200 hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-[72px] sm:text-base";

export function KudosHeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[512px] overflow-hidden">
      <Image
        src="/assets/kudos/kudos-keyvisual.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-page" />
    </div>
  );
}

export function KudosHeroSection() {
  const { dict, openComposer } = useKudosBoard();
  return (
    <section aria-labelledby="kudos-hero-title" className="flex flex-col gap-10 md:gap-16">
      <div className="flex flex-col gap-2.5">
        <h1
          id="kudos-hero-title"
          className="text-2xl leading-8 font-bold text-gold sm:text-[28px] sm:leading-9 md:text-4xl md:leading-[44px]"
        >
          {dict.heroTitle}
        </h1>
        <Image
          src="/assets/kudos/kudos-logo.svg"
          alt="Sun* Kudos"
          width={593}
          height={106}
          priority
          className="h-auto w-[280px] sm:w-[420px] md:w-[593px]"
        />
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
        <button type="button" aria-haspopup="dialog" onClick={openComposer} className={`${PILL_CLASS} lg:w-[738px]`}>
          <PenIcon className="size-6 shrink-0" />
          <span className="truncate">{dict.composePlaceholder}</span>
        </button>
        <button type="button" className={`${PILL_CLASS} lg:flex-1`}>
          <SearchIcon className="size-6 shrink-0" />
          <span className="truncate">{dict.searchProfilePlaceholder}</span>
        </button>
      </div>
    </section>
  );
}
