const MOCK_LATENCY_MS = 250;
const likesByKudo = new Map<string, Set<string>>();

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface KudoLikeRequest {
  kudoId: string;
  senderId: string;
  userId: string;
  liked: boolean;
}

export async function setKudoLike({ kudoId, senderId, userId, liked }: KudoLikeRequest): Promise<boolean> {
  await wait(MOCK_LATENCY_MS);
  if (senderId === userId) throw new Error("Cannot like your own kudo");
  const likers = likesByKudo.get(kudoId) ?? new Set<string>();
  if (liked) likers.add(userId);
  else likers.delete(userId);
  likesByKudo.set(kudoId, likers);
  return likers.has(userId);
}
