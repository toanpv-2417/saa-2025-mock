import type { Locale } from "@/lib/i18n/types";
import type { KudoView } from "@/types/kudos";

export const HIGHLIGHT_LIMIT = 5;

export interface KudosFilter {
  hashtag: string | null;
  department: string | null;
}

export function filterKudos(kudos: KudoView[], { hashtag, department }: KudosFilter): KudoView[] {
  return kudos.filter(
    (kudo) =>
      (!hashtag || kudo.hashtags.includes(hashtag)) && (!department || kudo.receiver.department === department),
  );
}

export function selectHighlightKudos(kudos: KudoView[], hearts: (kudo: KudoView) => number): KudoView[] {
  return [...kudos].sort((a, b) => hearts(b) - hearts(a)).slice(0, HIGHLIGHT_LIMIT);
}

const pad = (value: number) => String(value).padStart(2, "0");

export function formatKudoTime(iso: string): string {
  const date = new Date(iso);
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return `${time} - ${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
}

export function formatHeartCount(count: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "vn" ? "vi-VN" : "en-US").format(count);
}

export function kudoAnchorId(kudoId: string): string {
  return `kudo-${kudoId}`;
}

export function kudoShareUrl(origin: string, kudoId: string): string {
  return `${origin}/sun-kudos#${kudoAnchorId(kudoId)}`;
}
