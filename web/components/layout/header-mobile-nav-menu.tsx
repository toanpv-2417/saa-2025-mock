"use client";

import { MenuIcon } from "@/components/ui/icons";
import { PopoverMenuButton } from "@/components/ui/popover-menu-button";
import { SiteNavLink } from "@/components/ui/site-nav-link";

interface HeaderMobileNavMenuProps {
  label: string;
  links: { href: string; label: string }[];
}

export function HeaderMobileNavMenu({ label, links }: HeaderMobileNavMenuProps) {
  return (
    <PopoverMenuButton
      label={label}
      className="lg:hidden"
      buttonClassName="flex size-10 items-center justify-center rounded hover:bg-white/[0.08]"
      buttonContent={<MenuIcon className="size-6 text-white" />}
      panelClassName="top-full left-0 mt-2 flex w-56 flex-col"
    >
      {(close) =>
        links.map((link) => (
          <SiteNavLink key={link.href} href={link.href} size="sm" onNavigate={close}>
            {link.label}
          </SiteNavLink>
        ))
      }
    </PopoverMenuButton>
  );
}
