import type { HeroTitle } from "@/types/kudos";
import { kudosComposeDictionaries, type KudosComposeDictionary } from "./kudos-compose-dictionaries";
import type { Locale } from "./types";

export interface KudosDictionary {
  heroTitle: string;
  composePlaceholder: string;
  searchProfilePlaceholder: string;
  sectionCaption: string;
  highlightTitle: string;
  spotlightTitle: string;
  allKudosTitle: string;
  hashtagFilter: string;
  departmentFilter: string;
  previousSlide: string;
  nextSlide: string;
  slideStatus: (current: number, total: number) => string;
  copyLink: string;
  linkCopied: string;
  viewDetail: string;
  like: string;
  unlike: string;
  ownKudoLike: string;
  heartCount: (count: string) => string;
  sentTo: string;
  attachedImage: (index: number) => string;
  emptyKudos: string;
  heroTitles: Record<HeroTitle, string>;
  stats: {
    kudosReceived: string;
    kudosSent: string;
    heartsReceived: string;
    secretBoxOpened: string;
    secretBoxUnopened: string;
  };
  openSecretBox: string;
  giftListTitle: string;
  giftReceived: (gift: string) => string;
  noData: string;
  spotlightTotal: (total: number) => string;
  spotlightSearch: string;
  spotlightBoardLabel: string;
  panZoom: string;
  feedReceived: (name: string) => string;
  compose: KudosComposeDictionary;
}

const heroTitles: Record<HeroTitle, string> = {
  new: "New Hero",
  rising: "Rising Hero",
  super: "Super Hero",
  legend: "Legend Hero",
};

export const kudosDictionaries: Record<Locale, KudosDictionary> = {
  vn: {
    heroTitle: "Hệ thống ghi nhận và cảm ơn",
    composePlaceholder: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?",
    searchProfilePlaceholder: "Tìm kiếm profile Sunner",
    sectionCaption: "Sun* Annual Awards 2025",
    highlightTitle: "HIGHLIGHT KUDOS",
    spotlightTitle: "SPOTLIGHT BOARD",
    allKudosTitle: "ALL KUDOS",
    hashtagFilter: "Hashtag",
    departmentFilter: "Phòng ban",
    previousSlide: "Kudos trước",
    nextSlide: "Kudos tiếp theo",
    slideStatus: (current, total) => `Kudos ${current} trên ${total}`,
    copyLink: "Copy Link",
    linkCopied: "Link copied — ready to share!",
    viewDetail: "Xem chi tiết",
    like: "Thả tim",
    unlike: "Bỏ thả tim",
    ownKudoLike: "Bạn không thể thả tim cho Kudos của chính mình",
    heartCount: (count) => `${count} lượt thả tim`,
    sentTo: "gửi đến",
    attachedImage: (index) => `Ảnh đính kèm ${index}`,
    emptyKudos: "Hiện tại chưa có Kudos nào.",
    heroTitles,
    stats: {
      kudosReceived: "Số Kudos bạn nhận được:",
      kudosSent: "Số Kudos bạn đã gửi:",
      heartsReceived: "Số tim bạn nhận được:",
      secretBoxOpened: "Số Secret Box bạn đã mở:",
      secretBoxUnopened: "Số Secret Box chưa mở:",
    },
    openSecretBox: "Mở Secret Box",
    giftListTitle: "10 SUNNER NHẬN QUÀ MỚI NHẤT",
    giftReceived: (gift) => `Nhận được ${gift}`,
    noData: "Chưa có dữ liệu",
    spotlightTotal: (total) => `${total} KUDOS`,
    spotlightSearch: "Tìm kiếm",
    spotlightBoardLabel: "Bảng Spotlight người nhận Kudos",
    panZoom: "Pan/Zoom",
    feedReceived: (name) => `${name} đã nhận được một Kudos mới`,
    compose: kudosComposeDictionaries.vn,
  },
  en: {
    heroTitle: "Recognition and appreciation system",
    composePlaceholder: "Who would you like to thank and recognize today?",
    searchProfilePlaceholder: "Search Sunner profiles",
    sectionCaption: "Sun* Annual Awards 2025",
    highlightTitle: "HIGHLIGHT KUDOS",
    spotlightTitle: "SPOTLIGHT BOARD",
    allKudosTitle: "ALL KUDOS",
    hashtagFilter: "Hashtag",
    departmentFilter: "Department",
    previousSlide: "Previous Kudos",
    nextSlide: "Next Kudos",
    slideStatus: (current, total) => `Kudos ${current} of ${total}`,
    copyLink: "Copy Link",
    linkCopied: "Link copied — ready to share!",
    viewDetail: "View details",
    like: "Like",
    unlike: "Unlike",
    ownKudoLike: "You cannot like your own Kudos",
    heartCount: (count) => `${count} hearts`,
    sentTo: "sent to",
    attachedImage: (index) => `Attached image ${index}`,
    emptyKudos: "There are no Kudos yet.",
    heroTitles,
    stats: {
      kudosReceived: "Kudos you received:",
      kudosSent: "Kudos you sent:",
      heartsReceived: "Hearts you received:",
      secretBoxOpened: "Secret Boxes opened:",
      secretBoxUnopened: "Secret Boxes unopened:",
    },
    openSecretBox: "Open Secret Box",
    giftListTitle: "10 SUNNERS WHO LATEST RECEIVED GIFTS",
    giftReceived: (gift) => `Received ${gift}`,
    noData: "No data yet",
    spotlightTotal: (total) => `${total} KUDOS`,
    spotlightSearch: "Search",
    spotlightBoardLabel: "Spotlight board of Kudos recipients",
    panZoom: "Pan/Zoom",
    feedReceived: (name) => `${name} received a new Kudos`,
    compose: kudosComposeDictionaries.en,
  },
};
