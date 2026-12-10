import { Fragment, type ReactNode } from "react";
import { isSafeLinkUrl } from "@/lib/kudos/apply-kudo-text-format";

const INLINE_TOKEN = /(\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g;
const LINK_TOKEN = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

function renderToken(token: string, key: string): ReactNode {
  if (token.startsWith("**")) return <strong key={key}>{token.slice(2, -2)}</strong>;
  if (token.startsWith("~~")) return <s key={key}>{token.slice(2, -2)}</s>;
  const link = LINK_TOKEN.exec(token);
  if (link) {
    const [, label, url] = link;
    if (!isSafeLinkUrl(url)) return label;
    return (
      <a key={key} href={url} target="_blank" rel="noreferrer noopener" className="underline">
        {label}
      </a>
    );
  }
  if (token.startsWith("*")) return <em key={key}>{token.slice(1, -1)}</em>;
  return token;
}

function renderInline(line: string, lineKey: number): ReactNode[] {
  return line.split(INLINE_TOKEN).map((part, index) =>
    index % 2 === 1 ? renderToken(part, `${lineKey}-${index}`) : part,
  );
}

export function KudoFormattedContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <>
      {lines.map((line, index) => {
        const quoted = line.startsWith("> ");
        const body = renderInline(quoted ? line.slice(2) : line, index);
        return (
          <Fragment key={index}>
            {index > 0 && <br />}
            {quoted ? <q className="border-l-2 border-page/40 pl-2 italic before:content-none after:content-none">{body}</q> : body}
          </Fragment>
        );
      })}
    </>
  );
}
