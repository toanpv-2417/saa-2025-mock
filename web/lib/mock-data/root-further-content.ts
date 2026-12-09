import type { Locale } from "@/lib/i18n/types";
import type { RootFurtherContent } from "@/types/saa";
import { rootFurtherContentEn } from "./root-further-content-en";
import { rootFurtherContentVn } from "./root-further-content-vn";

export const rootFurtherContent: Record<Locale, RootFurtherContent> = {
  vn: rootFurtherContentVn,
  en: rootFurtherContentEn,
};
