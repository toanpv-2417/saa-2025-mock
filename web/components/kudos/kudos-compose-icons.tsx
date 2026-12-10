import { Icon, type IconProps } from "@/components/ui/icons";

export function BoldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.5 15.5H10v-3h3.5a1.5 1.5 0 0 1 0 3ZM10 6.5h3a1.5 1.5 0 0 1 0 3h-3m5.6 1.29c.97-.68 1.65-1.79 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.1 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42Z" />
    </Icon>
  );
}

export function ItalicIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4h-8Z" />
    </Icon>
  );
}

export function StrikethroughIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.63 9.38c-1.2-2.3.5-5 2.9-5.5 3.1-1 7.6.4 7.5 4.2h-3c0-.3-.1-.6-.1-.8-.2-.6-.6-.9-1.2-1.1-.8-.3-2.1-.2-2.8.3-1.5 1.3-.1 2.6 1.5 3.1h-4.6c-.1-.1-.1-.2-.2-.2Zm13.8 3.2v-2h-18v2h9.6c.2.1.4.1.6.2.6.3 1.1.5 1.3 1.1.1.4.2.9 0 1.3-.2.5-.6.7-1.1.9-1.8.5-4-.2-3.9-2.4h-3c-.1 2.6 2.1 4.4 4.5 4.7 3.8.8 8.3-1.6 6.3-5.9l3.7.1Z" />
    </Icon>
  );
}

export function NumberedListIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 13v-2h14v2H7Zm0 6v-2h14v2H7ZM7 7V5h14v2H7ZM3 8V5H2V4h2v4H3Zm-1 9v-1h3v4H2v-1h2v-.5H3v-1h1V17H2Zm2.25-7a.75.75 0 0 1 .54 1.27L3.12 13H5v1H2v-.92L4 11H2v-1h2.25Z" />
    </Icon>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13 6v8h1.88l-2 4h5.74L21 13.24V6m-6 2h4v4.76L17.38 16h-1.26l2-4H15M3 6v8h1.88l-2 4h5.74L11 13.24V6M5 8h4v4.76L7.38 16H6.12l2-4H5V8Z" />
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m13.48 12.1 5.54 5.54v1.46h-1.46l-5.54-5.54-5.54 5.54H5.02v-1.46l5.54-5.54-5.54-5.54V5.1h1.46l5.54 5.54 5.54-5.54h1.46v1.46l-5.54 5.54Z" />
    </Icon>
  );
}
