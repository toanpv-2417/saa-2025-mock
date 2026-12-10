import type { GiftRecipient, Kudo, KudosStats, SpotlightFeedItem, Sunner } from "@/types/kudos";

const AVATAR_MALE = "/assets/kudos/avatars/avatar-1.png";
const AVATAR_FEMALE = "/assets/kudos/avatars/avatar-2.png";
const AVATAR_GIFT = "/assets/kudos/avatars/avatar-3.png";
const SAMPLE_IMAGE = "/assets/kudos/sample-image.jpg";

export const ANONYMOUS_AVATAR = AVATAR_GIFT;

export const CURRENT_SUNNER_ID = "sunner-current";

export const sunners: Sunner[] = [
  { id: CURRENT_SUNNER_ID, name: "Huỳnh Dương Xuân Nhật", department: "CEVC1", avatar: AVATAR_MALE, heroTitle: "new" },
  { id: "sunner-xuan", name: "Huỳnh Dương Xuân", department: "CEVC2", avatar: AVATAR_FEMALE, heroTitle: "legend" },
  { id: "sunner-hiep", name: "Đỗ Hoàng Hiệp", department: "CEVC3", avatar: AVATAR_MALE, heroTitle: "rising" },
  { id: "sunner-an", name: "Dương Thúy An", department: "CEVC4", avatar: AVATAR_FEMALE, heroTitle: "super" },
  { id: "sunner-thuy", name: "Mai Phương Thúy", department: "OPDC - HRF", avatar: AVATAR_FEMALE, heroTitle: "rising" },
  { id: "sunner-quy", name: "Nguyễn Văn Quy", department: "STVC - R&D", avatar: AVATAR_MALE, heroTitle: "super" },
  { id: "sunner-trang", name: "Lê Kiều Trang", department: "CEVC2", avatar: AVATAR_FEMALE, heroTitle: "legend" },
  { id: "sunner-chuc", name: "Nguyễn Bá Chức", department: "CEVC1", avatar: AVATAR_MALE, heroTitle: "new" },
  { id: "sunner-linh", name: "Nguyễn Hoàng Linh", department: "CEVC3", avatar: AVATAR_FEMALE, heroTitle: "rising" },
];

export const kudosHashtags: string[] = [
  "Toàn diện",
  "Giỏi chuyên môn",
  "Hiệu suất cao",
  "Truyền cảm hứng",
  "Cống hiến",
  "Aim High",
  "Be Agile",
  "Wasshoi",
  "Hướng mục tiêu",
  "Hướng khách hàng",
  "Chuẩn quy trình",
  "Giải pháp sáng tạo",
  "Quản lý xuất sắc",
];

export const kudosDepartments: string[] = [
  "CTO", "SPD", "FCOV", "CEVC1", "CEVC2", "STVC - R&D", "CEVC2 - CySS", "FCOV - LRM", "CEVC2 - System",
  "OPDC - HRF", "CEVC1 - DSV - UI/UX 1", "CEVC1 - DSV", "CEVEC", "OPDC - HRD - C&C", "STVC", "FCOV - F&A",
  "CEVC1 - DSV - UI/UX 2", "CEVC1 - AIE", "OPDC - HRF - C&B", "FCOV - GA", "FCOV - ISO", "STVC - EE",
  "GEU - HUST", "CEVEC - SAPD", "OPDC - HRF - OD", "CEVEC - GSD", "GEU - TM", "STVC - R&D - DTR",
  "STVC - R&D - DPS", "CEVC3", "STVC - R&D - AIR", "CEVC4", "PAO", "GEU", "GEU - DUT", "OPDC - HRD - L&D",
  "OPDC - HRD - TI", "OPDC - HRF - TA", "GEU - UET", "STVC - R&D - SDX", "OPDC - HRD - HRBP", "PAO - PEC",
  "IAV", "STVC - Infra", "CPV - CGP", "GEU - UIT", "OPDC - HRD", "BDV", "CPV", "PAO - PAO",
];

const THANK_YOU_MESSAGE =
  "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...";

const FIVE_IMAGES = Array.from({ length: 5 }, () => SAMPLE_IMAGE);

function kudo(
  id: string,
  senderId: string,
  receiverId: string,
  createdAt: string,
  hashtags: string[],
  hearts: number,
  images: string[] = FIVE_IMAGES,
): Kudo {
  return { id, senderId, receiverId, createdAt, title: "IDOL GIỚI TRẺ", content: THANK_YOU_MESSAGE, images, hashtags, hearts };
}

export const kudosList: Kudo[] = [
  kudo("1", "sunner-hiep", "sunner-xuan", "2025-10-30T10:00:00", ["Cống hiến", "Truyền cảm hứng", "Aim High", "Wasshoi", "Be Agile", "Toàn diện"], 1000),
  kudo("2", CURRENT_SUNNER_ID, "sunner-an", "2025-10-30T09:30:00", ["Giỏi chuyên môn", "Hiệu suất cao"], 860),
  kudo("3", "sunner-quy", "sunner-thuy", "2025-10-29T16:45:00", ["Truyền cảm hứng", "Hướng khách hàng"], 742),
  kudo("4", "sunner-trang", "sunner-chuc", "2025-10-29T11:15:00", ["Be Agile", "Giải pháp sáng tạo", "Cống hiến"], 615),
  kudo("5", "sunner-linh", "sunner-quy", "2025-10-28T14:20:00", ["Quản lý xuất sắc", "Hướng mục tiêu"], 530),
  kudo("6", "sunner-an", "sunner-trang", "2025-10-28T08:05:00", ["Chuẩn quy trình", "Cống hiến"], 410, FIVE_IMAGES.slice(0, 2)),
  kudo("7", "sunner-chuc", "sunner-hiep", "2025-10-27T17:40:00", ["Wasshoi", "Toàn diện"], 128, []),
  kudo("8", "sunner-thuy", CURRENT_SUNNER_ID, "2025-10-27T09:10:00", ["Aim High", "Hiệu suất cao"], 64),
];

export const kudosStats: KudosStats = {
  kudosReceived: 25,
  kudosSent: 25,
  heartsReceived: 25,
  heartMultiplier: 2,
  secretBoxOpened: 25,
  secretBoxUnopened: 25,
};

const GIFT_RECIPIENT_NAMES = [
  "Huỳnh Dương Xuân", "Đỗ Hoàng Hiệp", "Dương Thúy An", "Mai Phương Thúy", "Nguyễn Văn Quy",
  "Lê Kiều Trang", "Nguyễn Bá Chức", "Nguyễn Hoàng Linh", "Huỳnh Dương Xuân Nhật", "Huỳnh Dương Xuân",
];

export const giftRecipients: GiftRecipient[] = GIFT_RECIPIENT_NAMES.map((name, index) => ({
  id: `gift-${index + 1}`,
  sunner: { ...(sunners.find((s) => s.name === name) ?? sunners[1]), avatar: AVATAR_GIFT },
  gift: "1 áo phông SAA",
}));

export const SPOTLIGHT_TOTAL_KUDOS = 388;

export const spotlightFeed: SpotlightFeedItem[] = Array.from({ length: 6 }, (_, index) => ({
  id: `feed-${index + 1}`,
  time: "08:30PM",
  receiverName: "Nguyễn Bá Chức",
}));
