"use client";

import Link from "next/link";
import { UserIcon } from "@/components/ui/icons";
import { MENU_ITEM_CLASS, PopoverMenuButton } from "@/components/ui/popover-menu-button";
import { signOut } from "@/lib/auth/sign-out-action";
import { ROUTES } from "@/lib/site-routes";

interface HeaderAccountMenuProps {
  label: string;
  profileLabel: string;
  signOutLabel: string;
}

export function HeaderAccountMenu({ label, profileLabel, signOutLabel }: HeaderAccountMenuProps) {
  return (
    <PopoverMenuButton
      label={label}
      buttonClassName="flex size-10 items-center justify-center rounded border border-lang-border hover:bg-white/[0.08]"
      buttonContent={<UserIcon className="size-6 text-white" />}
      panelClassName="top-full right-0 mt-2 w-44"
    >
      {(close) => (
        <>
          <Link href={ROUTES.home} role="menuitem" onClick={close} className={MENU_ITEM_CLASS}>
            {profileLabel}
          </Link>
          <form action={signOut}>
            <button type="submit" role="menuitem" className={MENU_ITEM_CLASS}>
              {signOutLabel}
            </button>
          </form>
        </>
      )}
    </PopoverMenuButton>
  );
}
