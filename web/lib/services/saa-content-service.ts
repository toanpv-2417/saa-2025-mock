import { awards } from "@/lib/mock-data/awards";
import { eventInfo, prelaunchSchedule } from "@/lib/mock-data/event-info";
import { kudosPromo } from "@/lib/mock-data/kudos-promo";
import { notifications } from "@/lib/mock-data/notifications";
import { rootFurtherContent } from "@/lib/mock-data/root-further-content";
import type {
  Award,
  EventInfo,
  KudosPromo,
  NotificationItem,
  PrelaunchSchedule,
  RootFurtherContent,
} from "@/types/saa";

export async function getAwards(): Promise<Award[]> {
  return awards;
}

export async function getEventInfo(): Promise<EventInfo> {
  return eventInfo;
}

export async function getPrelaunchSchedule(): Promise<PrelaunchSchedule> {
  return prelaunchSchedule;
}

export async function getRootFurtherContent(): Promise<RootFurtherContent> {
  return rootFurtherContent;
}

export async function getKudosPromo(): Promise<KudosPromo> {
  return kudosPromo;
}

export async function getNotifications(): Promise<NotificationItem[]> {
  return notifications;
}
