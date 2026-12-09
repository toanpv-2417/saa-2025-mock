import {
  CURRENT_SUNNER_ID,
  SPOTLIGHT_TOTAL_KUDOS,
  giftRecipients,
  kudosDepartments,
  kudosHashtags,
  kudosList,
  kudosStats,
  spotlightFeed,
  sunners,
} from "@/lib/mock-data/kudos";
import { spotlightNames } from "@/lib/mock-data/kudos-spotlight-names";
import type { KudoView, KudosBoardData, Sunner } from "@/types/kudos";

function findSunner(id: string): Sunner {
  const sunner = sunners.find((item) => item.id === id);
  if (!sunner) throw new Error(`Unknown sunner: ${id}`);
  return sunner;
}

function toKudoView({ senderId, receiverId, ...rest }: (typeof kudosList)[number]): KudoView {
  return { ...rest, sender: findSunner(senderId), receiver: findSunner(receiverId) };
}

export async function getKudosBoard(): Promise<KudosBoardData> {
  return {
    currentUserId: CURRENT_SUNNER_ID,
    kudos: kudosList.map(toKudoView),
    hashtags: kudosHashtags,
    departments: kudosDepartments,
    stats: kudosStats,
    giftRecipients,
    spotlight: { totalKudos: SPOTLIGHT_TOTAL_KUDOS, names: spotlightNames, feed: spotlightFeed },
  };
}
