"use client";

import Image from "next/image";
import Link from "next/link";
import { PenIcon } from "@/components/ui/icons";
import { MENU_ITEM_CLASS, PopoverMenuButton } from "@/components/ui/popover-menu-button";
import { ROUTES } from "@/lib/site-routes";

interface QuickActionWidgetProps {
  label: string;
  writeKudosLabel: string;
  rulesLabel: string;
}

export function QuickActionWidget({ label, writeKudosLabel, rulesLabel }: QuickActionWidgetProps) {
  return (
    <div className="fixed right-4 bottom-6 z-30 sm:right-5 sm:bottom-10">
      <PopoverMenuButton
        label={label}
        buttonClassName="flex h-16 w-[106px] items-center gap-2 rounded-full bg-gold p-4 text-page shadow-gold hover:shadow-gold-strong"
        buttonContent={
          <>
            <PenIcon className="size-6" />
            <span aria-hidden className="text-2xl leading-8 font-bold">
              /
            </span>
            <Image src="/assets/saa/icons/kudos-mark.svg" alt="" aria-hidden width={24} height={24} />
          </>
        }
        panelClassName="right-0 bottom-full mb-2 w-48"
      >
        {(close) => (
          <>
            <Link href={ROUTES.kudos} role="menuitem" onClick={close} className={MENU_ITEM_CLASS}>
              <PenIcon className="size-5 text-gold" />
              {writeKudosLabel}
            </Link>
            <Link href={ROUTES.standards} role="menuitem" onClick={close} className={MENU_ITEM_CLASS}>
              <Image src="/assets/saa/icons/kudos-mark.svg" alt="" aria-hidden width={20} height={20} />
              {rulesLabel}
            </Link>
          </>
        )}
      </PopoverMenuButton>
    </div>
  );
}
