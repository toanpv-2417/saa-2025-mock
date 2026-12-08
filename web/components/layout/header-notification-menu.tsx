"use client";

import { BellIcon } from "@/components/ui/icons";
import { MENU_ITEM_CLASS, PopoverMenuButton } from "@/components/ui/popover-menu-button";
import type { NotificationItem } from "@/types/saa";

interface HeaderNotificationMenuProps {
  label: string;
  emptyText: string;
  items: NotificationItem[];
}

export function HeaderNotificationMenu({ label, emptyText, items }: HeaderNotificationMenuProps) {
  const hasUnread = items.some((item) => item.unread);
  return (
    <PopoverMenuButton
      label={label}
      buttonClassName="relative flex size-10 items-center justify-center rounded hover:bg-white/[0.08]"
      buttonContent={
        <>
          <BellIcon className="size-6 text-white" />
          {hasUnread && <span aria-hidden className="absolute top-[9px] left-[23px] size-2 rounded-full bg-badge" />}
        </>
      }
      panelClassName="top-full right-0 mt-2 w-72"
    >
      {() =>
        items.length === 0 ? (
          <p className="px-4 py-3 text-sm text-white/80">{emptyText}</p>
        ) : (
          items.map((item) => (
            <p key={item.id} role="menuitem" tabIndex={-1} className={MENU_ITEM_CLASS}>
              {item.unread && <span aria-hidden className="size-2 shrink-0 rounded-full bg-badge" />}
              {item.message}
            </p>
          ))
        )
      }
    </PopoverMenuButton>
  );
}
