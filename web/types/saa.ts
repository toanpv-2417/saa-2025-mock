export interface AwardPrize {
  value: string;
  note?: string;
}

export interface Award {
  slug: string;
  name: string;
  navLabel: string;
  shortDescription: string;
  description: string;
  quantity: string;
  unit: string;
  prizes: AwardPrize[];
  nameImage: { src: string; width: number; height: number };
}

export interface EventInfo {
  startAt: string;
  displayDate: string;
  venue: string;
}

export interface PrelaunchSchedule {
  endAt: string | null;
}

export interface RootFurtherContent {
  introParagraphs: string[];
  quote: string;
  quoteTranslation: string;
  closingParagraphs: string[];
}

export interface KudosPromo {
  headline: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  message: string;
  unread: boolean;
}
