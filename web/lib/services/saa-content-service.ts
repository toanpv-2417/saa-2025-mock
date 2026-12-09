import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/types";
import { awardsVn } from "@/lib/mock-data/awards";
import { awardsEn } from "@/lib/mock-data/awards-en";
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

const awards: Record<Locale, Award[]> = { vn: awardsVn, en: awardsEn };

export async function getAwards(locale: Locale = DEFAULT_LOCALE): Promise<Award[]> {
  return awards[locale];
}

export async function getEventInfo(): Promise<EventInfo> {
  return eventInfo;
}

export async function getPrelaunchSchedule(): Promise<PrelaunchSchedule> {
  return prelaunchSchedule;
}

export async function getRootFurtherContent(locale: Locale = DEFAULT_LOCALE): Promise<RootFurtherContent> {
  return rootFurtherContent[locale];
}

export async function getKudosPromo(locale: Locale = DEFAULT_LOCALE): Promise<KudosPromo> {
  return kudosPromo[locale];
}

export async function getNotifications(locale: Locale = DEFAULT_LOCALE): Promise<NotificationItem[]> {
  return notifications[locale];
}
