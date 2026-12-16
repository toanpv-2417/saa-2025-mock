"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { UserIcon } from "@/components/ui/icons";
import { MENU_ITEM_CLASS, PopoverMenuButton } from "@/components/ui/popover-menu-button";
import { signOut } from "@/lib/auth/sign-out-action";
import { ROUTES } from "@/lib/site-routes";
import type { SessionUser } from "@/types/auth";

interface HeaderAccountMenuProps {
  user: SessionUser;
  label: string;
  profileLabel: string;
  signOutLabel: string;
}

export function HeaderAccountMenu({ user, label, profileLabel, signOutLabel }: HeaderAccountMenuProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const showAvatar = Boolean(user.avatarUrl) && !avatarFailed;
  const displayName = user.name ?? user.email;

  return (
    <PopoverMenuButton
      label={label}
      buttonClassName="flex size-10 items-center justify-center overflow-hidden rounded border border-lang-border hover:bg-white/[0.08]"
      buttonContent={
        showAvatar ? (
          <Image
            src={user.avatarUrl!}
            alt={displayName ?? ""}
            width={40}
            height={40}
            unoptimized
            referrerPolicy="no-referrer"
            onError={() => setAvatarFailed(true)}
            className="size-full object-cover"
          />
        ) : (
          <UserIcon className="size-6 text-white" />
        )
      }
      panelClassName="top-full right-0 mt-2 w-60"
    >
      {(close) => (
        <>
          {displayName && (
            <div className="border-b border-lang-border px-4 py-3">
              <p className="truncate text-sm leading-5 font-bold text-white">{displayName}</p>
              {user.name && user.email && <p className="truncate text-xs leading-4 text-white/70">{user.email}</p>}
            </div>
          )}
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
