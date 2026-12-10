"use client";

import { useCallback, useRef, useState } from "react";
import { setKudoLike } from "@/lib/services/kudos-like-service";
import type { KudoView } from "@/types/kudos";

function withMembership(ids: ReadonlySet<string>, id: string, member: boolean): ReadonlySet<string> {
  if (ids.has(id) === member) return ids;
  const next = new Set(ids);
  if (member) next.add(id);
  else next.delete(id);
  return next;
}

export function useKudoLikes(currentUserId: string) {
  const [likedIds, setLikedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [pendingIds, setPendingIds] = useState<ReadonlySet<string>>(() => new Set());
  const likedRef = useRef(likedIds);
  const pendingRef = useRef(new Set<string>());

  const setLiked = useCallback((kudoId: string, liked: boolean) => {
    setLikedIds((previous) => {
      const next = withMembership(previous, kudoId, liked);
      likedRef.current = next;
      return next;
    });
  }, []);

  const setPending = useCallback((kudoId: string, pending: boolean) => {
    if (pending) pendingRef.current.add(kudoId);
    else pendingRef.current.delete(kudoId);
    setPendingIds((previous) => withMembership(previous, kudoId, pending));
  }, []);

  const toggleLike = useCallback(
    async (kudo: KudoView) => {
      if (kudo.sender.id === currentUserId || pendingRef.current.has(kudo.id)) return;
      const wasLiked = likedRef.current.has(kudo.id);
      setPending(kudo.id, true);
      setLiked(kudo.id, !wasLiked);
      try {
        const liked = await setKudoLike({ kudoId: kudo.id, senderId: kudo.sender.id, userId: currentUserId, liked: !wasLiked });
        setLiked(kudo.id, liked);
      } catch {
        setLiked(kudo.id, wasLiked);
      } finally {
        setPending(kudo.id, false);
      }
    },
    [currentUserId, setLiked, setPending],
  );

  return { likedIds, pendingIds, toggleLike };
}
