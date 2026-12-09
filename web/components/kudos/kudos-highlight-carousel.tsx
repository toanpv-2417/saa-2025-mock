"use client";

import { useState } from "react";
import type { KudoView } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import { KudosHighlightCard } from "./kudos-highlight-card";
import { ChevronLeftIcon, ChevronRightIcon } from "./kudos-icons";

const ARROW_CLASS =
  "flex items-center justify-center rounded text-white transition-[opacity,background-color] duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent";

export function KudosHighlightCarousel({ kudos }: { kudos: KudoView[] }) {
  const { dict } = useKudosBoard();
  const [index, setIndex] = useState(0);
  const total = kudos.length;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const previous = () => setIndex((value) => Math.max(0, value - 1));
  const next = () => setIndex((value) => Math.min(total - 1, value + 1));

  return (
    <div className="flex flex-col gap-6 [--kudo-card-w:calc(100vw-48px)] sm:[--kudo-card-w:528px] md:gap-10">
      <div className="relative overflow-hidden">
        <ul
          aria-label={dict.highlightTitle}
          className="flex gap-6 transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(calc(50% - var(--kudo-card-w) / 2 - ${index} * (var(--kudo-card-w) + 24px)))` }}
        >
          {kudos.map((kudo, position) => (
            <li
              key={kudo.id}
              aria-roledescription="slide"
              aria-label={dict.slideStatus(position + 1, total)}
              aria-hidden={position !== index}
              className={`w-(--kudo-card-w) shrink-0 transition-opacity duration-300 ${position === index ? "" : "opacity-60"}`}
            >
              <KudosHighlightCard kudo={kudo} active={position === index} />
            </li>
          ))}
        </ul>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[max(0px,calc(50%-var(--kudo-card-w)/2-24px))] bg-gradient-to-r from-page from-40% to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[max(0px,calc(50%-var(--kudo-card-w)/2-24px))] bg-gradient-to-l from-page from-40% to-transparent md:block" />
        <button
          type="button"
          onClick={previous}
          disabled={isFirst}
          aria-label={dict.previousSlide}
          className={`${ARROW_CLASS} absolute top-1/2 left-4 hidden size-[60px] -translate-y-1/2 lg:flex xl:left-20`}
        >
          <ChevronLeftIcon className="size-[60px]" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={isLast}
          aria-label={dict.nextSlide}
          className={`${ARROW_CLASS} absolute top-1/2 right-4 hidden size-[60px] -translate-y-1/2 lg:flex xl:right-20`}
        >
          <ChevronRightIcon className="size-[60px]" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-8">
        <button type="button" onClick={previous} disabled={isFirst} aria-label={dict.previousSlide} className={`${ARROW_CLASS} size-12`}>
          <ChevronLeftIcon className="size-7" />
        </button>
        <p aria-live="polite" aria-label={dict.slideStatus(index + 1, total)} className="flex items-baseline font-bold">
          <span className="text-4xl leading-[44px] text-gold">{index + 1}</span>
          <span className="text-2xl leading-8 text-kudos-muted">/{total}</span>
        </p>
        <button type="button" onClick={next} disabled={isLast} aria-label={dict.nextSlide} className={`${ARROW_CLASS} size-12`}>
          <ChevronRightIcon className="size-7" />
        </button>
      </div>
    </div>
  );
}
