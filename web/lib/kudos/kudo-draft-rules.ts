import type { NewKudoInput, Sunner } from "@/types/kudos";

export const KUDO_MESSAGE_MAX_LENGTH = 1000;
export const KUDO_TITLE_MAX_LENGTH = 100;
export const KUDO_NICKNAME_MAX_LENGTH = 50;
export const KUDO_MAX_HASHTAGS = 5;
export const KUDO_MAX_IMAGES = 5;
const MENTION_QUERY_MAX_LENGTH = 30;
const MENTION_SUGGESTION_LIMIT = 5;

export interface KudoDraft {
  receiverId: string | null;
  title: string;
  content: string;
  hashtags: string[];
  images: string[];
  anonymous: boolean;
  anonymousName: string;
}

export const EMPTY_KUDO_DRAFT: KudoDraft = {
  receiverId: null,
  title: "",
  content: "",
  hashtags: [],
  images: [],
  anonymous: false,
  anonymousName: "",
};

export function isKudoDraftComplete(draft: KudoDraft): boolean {
  return (
    draft.receiverId !== null &&
    draft.title.trim().length > 0 &&
    draft.content.trim().length > 0 &&
    draft.hashtags.length > 0 &&
    (!draft.anonymous || draft.anonymousName.trim().length > 0)
  );
}

export function toNewKudoInput(draft: KudoDraft): NewKudoInput {
  return {
    receiverId: draft.receiverId ?? "",
    title: draft.title.trim(),
    content: draft.content.trim(),
    hashtags: draft.hashtags,
    images: draft.images,
    anonymousName: draft.anonymous ? draft.anonymousName.trim() : null,
  };
}

export function isValidNewKudo(input: NewKudoInput): boolean {
  return (
    input.receiverId.length > 0 &&
    input.title.length > 0 &&
    input.title.length <= KUDO_TITLE_MAX_LENGTH &&
    input.content.length > 0 &&
    input.content.length <= KUDO_MESSAGE_MAX_LENGTH &&
    input.hashtags.length >= 1 &&
    input.hashtags.length <= KUDO_MAX_HASHTAGS &&
    input.images.length <= KUDO_MAX_IMAGES &&
    (input.anonymousName === null || input.anonymousName.length > 0)
  );
}

export function normalizeHashtag(raw: string): string {
  return raw.trim().replace(/^#+/, "").trim();
}

export function addHashtag(hashtags: string[], raw: string): string[] {
  const tag = normalizeHashtag(raw);
  if (!tag || hashtags.length >= KUDO_MAX_HASHTAGS) return hashtags;
  if (hashtags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return hashtags;
  return [...hashtags, tag];
}

const foldText = (value: string) => value.normalize("NFC").toLocaleLowerCase("vi");

export function matchesName(name: string, query: string): boolean {
  return foldText(name).includes(foldText(query.trim()));
}

export interface MentionMatch {
  start: number;
  query: string;
}

export function findMentionAtCaret(text: string, caret: number): MentionMatch | null {
  const match = /(^|\s)@([^\s@][^@\n]*)$/.exec(text.slice(0, caret));
  if (!match || match[2].length > MENTION_QUERY_MAX_LENGTH) return null;
  return { start: caret - match[2].length - 1, query: match[2] };
}

export function suggestMentions(candidates: Sunner[], query: string): Sunner[] {
  return candidates.filter((sunner) => matchesName(sunner.name, query)).slice(0, MENTION_SUGGESTION_LIMIT);
}
