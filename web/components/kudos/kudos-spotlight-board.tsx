"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import type { KudosBoardData, SpotlightName } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import { PanZoomIcon, SearchIcon } from "./kudos-icons";

const SEARCH_MAX_LENGTH = 100;
const ZOOM_SCALE = 1.6;

const NAME_SIZE_CLASS: Record<SpotlightName["size"], string> = {
  sm: "text-[max(5px,0.575cqw)]",
  md: "text-[max(6px,0.686cqw)]",
  lg: "text-[max(8px,0.882cqw)]",
  xl: "text-[max(9px,0.98cqw)]",
};

type SpotlightData = KudosBoardData["spotlight"];

export function KudosSpotlightBoard({ spotlight }: { spotlight: SpotlightData }) {
  const { dict } = useKudosBoard();
  const [query, setQuery] = useState("");
  const [zoomed, setZoomed] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const keyword = query.trim().toLocaleLowerCase();

  function toggleZoom() {
    setZoomed((value) => !value);
    setOffset({ x: 0, y: 0 });
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!zoomed) return;
    drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setOffset({ x: event.clientX - drag.current.x, y: event.clientY - drag.current.y });
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-lang-border bg-page md:rounded-[47px]">
      <div className="relative aspect-[4/5] overflow-hidden @container sm:aspect-[1157/548]">
          <Image src="/assets/kudos/kudos-keyvisual.jpg" alt="" fill sizes="1157px" className="-scale-x-100 object-cover" />
          <div className="absolute inset-0 bg-black/70" />
          <div
            role="list"
            aria-label={dict.spotlightBoardLabel}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={() => (drag.current = null)}
            className={`absolute inset-x-0 top-[24%] bottom-[26%] transition-transform duration-200 sm:inset-y-0 ${zoomed ? "cursor-grab touch-none active:cursor-grabbing" : ""}`}
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoomed ? ZOOM_SCALE : 1})` }}
          >
            <Image src="/assets/kudos/spotlight-art.png" alt="" aria-hidden fill sizes="1157px" className="object-cover opacity-60" />
            {spotlight.names.map((entry, index) => {
              const matches = keyword !== "" && entry.name.toLocaleLowerCase().includes(keyword);
              const dimmed = keyword !== "" && !matches;
              const hiddenOnMobile = entry.size === "sm" && index % 2 === 1;
              return (
                <span
                  key={`${entry.name}-${index}`}
                  role="listitem"
                  title={entry.name}
                  style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
                  className={`absolute -translate-1/2 font-bold tracking-[0.21px] whitespace-nowrap transition-[opacity,transform] duration-200 hover:z-10 hover:scale-150 ${NAME_SIZE_CLASS[entry.size]} ${entry.highlighted || matches ? "text-spotlight-highlight" : "text-white"} ${dimmed ? "opacity-20" : ""} ${hiddenOnMobile ? "max-sm:hidden" : ""}`}
                >
                  {entry.name}
                </span>
              );
            })}
          </div>
          <p className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 text-[max(20px,3.1cqw)] sm:top-[2.5%] leading-[1.2] font-bold whitespace-nowrap text-white">
            {dict.spotlightTotal(spotlight.totalKudos)}
          </p>
          <ul className="pointer-events-none absolute bottom-[3.5%] left-[4.2%] flex flex-col">
            {spotlight.feed.map((item, index) => (
              <li
                key={item.id}
                style={{ opacity: (index + 1) / spotlight.feed.length }}
                className="text-[max(9px,1.38cqw)] leading-[1.19] font-bold whitespace-nowrap text-white"
              >
                <span className="text-kudos-muted">{item.time}</span> {dict.feedReceived(item.receiverName)}
              </li>
            ))}
          </ul>
      </div>
      <label className="absolute top-4 left-4 flex h-10 w-[219px] max-w-[calc(100%-32px)] items-center gap-2.5 rounded-full border border-lang-border bg-gold-tint px-3 backdrop-blur-sm focus-within:outline-2 focus-within:outline-gold md:top-[26px] md:left-[25px]">
        <SearchIcon className="size-4 shrink-0 text-white" />
        <span className="sr-only">{dict.spotlightSearch}</span>
        <input
          type="search"
          value={query}
          maxLength={SEARCH_MAX_LENGTH}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={dict.spotlightSearch}
          className="min-w-0 flex-1 bg-transparent text-[11px] leading-4 font-medium tracking-[0.1px] text-white placeholder:text-white focus:outline-none"
        />
      </label>
      <button
        type="button"
        onClick={toggleZoom}
        aria-pressed={zoomed}
        aria-label={dict.panZoom}
        title={dict.panZoom}
        className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold md:right-[38px] md:bottom-[47px]"
      >
        <PanZoomIcon className="size-[30px]" />
      </button>
    </div>
  );
}
