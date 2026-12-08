import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "./icons";

type Variant = "primary" | "outline" | "solid-small" | "text";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "h-[60px] gap-2 rounded-lg bg-gold px-6 py-4 text-lg leading-7 text-page hover:brightness-110 hover:shadow-gold sm:text-[22px]",
  outline:
    "h-[60px] gap-2 rounded-lg border border-lang-border bg-gold/10 px-6 py-4 text-lg leading-7 text-white hover:bg-gold/20 hover:shadow-gold sm:text-[22px]",
  "solid-small":
    "h-14 gap-2 rounded bg-gold p-4 text-base leading-6 tracking-[0.15px] text-page hover:brightness-110 hover:shadow-gold",
  text: "h-14 gap-1 py-4 text-base leading-6 font-medium tracking-[0.15px] text-white hover:text-gold",
};

interface ArrowLinkButtonProps {
  href: string;
  children: ReactNode;
  variant: Variant;
  ariaLabel?: string;
  className?: string;
}

export function ArrowLinkButton({ href, children, variant, ariaLabel, className = "" }: ArrowLinkButtonProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex shrink-0 items-center justify-center font-bold whitespace-nowrap transition-[filter,box-shadow,background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
      <ArrowUpRightIcon className="size-6 shrink-0" />
    </Link>
  );
}
