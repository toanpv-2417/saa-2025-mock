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
import { KudosComposeDialog } from "./kudos-compose-dialog";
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
  showToast: (message: string) => void;
  addKudo: (kudo: KudoView) => void;
  sentKudosDelta: number;
  openComposer: () => void;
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
  hashtags: string[];
  children: ReactNode;
}

export function KudosBoardProvider({ locale, currentUserId, kudos: initialKudos, hashtags, children }: KudosBoardProviderProps) {
  const dict = kudosDictionaries[locale];
  const [kudos, setKudos] = useState<KudoView[]>(initialKudos);
  const [sentKudosDelta, setSentKudosDelta] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);
  const composerTrigger = useRef<HTMLElement | null>(null);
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

  const addKudo = useCallback((kudo: KudoView) => {
    setKudos((previous) => [kudo, ...previous]);
    setSentKudosDelta((count) => count + 1);
  }, []);

  const openComposer = useCallback(() => {
    composerTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setComposerOpen(true);
  }, []);

  const closeComposer = useCallback(() => {
    setComposerOpen(false);
    requestAnimationFrame(() => composerTrigger.current?.focus());
  }, []);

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
      showToast,
      addKudo,
      sentKudosDelta,
      openComposer,
    }),
    [
      locale,
      dict,
      currentUserId,
      filter,
      filteredKudos,
      highlightKudos,
      likedIds,
      hearts,
      toggleLike,
      copyLink,
      showToast,
      addKudo,
      sentKudosDelta,
      openComposer,
    ],
  );

  return (
    <KudosBoardContext.Provider value={value}>
      {children}
      {composerOpen && <KudosComposeDialog hashtagOptions={hashtags} onClose={closeComposer} />}
      <KudosToast message={toast} />
    </KudosBoardContext.Provider>
  );
}
