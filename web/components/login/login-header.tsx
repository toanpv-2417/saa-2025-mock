import Image from "next/image";
import { LanguageSwitcherDropdown } from "@/components/ui/language-switcher-dropdown";
import type { Dictionary, Locale } from "@/lib/i18n/types";

interface LoginHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function LoginHeader({ locale, dict }: LoginHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-20 items-center justify-between bg-header px-4 py-3 md:px-12 lg:px-36">
      <Image
        src="/login/logo.png"
        alt={dict.logoAlt}
        width={52}
        height={48}
        priority
      />
      <LanguageSwitcherDropdown current={locale} label={dict.languageLabel} />
    </header>
  );
}
