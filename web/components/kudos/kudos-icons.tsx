import { Icon, type IconProps } from "@/components/ui/icons";

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.5 3a6.5 6.5 0 0 1 6.5 6.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16a6.5 6.5 0 1 1 0-13Zm0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5Z" />
    </Icon>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10.96 13.15c.41.39.41 1.03 0 1.42-.39.39-1.03.39-1.42 0a5 5 0 0 1 0-7.07l3.54-3.54a5 5 0 0 1 7.07 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a3 3 0 1 0-4.24-4.24l-3.53 3.53a3 3 0 0 0 0 4.24Zm2.82-4.24c.39-.39 1.03-.39 1.42 0a5 5 0 0 1 0 7.07l-3.54 3.54a5 5 0 0 1-7.07-7.07l1.49-1.49c-.01.82.12 1.64.4 2.43l-.47.47a3 3 0 1 0 4.24 4.24l3.53-3.53a3 3 0 0 0 0-4.24c-.41-.39-.41-1.03 0-1.42Z" />
    </Icon>
  );
}

export function OpenGiftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m22.5 10.37-2.74-1.59c.24-.21.47-.48.64-.78a3 3 0 0 0-3.82-4.24l-.87.38-.11-.96a3 3 0 0 0-5.6-1.18c-.17.3-.28.63-.34.95L6.91 1.37a2 2 0 0 0-2.73.73l-1.5 2.6a1 1 0 0 0 .37 1.36L9 9.5H2.5v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.13l.73-1.27a2 2 0 0 0-.73-2.73ZM16.94 6a1 1 0 1 1 .36 1.37A1 1 0 0 1 16.94 6Zm-2.37 2.1 6.93 4-1 1.73-6.93-4 1-1.73ZM11.5 19.5h-7v-8h7v8Zm.34-10.67-6.93-4 1-1.73 6.93 4-1 1.73Zm.27-4.46a1 1 0 1 1 1.36-.37 1 1 0 0 1-1.36.37Zm1.39 15.13v-7.4l7 4.04v3.36h-7Z" />
    </Icon>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 32 32" {...props}>
      <path d="M3.87109 27.306V5.97266L29.2044 16.6393M6.53776 23.306L22.3378 16.6393L6.53776 9.97266V14.6393L14.5378 16.6393L6.53776 18.6393M6.53776 23.306V9.97266V18.6393V23.306Z" />
    </Icon>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 32 32" {...props}>
      <path d="m16.45 28.14-1.93-1.76C7.65 20.16 3.12 16.04 3.12 11c0-4.12 3.22-7.33 7.33-7.33 2.32 0 4.55 1.08 6 2.77 1.45-1.69 3.68-2.77 6-2.77 4.11 0 7.33 3.21 7.33 7.33 0 5.03-4.53 9.15-11.4 15.37l-1.93 1.76Z" />
    </Icon>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 60 60" {...props}>
      <path d="M38.53 41.45 27.08 30l11.45-11.48L35 15 20 30l15 15 3.53-3.55Z" />
    </Icon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 60 60" {...props}>
      <path d="m21.45 41.19 11.45-11.45-11.45-11.47 3.52-3.53 15 15-15 15-3.52-3.55Z" />
    </Icon>
  );
}

export function PanZoomIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 30 30" {...props}>
      <path d="M8 23.75h2a1.25 1.25 0 0 1 0 2.5H5c-.69 0-1.25-.56-1.25-1.25v-5a1.25 1.25 0 0 1 2.5 0v2l3-3a1.25 1.25 0 0 1 1.75 1.75l-3 3ZM23.75 8l-3 3A1.25 1.25 0 0 1 19 9.25l3-3h-2a1.25 1.25 0 0 1 0-2.5h5c.69 0 1.25.56 1.25 1.25v5a1.25 1.25 0 0 1-2.5 0V8Z" />
    </Icon>
  );
}
