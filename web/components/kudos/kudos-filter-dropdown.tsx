"use client";

import { useCallback, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { useDismissOnOutside } from "@/lib/hooks/use-dismiss-on-outside";

interface KudosFilterDropdownProps {
  label: string;
  options: string[];
  value: string | null;
  formatOption?: (option: string) => string;
  onChange: (value: string | null) => void;
}

export function KudosFilterDropdown({
  label,
  options,
  value,
  formatOption = (option) => option,
  onChange,
}: KudosFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismissOnOutside(open, rootRef, close);

  function select(option: string) {
    onChange(option === value ? null : option);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={value ? `${label}: ${formatOption(value)}` : label}
        onClick={() => setOpen((previous) => !previous)}
        className={`flex h-12 max-w-56 items-center gap-2 rounded border bg-gold-tint px-3 text-sm leading-6 font-bold tracking-[0.15px] text-white transition-colors duration-200 hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-14 sm:px-4 sm:text-base ${value ? "border-gold text-gold" : "border-lang-border"}`}
      >
        <span className="truncate">{value ? formatOption(value) : label}</span>
        <ChevronDownIcon className={`size-6 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="absolute top-full right-0 z-20 mt-1 flex max-h-[348px] min-w-full flex-col overflow-y-auto rounded-lg border border-lang-border bg-kudos-panel p-1.5"
        >
          {options.map((option) => {
            const selected = option === value;
            return (
              <button
                key={option}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => select(option)}
                className={`flex h-14 shrink-0 items-center rounded px-4 text-left text-base leading-6 font-bold tracking-[0.15px] whitespace-nowrap text-white transition-colors duration-200 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none ${selected ? "bg-white/10 text-shadow-gold" : ""}`}
              >
                {formatOption(option)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
