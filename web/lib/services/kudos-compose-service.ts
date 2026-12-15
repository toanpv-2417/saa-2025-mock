import { isValidNewKudo } from "@/lib/kudos/kudo-draft-rules";
import { ANONYMOUS_AVATAR, sunners } from "@/lib/mock-data/kudos";
import type { KudoView, NewKudoInput, Sunner } from "@/types/kudos";

const MOCK_LATENCY_MS = 300;
let sequence = 0;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function getKudoRecipients(currentUserId: string): Sunner[] {
  return sunners.filter((sunner) => sunner.id !== currentUserId);
}

function findSunner(id: string): Sunner | undefined {
  return sunners.find((sunner) => sunner.id === id);
}

export async function createKudo(input: NewKudoInput, senderId: string): Promise<KudoView> {
  await wait(MOCK_LATENCY_MS);
  const sender = findSunner(senderId);
  const receiver = findSunner(input.receiverId);
  if (!sender || !receiver || receiver.id === sender.id || !isValidNewKudo(input)) {
    throw new Error("Invalid kudo payload");
  }
  sequence += 1;
  const anonymous = input.anonymousName !== null;
  const anonymousSender: Sunner = {
    ...sender,
    id: `anonymous-${sequence}`,
    name: input.anonymousName ?? "",
    department: "",
    avatar: ANONYMOUS_AVATAR,
  };
  return {
    id: `new-${Date.now()}-${sequence}`,
    createdAt: new Date().toISOString(),
    title: input.title,
    content: input.content,
    images: input.images,
    hashtags: input.hashtags,
    hearts: 0,
    sender: anonymous ? anonymousSender : sender,
    receiver,
    anonymous,
  };
}
