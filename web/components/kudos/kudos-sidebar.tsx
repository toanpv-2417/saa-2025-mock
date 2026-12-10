"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { GiftRecipient, KudosStats } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import { OpenGiftIcon } from "./kudos-icons";

const PANEL_CLASS = "rounded-[17px] border border-lang-border bg-kudos-panel";

function StatRow({ label, value, children }: { label: string; value: number; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="flex items-center text-base leading-7 font-bold text-white sm:text-[22px]">
        {label}
        {children}
      </dt>
      <dd className="text-2xl leading-10 font-bold text-gold sm:text-[32px]">{value}</dd>
    </div>
  );
}

interface KudosSidebarProps {
  stats: KudosStats;
  giftRecipients: GiftRecipient[];
}

export function KudosSidebar({ stats, giftRecipients }: KudosSidebarProps) {
  const { dict, sentKudosDelta } = useKudosBoard();
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
      <div className={`${PANEL_CLASS} flex flex-col gap-4 p-6`}>
        <dl className="flex flex-col gap-4">
          <StatRow label={dict.stats.kudosReceived} value={stats.kudosReceived} />
          <StatRow label={dict.stats.kudosSent} value={stats.kudosSent + sentKudosDelta} />
          <StatRow label={dict.stats.heartsReceived} value={stats.heartsReceived}>
            {stats.heartMultiplier > 1 && (
              <span className="relative ml-0.5 inline-flex shrink-0">
                <Image src="/assets/kudos/flame-x2.png" alt="" width={34} height={40} />
                <span className="absolute -bottom-0.5 left-0.5 text-[17.5px] leading-6 font-bold text-white [-webkit-text-stroke:1px_#000]">
                  x{stats.heartMultiplier}
                </span>
              </span>
            )}
          </StatRow>
          <hr className="border-divider" />
          <StatRow label={dict.stats.secretBoxOpened} value={stats.secretBoxOpened} />
          <StatRow label={dict.stats.secretBoxUnopened} value={stats.secretBoxUnopened} />
        </dl>
        <button
          type="button"
          disabled={stats.secretBoxUnopened === 0}
          className="flex h-[60px] items-center justify-center gap-2 rounded-lg bg-gold px-4 text-lg leading-7 font-bold text-page transition-[filter,box-shadow] duration-200 hover:shadow-gold hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none sm:text-[22px]"
        >
          {dict.openSecretBox}
          <OpenGiftIcon className="size-6" />
        </button>
      </div>
      <section aria-labelledby="kudos-gift-title" className={`${PANEL_CLASS} flex flex-col gap-4 py-6 pr-4 pl-6`}>
        <h3 id="kudos-gift-title" className="mx-auto max-w-[300px] text-center text-lg leading-7 font-bold text-gold sm:text-[22px]">
          {dict.giftListTitle}
        </h3>
        {giftRecipients.length === 0 ? (
          <p className="text-center text-base leading-6 font-bold text-white">{dict.noData}</p>
        ) : (
          <ul className="flex max-h-[384px] flex-col gap-4 overflow-y-auto pr-2">
            {giftRecipients.map((recipient) => (
              <li key={recipient.id} className="flex items-center gap-2">
                <Image
                  src={recipient.sunner.avatar}
                  alt=""
                  width={64}
                  height={64}
                  className="size-14 shrink-0 rounded-full border-[1.87px] border-white object-cover sm:size-16"
                />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="truncate text-lg leading-7 font-bold text-gold sm:text-[22px]">{recipient.sunner.name}</p>
                  <p className="text-sm leading-6 font-bold tracking-[0.15px] text-white sm:text-base">
                    {dict.giftReceived(recipient.gift)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
