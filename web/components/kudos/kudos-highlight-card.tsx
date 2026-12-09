"use client";

import { ArrowUpRightIcon } from "@/components/ui/icons";
import { kudoAnchorId } from "@/lib/kudos/kudos-board-selectors";
import type { KudoView } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import {
  CARD_TEXT_BUTTON_CLASS,
  KudosCardActionRow,
  KudosCardDivider,
  KudosCopyLinkButton,
  KudosHashtagLine,
  KudosHeartButton,
} from "./kudos-card-actions";
import { KudosCardMeta, KudosParties, KudosQuote } from "./kudos-card-parts";

interface KudosHighlightCardProps {
  kudo: KudoView;
  active: boolean;
}

export function KudosHighlightCard({ kudo, active }: KudosHighlightCardProps) {
  const { dict } = useKudosBoard();
  return (
    <article
      aria-label={`${kudo.sender.name} ${dict.sentTo} ${kudo.receiver.name}`}
      inert={!active}
      className="flex h-full flex-col gap-4 rounded-2xl border-4 border-gold bg-kudos-card px-4 pt-6 pb-4 sm:px-6"
    >
      <KudosParties kudo={kudo} />
      <KudosCardDivider />
      <div className="flex flex-col gap-4">
        <KudosCardMeta kudo={kudo} />
        <a href={`#${kudoAnchorId(kudo.id)}`} className="rounded-xl focus-visible:outline-2 focus-visible:outline-page">
          <KudosQuote content={kudo.content} lineClampClass="line-clamp-3" />
        </a>
        <KudosHashtagLine hashtags={kudo.hashtags} className="line-clamp-1" />
      </div>
      <KudosCardDivider />
      <KudosCardActionRow>
        <KudosHeartButton kudo={kudo} />
        <div className="flex items-center">
          <KudosCopyLinkButton kudoId={kudo.id} />
          <a href={`#${kudoAnchorId(kudo.id)}`} className={CARD_TEXT_BUTTON_CLASS}>
            {dict.viewDetail}
            <ArrowUpRightIcon className="size-6" />
          </a>
        </div>
      </KudosCardActionRow>
    </article>
  );
}
