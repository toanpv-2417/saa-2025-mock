"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import type { KudosComposeDictionary } from "@/lib/i18n/kudos-compose-dictionaries";
import {
  insertLink,
  isSafeLinkUrl,
  replaceRange,
  toggleInlineFormat,
  toggleLineFormat,
  type KudoInlineFormat,
  type KudoLineFormat,
  type TextEdit,
} from "@/lib/kudos/apply-kudo-text-format";
import { KUDO_MESSAGE_MAX_LENGTH, findMentionAtCaret, suggestMentions, type MentionMatch } from "@/lib/kudos/kudo-draft-rules";
import { formatHeartCount } from "@/lib/kudos/kudos-board-selectors";
import type { Locale } from "@/lib/i18n/types";
import type { Sunner } from "@/types/kudos";
import { BoldIcon, ItalicIcon, NumberedListIcon, QuoteIcon, StrikethroughIcon } from "./kudos-compose-icons";
import { KudosComposeLinkForm } from "./kudos-compose-link-form";
import { LinkIcon } from "./kudos-icons";

type ToolName = KudoInlineFormat | KudoLineFormat | "link";

const TOOL_CLASS =
  "flex h-10 w-14 shrink-0 items-center justify-center border-r border-lang-border text-page transition-colors duration-200 hover:bg-gold-tint focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-page";

interface KudosComposeMessageEditorProps {
  dict: KudosComposeDictionary;
  locale: Locale;
  mentionCandidates: Sunner[];
  communityStandardsHref: string;
  value: string;
  onChange: (value: string) => void;
}

export function KudosComposeMessageEditor(props: KudosComposeMessageEditorProps) {
  const { dict, locale, mentionCandidates, communityStandardsHref, value, onChange } = props;
  const textareaId = useId();
  const listId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [mention, setMention] = useState<MentionMatch | null>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const suggestions = mention ? suggestMentions(mentionCandidates, mention.query) : [];

  function apply(edit: TextEdit) {
    const next = edit.value.slice(0, KUDO_MESSAGE_MAX_LENGTH);
    onChange(next);
    setMention(null);
    requestAnimationFrame(() => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      textarea.focus();
      textarea.setSelectionRange(Math.min(edit.selectionStart, next.length), Math.min(edit.selectionEnd, next.length));
    });
  }

  function selection(): [number, number] {
    const textarea = textareaRef.current;
    return textarea ? [textarea.selectionStart, textarea.selectionEnd] : [value.length, value.length];
  }

  function pickMention(sunner: Sunner) {
    if (!mention) return;
    const [caret] = selection();
    apply(replaceRange(value, mention.start, caret, `@${sunner.name} `));
  }

  function runTool(tool: ToolName) {
    const [start, end] = selection();
    if (tool === "link") setLinkOpen((open) => !open);
    else if (tool === "numbered" || tool === "quote") apply(toggleLineFormat(value, start, end, tool));
    else apply(toggleInlineFormat(value, start, end, tool));
  }

  const tools: { name: ToolName; label: string; icon: ReactNode }[] = [
    { name: "bold", label: dict.bold, icon: <BoldIcon className="size-6" /> },
    { name: "italic", label: dict.italic, icon: <ItalicIcon className="size-6" /> },
    { name: "strike", label: dict.strike, icon: <StrikethroughIcon className="size-6" /> },
    { name: "numbered", label: dict.numbered, icon: <NumberedListIcon className="size-6" /> },
    { name: "link", label: dict.link, icon: <LinkIcon className="size-6" /> },
    { name: "quote", label: dict.quote, icon: <QuoteIcon className="size-6" /> },
  ];

  return (
    <div className="flex flex-col gap-1">
      <div>
      {/* mm:I520:11647;520:9877 */}
      <div className="flex flex-col rounded-t-lg border border-lang-border sm:flex-row">
        <div role="toolbar" aria-label={dict.toolbar} aria-controls={textareaId} className="flex overflow-x-auto">
          {tools.map((tool) => (
            <button
              key={tool.name}
              type="button"
              aria-label={tool.label}
              title={tool.label}
              aria-expanded={tool.name === "link" ? linkOpen : undefined}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => runTool(tool.name)}
              className={`${TOOL_CLASS} first:rounded-tl-lg`}
            >
              {tool.icon}
            </button>
          ))}
        </div>
        <a
          href={communityStandardsHref}
          className="flex h-10 flex-1 items-center justify-center border-t border-lang-border px-4 text-base leading-6 font-bold tracking-[0.15px] text-kudos-link underline hover:opacity-80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-page sm:border-t-0"
        >
          {dict.communityStandards}
        </a>
      </div>
      {linkOpen && (
        <KudosComposeLinkForm
          dict={dict}
          isValid={isSafeLinkUrl}
          onCancel={() => setLinkOpen(false)}
          onInsert={(url) => {
            setLinkOpen(false);
            apply(insertLink(value, ...selection(), url));
          }}
        />
      )}
      {/* mm:I520:11647;520:9886 */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          id={textareaId}
          aria-label={dict.message}
          aria-required
          aria-autocomplete="list"
          aria-controls={suggestions.length > 0 ? listId : undefined}
          placeholder={dict.messagePlaceholder}
          maxLength={KUDO_MESSAGE_MAX_LENGTH}
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setMention(findMentionAtCaret(event.target.value, event.target.selectionStart));
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && suggestions.length > 0) {
              event.preventDefault();
              setMention(null);
            }
          }}
          onBlur={() => setMention(null)}
          className="block h-[200px] w-full resize-none rounded-b-lg border border-t-0 border-lang-border bg-white px-6 py-4 text-base leading-6 font-bold tracking-[0.15px] text-page placeholder:text-kudos-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-page"
        />
        {suggestions.length > 0 && (
          <ul
            id={listId}
            role="listbox"
            aria-label={dict.mentionHint}
            className="absolute inset-x-6 bottom-4 z-20 max-h-48 overflow-y-auto rounded-lg border border-lang-border bg-white py-1 shadow-lg"
          >
            {suggestions.map((sunner) => (
              <li
                key={sunner.id}
                role="option"
                aria-selected={false}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => pickMention(sunner)}
                className="cursor-pointer px-4 py-2 text-base leading-6 font-bold text-page hover:bg-gold-tint"
              >
                {sunner.name}
              </li>
            ))}
          </ul>
        )}
      </div>
      </div>
      {/* mm:I520:11647;520:9887 */}
      <div className="flex items-start justify-between gap-4 text-sm leading-6 font-bold tracking-[0.5px] sm:text-base">
        <p className="text-page">{dict.mentionHint}</p>
        <p aria-live="polite" className="shrink-0 text-kudos-muted">
          {formatHeartCount(value.length, locale)}/{formatHeartCount(KUDO_MESSAGE_MAX_LENGTH, locale)}
        </p>
      </div>
    </div>
  );
}
