import type { Locale } from "./types";

export interface SiteDictionary {
  logoAlt: string;
  nav: { about: string; awards: string; kudos: string; standards: string };
  mainNavLabel: string;
  footerNavLabel: string;
  openMenu: string;
  notifications: string;
  noNotifications: string;
  account: string;
  profile: string;
  signOut: string;
  quickActions: string;
  writeKudos: string;
  saaRules: string;
  comingSoon: string;
  countdownUnits: { days: string; hours: string; minutes: string };
  timeLabel: string;
  venueLabel: string;
  livestream: string;
  aboutAwards: string;
  aboutKudos: string;
  awardsCaption: string;
  awardsTitle: string;
  awardsPageCaption: string;
  awardsPageTitle: string;
  awardCategoriesLabel: string;
  detail: string;
  quantityLabel: string;
  prizeLabel: string;
  or: string;
  kudosLabel: string;
  prelaunchTitle: string;
  placeholderTitle: string;
  backHome: string;
  copyright: string;
}

export const siteDictionaries: Record<Locale, SiteDictionary> = {
  vn: {
    logoAlt: "Sun* Annual Awards 2025",
    nav: {
      about: "About SAA 2025",
      awards: "Award Information",
      kudos: "Sun* Kudos",
      standards: "Tiêu chuẩn chung",
    },
    mainNavLabel: "Main",
    footerNavLabel: "Footer",
    openMenu: "Mở menu điều hướng",
    notifications: "Thông báo",
    noNotifications: "Không có thông báo mới",
    account: "Tài khoản",
    profile: "Hồ sơ",
    signOut: "Đăng xuất",
    quickActions: "Thao tác nhanh",
    writeKudos: "Viết Kudos",
    saaRules: "Thể lệ SAA",
    comingSoon: "Coming soon",
    countdownUnits: { days: "DAYS", hours: "HOURS", minutes: "MINUTES" },
    timeLabel: "Thời gian:",
    venueLabel: "Địa điểm:",
    livestream: "Tường thuật trực tiếp qua sóng Livestream",
    aboutAwards: "ABOUT AWARDS",
    aboutKudos: "ABOUT KUDOS",
    awardsCaption: "Sun* annual awards 2025",
    awardsTitle: "Hệ thống giải thưởng",
    awardsPageCaption: "Sun* Annual Awards 2025",
    awardsPageTitle: "Hệ thống giải thưởng SAA 2025",
    awardCategoriesLabel: "Hạng mục giải thưởng",
    detail: "Chi tiết",
    quantityLabel: "Số lượng giải thưởng:",
    prizeLabel: "Giá trị giải thưởng:",
    or: "Hoặc",
    kudosLabel: "Phong trào ghi nhận",
    prelaunchTitle: "Sự kiện sẽ bắt đầu sau",
    placeholderTitle: "Trang đang được phát triển",
    backHome: "Về trang chủ",
    copyright: "Bản quyền thuộc về Sun* © 2025",
  },
  en: {
    logoAlt: "Sun* Annual Awards 2025",
    nav: {
      about: "About SAA 2025",
      awards: "Award Information",
      kudos: "Sun* Kudos",
      standards: "General standards",
    },
    mainNavLabel: "Main",
    footerNavLabel: "Footer",
    openMenu: "Open navigation menu",
    notifications: "Notifications",
    noNotifications: "No new notifications",
    account: "Account",
    profile: "Profile",
    signOut: "Sign out",
    quickActions: "Quick actions",
    writeKudos: "Write Kudos",
    saaRules: "SAA rules",
    comingSoon: "Coming soon",
    countdownUnits: { days: "DAYS", hours: "HOURS", minutes: "MINUTES" },
    timeLabel: "Time:",
    venueLabel: "Venue:",
    livestream: "Live broadcast via Livestream",
    aboutAwards: "ABOUT AWARDS",
    aboutKudos: "ABOUT KUDOS",
    awardsCaption: "Sun* annual awards 2025",
    awardsTitle: "Award system",
    awardsPageCaption: "Sun* Annual Awards 2025",
    awardsPageTitle: "SAA 2025 award system",
    awardCategoriesLabel: "Award categories",
    detail: "Details",
    quantityLabel: "Number of awards:",
    prizeLabel: "Prize value:",
    or: "Or",
    kudosLabel: "Recognition movement",
    prelaunchTitle: "Event starts in",
    placeholderTitle: "This page is under construction",
    backHome: "Back to homepage",
    copyright: "Copyright © 2025 Sun*",
  },
};
