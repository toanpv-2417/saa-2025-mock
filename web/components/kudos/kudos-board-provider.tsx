"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { kudosDictionaries, type KudosDictionary } from "@/lib/i18n/kudos-dictionaries";
import type { Locale } from "@/lib/i18n/types";
import {
  filterKudos,
  formatHeartCount,
  kudoShareUrl,
  selectHighlightKudos,
  type KudosFilter,
} from "@/lib/kudos/kudos-board-selectors";
import type { KudoView } from "@/types/kudos";
import { KudosToast } from "./kudos-toast";

const TOAST_DURATION_MS = 2500;

interface KudosBoardContextValue {
  locale: Locale;
  dict: KudosDictionary;
  currentUserId: string;
  filter: KudosFilter;
  setHashtag: (hashtag: string | null) => void;
  setDepartment: (department: string | null) => void;
  filteredKudos: KudoView[];
  highlightKudos: KudoView[];
  isLiked: (kudoId: string) => boolean;
  heartLabel: (kudo: KudoView) => string;
  toggleLike: (kudo: KudoView) => void;
  copyLink: (kudoId: string) => Promise<void>;
}

const KudosBoardContext = createContext<KudosBoardContextValue | null>(null);

export function useKudosBoard(): KudosBoardContextValue {
  const value = useContext(KudosBoardContext);
  if (!value) throw new Error("useKudosBoard must be used inside KudosBoardProvider");
  return value;
}

interface KudosBoardProviderProps {
  locale: Locale;
  currentUserId: string;
  kudos: KudoView[];
  children: ReactNode;
}

export function KudosBoardProvider({ locale, currentUserId, kudos, children }: KudosBoardProviderProps) {
  const dict = kudosDictionaries[locale];
  const [filter, setFilter] = useState<KudosFilter>({ hashtag: null, department: null });
  const [likedIds, setLikedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const hearts = useCallback((kudo: KudoView) => kudo.hearts + (likedIds.has(kudo.id) ? 1 : 0), [likedIds]);

  const filteredKudos = useMemo(() => filterKudos(kudos, filter), [kudos, filter]);
  const highlightKudos = useMemo(() => selectHighlightKudos(filteredKudos, (k) => k.hearts), [filteredKudos]);

  const toggleLike = useCallback(
    (kudo: KudoView) => {
      if (kudo.sender.id === currentUserId) return;
      setLikedIds((previous) => {
        const next = new Set(previous);
        if (next.has(kudo.id)) next.delete(kudo.id);
        else next.add(kudo.id);
        return next;
      });
    },
    [currentUserId],
  );

  const showToast = useCallback((message: string) => {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION_MS);
  }, []);

  const copyLink = useCallback(
    async (kudoId: string) => {
      await navigator.clipboard.writeText(kudoShareUrl(window.location.origin, kudoId));
      showToast(dict.linkCopied);
    },
    [dict.linkCopied, showToast],
  );

  const value = useMemo<KudosBoardContextValue>(
    () => ({
      locale,
      dict,
      currentUserId,
      filter,
      setHashtag: (hashtag) => setFilter((previous) => ({ ...previous, hashtag })),
      setDepartment: (department) => setFilter((previous) => ({ ...previous, department })),
      filteredKudos,
      highlightKudos,
      isLiked: (kudoId) => likedIds.has(kudoId),
      heartLabel: (kudo) => formatHeartCount(hearts(kudo), locale),
      toggleLike,
      copyLink,
    }),
    [locale, dict, currentUserId, filter, filteredKudos, highlightKudos, likedIds, hearts, toggleLike, copyLink],
  );

  return (
    <KudosBoardContext.Provider value={value}>
      {children}
      <KudosToast message={toast} />
    </KudosBoardContext.Provider>
  );
}
