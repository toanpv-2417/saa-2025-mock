export type HeroTitle = "new" | "rising" | "super" | "legend";

export interface Sunner {
  id: string;
  name: string;
  department: string;
  avatar: string;
  heroTitle: HeroTitle;
}

export interface Kudo {
  id: string;
  senderId: string;
  receiverId: string;
  createdAt: string;
  title: string;
  content: string;
  images: string[];
  hashtags: string[];
  hearts: number;
}

export interface KudoView extends Omit<Kudo, "senderId" | "receiverId"> {
  sender: Sunner;
  receiver: Sunner;
  anonymous?: boolean;
}

export interface NewKudoInput {
  receiverId: string;
  title: string;
  content: string;
  hashtags: string[];
  images: string[];
  anonymousName: string | null;
}

export interface KudosStats {
  kudosReceived: number;
  kudosSent: number;
  heartsReceived: number;
  heartMultiplier: number;
  secretBoxOpened: number;
  secretBoxUnopened: number;
}

export interface GiftRecipient {
  id: string;
  sunner: Sunner;
  gift: string;
}

export type SpotlightNameSize = "sm" | "md" | "lg" | "xl";

export interface SpotlightName {
  name: string;
  x: number;
  y: number;
  size: SpotlightNameSize;
  highlighted: boolean;
}

export interface SpotlightFeedItem {
  id: string;
  time: string;
  receiverName: string;
}

export interface KudosBoardData {
  currentUserId: string;
  kudos: KudoView[];
  hashtags: string[];
  departments: string[];
  stats: KudosStats;
  giftRecipients: GiftRecipient[];
  spotlight: { totalKudos: number; names: SpotlightName[]; feed: SpotlightFeedItem[] };
}
