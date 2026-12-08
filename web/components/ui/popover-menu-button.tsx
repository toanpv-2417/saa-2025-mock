"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { useDismissOnOutside } from "@/lib/hooks/use-dismiss-on-outside";

interface PopoverMenuButtonProps {
  label: string;
  buttonClassName: string;
  buttonContent: ReactNode;
  panelClassName: string;
  className?: string;
  children: (close: () => void) => ReactNode;
}

export function PopoverMenuButton({
  label,
  buttonClassName,
  buttonContent,
  panelClassName,
  className = "",
  children,
}: PopoverMenuButtonProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismissOnOutside(open, rootRef, close);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${buttonClassName}`}
      >
        {buttonContent}
      </button>
      {open && (
        <div
          role="menu"
          aria-label={label}
          className={`absolute z-30 rounded border border-lang-border bg-page p-1 ${panelClassName}`}
        >
          {children(close)}
        </div>
      )}
    </div>
  );
}

export const MENU_ITEM_CLASS =
  "flex min-h-12 w-full items-center gap-2 rounded px-4 py-3 text-left text-sm leading-5 font-bold tracking-[0.1px] text-white transition-colors duration-200 hover:bg-gold/10 focus-visible:bg-gold/10 focus-visible:outline-none";
