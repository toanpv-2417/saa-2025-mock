import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.5 18.31 5.69 15.5l6.37-6.38H7.11V5.69h11.2v11.2h-3.42v-4.95L8.5 18.31Z" />
    </Icon>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21 19v1H3v-1l2-2v-6c0-3.1 2.03-5.83 5-6.71V4a2 2 0 1 1 4 0v.29c2.97.88 5 3.61 5 6.71v6l2 2Zm-7 2a2 2 0 1 1-4 0" />
    </Icon>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4Z" />
    </Icon>
  );
}

export function PenIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20.81 6.73c.39-.39.39-1.04 0-1.41l-2.34-2.34a.99.99 0 0 0-1.41 0l-1.84 1.83 3.75 3.75M3.1 16.94v3.75h3.75L17.91 9.62l-3.75-3.75L3.1 16.94Z" />
    </Icon>
  );
}

export function DiamondIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16 9h3l-5 7m-4-7h4l-2 8M5 9h3l2 7m5-12h2l2 3h-3m-5-3h2l1 3h-4M7 4h2L8 7H5m1-5L2 8l10 14L22 8l-4-6H6Z" />
    </Icon>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 2a10 10 0 1 0 10 10c0-1.16-.21-2.31-.61-3.39l-1.6 1.6c.14.59.21 1.19.21 1.79a8 8 0 1 1-8-8c.6 0 1.2.07 1.79.21l1.61-1.61A10.3 10.3 0 0 0 12 2Zm7 0-4 4v1.5l-2.55 2.55C12.3 10 12.15 10 12 10a2 2 0 1 0 2 2c0-.15 0-.3-.05-.45L16.5 9H18l4-4h-3V2Zm-7 4a6 6 0 1 0 6 6h-2a4 4 0 1 1-4-4V6Z" />
    </Icon>
  );
}

export function LicenseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 10a3.04 3.04 0 0 1 3-3 3.04 3.04 0 0 1 3 3 3.04 3.04 0 0 1-3 3 3.04 3.04 0 0 1-3-3Zm3 9 4 1v-3.08A7.4 7.4 0 0 1 12 18a7.4 7.4 0 0 1-4-1.08V20m4-16a5.8 5.8 0 0 0-4.24 1.74A5.8 5.8 0 0 0 6 10a5.8 5.8 0 0 0 1.76 4.23A5.8 5.8 0 0 0 12 16a5.8 5.8 0 0 0 4.24-1.77A5.8 5.8 0 0 0 18 10a5.8 5.8 0 0 0-1.76-4.26A5.8 5.8 0 0 0 12 4Zm8 6a8.9 8.9 0 0 1-.57 2.8A8.2 8.2 0 0 1 18 15.28V23l-6-2-6 2v-7.72A7.8 7.8 0 0 1 4 10a7.8 7.8 0 0 1 2.33-5.64A7.8 7.8 0 0 1 12 2a7.8 7.8 0 0 1 5.67 2.36A7.8 7.8 0 0 1 20 10Z" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m7 10 5 5 5-5H7Z" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
    </Icon>
  );
}
