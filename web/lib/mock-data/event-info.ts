import type { EventInfo, PrelaunchSchedule } from "@/types/saa";

const DEFAULT_EVENT_START_AT = "2025-12-26T18:30:00+07:00";

export const eventInfo: EventInfo = {
  startAt: process.env.NEXT_PUBLIC_EVENT_START_AT || DEFAULT_EVENT_START_AT,
  displayDate: "26/12/2025",
  venue: "Âu Cơ Art Center",
};

export const prelaunchSchedule: PrelaunchSchedule = {
  endAt: process.env.NEXT_PUBLIC_PRELAUNCH_END_AT || null,
};
