import type { Dictionary, Locale } from "./types";

export const dictionaries: Record<Locale, Dictionary> = {
  vn: {
    code: "VN",
    logoAlt: "Sun* Annual Awards 2025",
    languageLabel: "Ngôn ngữ",
    subtitle: "Bắt đầu hành trình của bạn cùng SAA 2025.",
    tagline: "Đăng nhập để khám phá!",
    loginButton: "LOGIN With Google",
    loginError: "Đăng nhập không thành công. Vui lòng thử lại.",
    sessionExpired: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    footer: "Bản quyền thuộc về Sun* © 2025",
  },
  en: {
    code: "EN",
    logoAlt: "Sun* Annual Awards 2025",
    languageLabel: "Language",
    subtitle: "Start your journey with SAA 2025.",
    tagline: "Log in to explore!",
    loginButton: "LOGIN With Google",
    loginError: "Login failed. Please try again.",
    sessionExpired: "Your session has expired. Please log in again.",
    footer: "Copyright © 2025 Sun*",
  },
};
