import type { Locale } from "@/lib/i18n/types";
import type { NotificationItem } from "@/types/saa";

export const notifications: Record<Locale, NotificationItem[]> = {
  vn: [
    { id: "n1", message: "Bạn vừa nhận được 1 lời cảm ơn trên Sun* Kudos.", unread: true },
    { id: "n2", message: "Thể lệ SAA 2025 đã được cập nhật.", unread: false },
  ],
  en: [
    { id: "n1", message: "You just received a thank-you message on Sun* Kudos.", unread: true },
    { id: "n2", message: "The SAA 2025 rules have been updated.", unread: false },
  ],
};
