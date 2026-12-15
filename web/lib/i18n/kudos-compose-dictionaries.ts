import type { Locale } from "./types";

export interface KudosComposeDictionary {
  dialogTitle: string;
  recipient: string;
  recipientPlaceholder: string;
  noRecipient: string;
  title: string;
  titlePlaceholder: string;
  titleHint: string;
  message: string;
  messagePlaceholder: string;
  mentionHint: string;
  toolbar: string;
  bold: string;
  italic: string;
  strike: string;
  numbered: string;
  link: string;
  quote: string;
  linkUrl: string;
  insertLink: string;
  invalidLink: string;
  communityStandards: string;
  hashtag: string;
  addHashtag: string;
  hashtagSearch: string;
  selectedHashtags: string;
  removeHashtag: (tag: string) => string;
  image: string;
  addImage: string;
  maxFive: string;
  attachedImage: (index: number) => string;
  removeImage: (index: number) => string;
  anonymous: string;
  anonymousName: string;
  anonymousNamePlaceholder: string;
  incomplete: string;
  submitError: string;
  cancel: string;
  send: string;
  sending: string;
  success: string;
}

export const kudosComposeDictionaries: Record<Locale, KudosComposeDictionary> = {
  vn: {
    dialogTitle: "Gửi lời cám ơn và ghi nhận đến đồng đội",
    recipient: "Người nhận",
    recipientPlaceholder: "Tìm kiếm",
    noRecipient: "Không tìm thấy Sunner phù hợp",
    title: "Danh hiệu",
    titlePlaceholder: "Dành tặng một danh hiệu cho đồng đội",
    titleHint: "Ví dụ: Người truyền động lực cho tôi.\nDanh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn.",
    message: "Lời cảm ơn",
    messagePlaceholder: "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!",
    mentionHint: "Bạn có thể “@ + tên” để nhắc tới đồng nghiệp khác",
    toolbar: "Định dạng văn bản",
    bold: "In đậm",
    italic: "In nghiêng",
    strike: "Gạch ngang",
    numbered: "Danh sách đánh số",
    link: "Chèn liên kết",
    quote: "Trích dẫn",
    linkUrl: "Địa chỉ liên kết",
    insertLink: "Chèn",
    invalidLink: "Liên kết phải bắt đầu bằng http:// hoặc https://",
    communityStandards: "Tiêu chuẩn cộng đồng",
    hashtag: "Hashtag",
    addHashtag: "Thêm Hashtag",
    hashtagSearch: "Tìm hoặc tạo hashtag",
    selectedHashtags: "Hashtag đã chọn",
    removeHashtag: (tag) => `Xóa hashtag ${tag}`,
    image: "Image",
    addImage: "Thêm ảnh",
    maxFive: "Tối đa 5",
    attachedImage: (index) => `Ảnh đính kèm ${index}`,
    removeImage: (index) => `Xóa ảnh ${index}`,
    anonymous: "Gửi lời cám ơn và ghi nhận ẩn danh",
    anonymousName: "Nickname ẩn danh",
    anonymousNamePlaceholder: "Nhập nickname",
    incomplete: "Bạn cần điền đủ Người nhận, Danh hiệu, Lời nhắn gửi và Hashtag để gửi Kudos!",
    submitError: "Gửi Kudos không thành công. Vui lòng thử lại!",
    cancel: "Hủy",
    send: "Gửi",
    sending: "Đang gửi…",
    success: "Gửi Kudos thành công!",
  },
  en: {
    dialogTitle: "Send thanks and recognition to your teammate",
    recipient: "Recipient",
    recipientPlaceholder: "Search",
    noRecipient: "No matching Sunner",
    title: "Title",
    titlePlaceholder: "Give your teammate a title",
    titleHint: "Example: The one who motivates me.\nThe title is shown as the heading of your Kudos.",
    message: "Thank-you message",
    messagePlaceholder: "Write your thanks and recognition to your teammate here!",
    mentionHint: "Type “@ + name” to mention another colleague",
    toolbar: "Text formatting",
    bold: "Bold",
    italic: "Italic",
    strike: "Strikethrough",
    numbered: "Numbered list",
    link: "Insert link",
    quote: "Quote",
    linkUrl: "Link URL",
    insertLink: "Insert",
    invalidLink: "The link must start with http:// or https://",
    communityStandards: "Community standards",
    hashtag: "Hashtag",
    addHashtag: "Add Hashtag",
    hashtagSearch: "Search or create a hashtag",
    selectedHashtags: "Selected hashtags",
    removeHashtag: (tag) => `Remove hashtag ${tag}`,
    image: "Image",
    addImage: "Add image",
    maxFive: "Up to 5",
    attachedImage: (index) => `Attached image ${index}`,
    removeImage: (index) => `Remove image ${index}`,
    anonymous: "Send thanks and recognition anonymously",
    anonymousName: "Anonymous nickname",
    anonymousNamePlaceholder: "Enter a nickname",
    incomplete: "Please fill in Recipient, Title, Message and Hashtag to send your Kudos!",
    submitError: "Could not send your Kudos. Please try again!",
    cancel: "Cancel",
    send: "Send",
    sending: "Sending…",
    success: "Kudos sent successfully!",
  },
};
