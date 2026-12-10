"use client";

import { formatKudoTime } from "@/lib/kudos/kudos-board-selectors";
import type { KudoView } from "@/types/kudos";
import { PenIcon } from "@/components/ui/icons";
import { useKudosBoard } from "./kudos-board-provider";
import { KudoFormattedContent } from "./kudo-formatted-content";
import { SendIcon } from "./kudos-icons";
import { KudosSunnerInfo } from "./kudos-sunner-info";

export function KudosParties({ kudo }: { kudo: KudoView }) {
  const { dict } = useKudosBoard();
  return (
    <div className="flex items-start justify-between gap-1">
      <KudosSunnerInfo sunner={kudo.sender} anonymous={kudo.anonymous} />
      <span className="shrink-0 py-2 sm:py-4">
        <SendIcon className="size-6 text-page sm:size-8" />
        <span className="sr-only">{dict.sentTo}</span>
      </span>
      <KudosSunnerInfo sunner={kudo.receiver} />
    </div>
  );
}

interface KudosCardMetaProps {
  kudo: KudoView;
  showPen?: boolean;
}

export function KudosCardMeta({ kudo, showPen = false }: KudosCardMetaProps) {
  return (
    <>
      <p className="text-base leading-6 font-bold tracking-[0.5px] text-kudos-muted">
        <time dateTime={kudo.createdAt}>{formatKudoTime(kudo.createdAt)}</time>
      </p>
      <div className="relative flex min-h-8 items-center justify-center px-10">
        <h3 className="text-center text-base leading-6 font-bold tracking-[0.5px] text-page">{kudo.title}</h3>
        {showPen && <PenIcon className="absolute right-0 size-8 text-page" />}
      </div>
    </>
  );
}

interface KudosQuoteProps {
  content: string;
  lineClampClass: string;
}

export function KudosQuote({ content, lineClampClass }: KudosQuoteProps) {
  return (
    <blockquote className="rounded-xl border border-gold bg-kudos-quote px-4 py-4 sm:px-6">
      <p
        className={`text-base leading-7 font-bold text-page sm:text-justify sm:text-xl sm:leading-8 ${lineClampClass}`}
      >
        <KudoFormattedContent content={content} />
      </p>
    </blockquote>
  );
}
