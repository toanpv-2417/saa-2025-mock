import type { Locale } from "@/lib/i18n/types";
import type { KudosPromo } from "@/types/saa";

export const kudosPromo: Record<Locale, KudosPromo> = {
  vn: {
    headline: "ĐIỂM MỚI CỦA SAA 2025",
    description:
      "Hoạt động ghi nhận và cảm ơn đồng nghiệp - lần đầu tiên được diễn ra dành cho tất cả Sunner. Hoạt động sẽ được triển khai vào tháng 11/2025, khuyến khích người Sun* chia sẻ những lời ghi nhận, cảm ơn đồng nghiệp trên hệ thống do BTC công bố. Đây sẽ là chất liệu để Hội đồng Heads tham khảo trong quá trình lựa chọn người đạt giải.",
  },
  en: {
    headline: "WHAT'S NEW IN SAA 2025",
    description:
      "A peer recognition and appreciation activity - held for the first time for every Sunner. Launching in November 2025, it encourages Sun* people to share recognition and thanks for their colleagues on the system announced by the Organizing Committee. These messages will serve as reference material for the Heads Council when selecting the award winners.",
  },
};
