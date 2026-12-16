"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

interface SiteNavLinkProps {
  href: string;
  children: ReactNode;
  size: "sm" | "md";
  onNavigate?: () => void;
}

const SIZE_CLASSES = {
  sm: "text-sm leading-5 tracking-[0.1px]",
  md: "text-base leading-6 tracking-[0.15px]",
};

function NavPendingHint() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      data-pending={pending || undefined}
      className={`pointer-events-none absolute inset-x-4 bottom-1 h-0.5 rounded bg-gold transition-opacity duration-200 ${
        pending ? "animate-pulse opacity-100" : "opacity-0"
      }`}
    />
  );
}

export function SiteNavLink({ href, children, size, onNavigate }: SiteNavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    if (!active) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={handleClick}
      className={`relative inline-flex items-center p-4 font-bold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${SIZE_CLASSES[size]} ${
        active
          ? "border-b border-gold text-gold text-shadow-gold"
          : "rounded text-white hover:bg-gold/10 hover:text-shadow-gold"
      }`}
    >
      {children}
      <NavPendingHint />
    </Link>
  );
}
