export type KudoInlineFormat = "bold" | "italic" | "strike";
export type KudoLineFormat = "numbered" | "quote";

export interface TextEdit {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

const INLINE_MARKERS: Record<KudoInlineFormat, string> = { bold: "**", italic: "*", strike: "~~" };
const NUMBERED_PREFIX = /^\d+\. /;
const QUOTE_PREFIX = "> ";

export function toggleInlineFormat(
  value: string,
  start: number,
  end: number,
  format: KudoInlineFormat,
): TextEdit {
  const marker = INLINE_MARKERS[format];
  const size = marker.length;
  const before = value.slice(start - size, start);
  const after = value.slice(end, end + size);
  if (before === marker && after === marker) {
    return {
      value: value.slice(0, start - size) + value.slice(start, end) + value.slice(end + size),
      selectionStart: start - size,
      selectionEnd: end - size,
    };
  }
  return {
    value: value.slice(0, start) + marker + value.slice(start, end) + marker + value.slice(end),
    selectionStart: start + size,
    selectionEnd: end + size,
  };
}

export function toggleLineFormat(value: string, start: number, end: number, format: KudoLineFormat): TextEdit {
  const blockStart = value.lastIndexOf("\n", start - 1) + 1;
  const nextBreak = value.indexOf("\n", end);
  const blockEnd = nextBreak === -1 ? value.length : nextBreak;
  const lines = value.slice(blockStart, blockEnd).split("\n");
  const hasPrefix = (line: string) => (format === "quote" ? line.startsWith(QUOTE_PREFIX) : NUMBERED_PREFIX.test(line));
  const removing = lines.every(hasPrefix);
  const nextLines = lines.map((line, index) => {
    if (removing) return format === "quote" ? line.slice(QUOTE_PREFIX.length) : line.replace(NUMBERED_PREFIX, "");
    return `${format === "quote" ? QUOTE_PREFIX : `${index + 1}. `}${line}`;
  });
  const block = nextLines.join("\n");
  return {
    value: value.slice(0, blockStart) + block + value.slice(blockEnd),
    selectionStart: blockStart,
    selectionEnd: blockStart + block.length,
  };
}

export function isSafeLinkUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function insertLink(value: string, start: number, end: number, url: string): TextEdit {
  const label = value.slice(start, end).replace(/[[\]]/g, "") || url;
  const link = `[${label}](${url})`;
  return {
    value: value.slice(0, start) + link + value.slice(end),
    selectionStart: start + link.length,
    selectionEnd: start + link.length,
  };
}

export function replaceRange(value: string, start: number, end: number, text: string): TextEdit {
  return {
    value: value.slice(0, start) + text + value.slice(end),
    selectionStart: start + text.length,
    selectionEnd: start + text.length,
  };
}
