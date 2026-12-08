"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { useDismissOnOutside } from "@/lib/hooks/use-dismiss-on-outside";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { setLocaleCookie } from "@/lib/i18n/set-locale-cookie";
import { LOCALES, type Locale } from "@/lib/i18n/types";

interface LanguageSwitcherDropdownProps {
  current: Locale;
  label: string;
}

function Flag({ locale }: { locale: Locale }) {
  return (
    <Image src={`/login/flag-${locale}.svg`} alt="" aria-hidden width={24} height={24} />
  );
}

export function LanguageSwitcherDropdown({ current, label }: LanguageSwitcherDropdownProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useDismissOnOutside(open, rootRef, close);

  function select(locale: Locale) {
    setLocaleCookie(locale);
    setOpen(false);
    router.refresh();
  }

  const itemClass =
    "flex h-14 items-center gap-1 rounded px-4 text-base leading-6 font-bold tracking-[0.15px] text-white transition-colors duration-200 hover:bg-gold/10 focus-visible:bg-gold/10 focus-visible:outline-none";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${dictionaries[current].code}`}
        onClick={() => setOpen((value) => !value)}
        className={`${itemClass} w-[108px] justify-between gap-0 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
      >
        <span className="flex items-center gap-1">
          <Flag locale={current} />
          {dictionaries[current].code}
        </span>
        <Image src="/login/down.svg" alt="" aria-hidden width={24} height={24} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 mt-1 w-[108px] rounded border border-lang-border bg-page p-1"
        >
          {LOCALES.map((locale) => (
            <button
              key={locale}
              type="button"
              role="menuitem"
              onClick={() => select(locale)}
              className={`${itemClass} w-full`}
            >
              <Flag locale={locale} />
              {dictionaries[locale].code}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
