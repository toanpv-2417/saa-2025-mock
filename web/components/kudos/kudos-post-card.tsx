"use client";

import Image from "next/image";
import { kudoAnchorId } from "@/lib/kudos/kudos-board-selectors";
import type { KudoView } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import {
  KudosCardActionRow,
  KudosCardDivider,
  KudosCopyLinkButton,
  KudosHashtagLine,
  KudosHeartButton,
} from "./kudos-card-actions";
import { KudosCardMeta, KudosParties, KudosQuote } from "./kudos-card-parts";

const MAX_IMAGES = 5;

export function KudosPostCard({ kudo }: { kudo: KudoView }) {
  const { dict } = useKudosBoard();
  return (
    <article
      id={kudoAnchorId(kudo.id)}
      aria-label={`${kudo.sender.name} ${dict.sentTo} ${kudo.receiver.name}`}
      className="flex scroll-mt-28 flex-col gap-4 rounded-3xl bg-kudos-card px-4 pt-6 pb-2 target:ring-4 target:ring-gold sm:px-10 sm:pt-10 sm:pb-4"
    >
      <KudosParties kudo={kudo} />
      <KudosCardDivider />
      <div className="flex flex-col gap-4">
        <KudosCardMeta kudo={kudo} showPen />
        <KudosQuote content={kudo.content} lineClampClass="line-clamp-5" />
        {kudo.images.length > 0 && (
          <ul className="flex flex-wrap gap-2 sm:gap-4">
            {kudo.images.slice(0, MAX_IMAGES).map((src, index) => (
              <li key={`${src}-${index}`}>
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden rounded border border-lang-border transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page"
                >
                  <Image
                    src={src}
                    alt={dict.attachedImage(index + 1)}
                    width={88}
                    height={88}
                    className="size-[52px] object-cover sm:size-[88px]"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
        <KudosHashtagLine hashtags={kudo.hashtags} className="line-clamp-2" />
      </div>
      <KudosCardDivider />
      <KudosCardActionRow>
        <KudosHeartButton kudo={kudo} />
        <KudosCopyLinkButton kudoId={kudo.id} />
      </KudosCardActionRow>
    </article>
  );
}
