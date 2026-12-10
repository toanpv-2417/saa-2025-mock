"use client";

import type { ReactNode } from "react";
import type { KudoView } from "@/types/kudos";
import { useKudosBoard } from "./kudos-board-provider";
import { HeartIcon, LinkIcon } from "./kudos-icons";

const MAX_VISIBLE_HASHTAGS = 5;

export const CARD_TEXT_BUTTON_CLASS =
  "flex items-center gap-1 rounded px-2 py-2 text-sm leading-6 font-bold tracking-[0.15px] whitespace-nowrap text-page transition-colors duration-200 hover:bg-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page sm:p-4 sm:text-base";

export function KudosHeartButton({ kudo }: { kudo: KudoView }) {
  const { dict, currentUserId, isLiked, isLikePending, heartLabel, toggleLike } = useKudosBoard();
  const liked = isLiked(kudo.id);
  const isOwn = kudo.sender.id === currentUserId;
  const count = heartLabel(kudo);
  const pending = isLikePending(kudo.id);
  return (
    <button
      type="button"
      onClick={() => toggleLike(kudo)}
      disabled={isOwn}
      aria-pressed={liked}
      aria-busy={pending}
      aria-label={`${isOwn ? dict.ownKudoLike : liked ? dict.unlike : dict.like} – ${dict.heartCount(count)}`}
      title={isOwn ? dict.ownKudoLike : undefined}
      className="group flex items-center gap-1 rounded py-3 text-2xl leading-8 font-bold text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page disabled:cursor-not-allowed"
    >
      <span data-testid="kudo-heart-count">{count}</span>
      <HeartIcon
        className={`size-8 transition-transform duration-200 group-enabled:group-hover:scale-110 group-enabled:group-active:scale-95 ${liked ? "text-badge" : "text-kudos-heart-idle"}`}
      />
    </button>
  );
}

export function KudosCopyLinkButton({ kudoId }: { kudoId: string }) {
  const { dict, copyLink } = useKudosBoard();
  return (
    <button type="button" onClick={() => void copyLink(kudoId)} className={CARD_TEXT_BUTTON_CLASS}>
      {dict.copyLink}
      <LinkIcon className="size-6" />
    </button>
  );
}

interface KudosHashtagLineProps {
  hashtags: string[];
  className: string;
}

export function KudosHashtagLine({ hashtags, className }: KudosHashtagLineProps) {
  const { setHashtag } = useKudosBoard();
  const visible = hashtags.slice(0, MAX_VISIBLE_HASHTAGS);
  return (
    <p className={`text-base leading-6 font-bold tracking-[0.5px] text-badge ${className}`}>
      {visible.map((tag, index) => (
        <span key={`${tag}-${index}`}>
          <button
            type="button"
            onClick={() => setHashtag(tag)}
            className="rounded hover:underline focus-visible:outline-2 focus-visible:outline-badge"
          >
            #{tag}
          </button>{" "}
        </span>
      ))}
      {hashtags.length > MAX_VISIBLE_HASHTAGS && <span aria-hidden>...</span>}
    </p>
  );
}

export function KudosCardDivider() {
  return <hr className="border-gold" />;
}

export function KudosCardActionRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-2">{children}</div>;
}
