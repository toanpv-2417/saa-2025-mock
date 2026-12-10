"use client";

import { useCallback, useId, useRef, useState } from "react";
import { useDismissOnOutside } from "@/lib/hooks/use-dismiss-on-outside";
import type { KudosComposeDictionary } from "@/lib/i18n/kudos-compose-dictionaries";
import { KUDO_MAX_HASHTAGS, addHashtag, matchesName, normalizeHashtag } from "@/lib/kudos/kudo-draft-rules";
import { COMPOSE_OUTLINE_BUTTON_CLASS, ComposeFieldRow, ComposeLabel } from "./kudos-compose-field-row";
import { CloseIcon, PlusIcon } from "./kudos-compose-icons";

interface KudosComposeHashtagFieldProps {
  dict: KudosComposeDictionary;
  options: string[];
  value: string[];
  onChange: (hashtags: string[]) => void;
}

export function KudosComposeHashtagField({ dict, options, value, onChange }: KudosComposeHashtagFieldProps) {
  const labelId = useId();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const close = useCallback(() => setOpen(false), []);
  useDismissOnOutside(open, rootRef, close);

  const chosen = new Set(value.map((tag) => tag.toLowerCase()));
  const available = options.filter((tag) => !chosen.has(tag.toLowerCase()) && matchesName(tag, normalizeHashtag(query)));

  function add(tag: string) {
    onChange(addHashtag(value, tag));
    setQuery("");
    setOpen(false);
  }

  return (
    <ComposeFieldRow label={<ComposeLabel id={labelId} required>{dict.hashtag}</ComposeLabel>} labelAlign="top">
      {/* mm:I520:11647;662:8595 */}
      <div ref={rootRef} className="relative flex flex-wrap items-center gap-2">
        {value.length > 0 && (
          <ul aria-label={dict.selectedHashtags} className="contents">
            {value.map((tag) => (
              <li key={tag} className="flex h-12 items-center gap-2 rounded-lg border border-lang-border bg-white py-2 pr-2 pl-4">
                <span className="text-sm leading-5 font-medium tracking-[0.1px] text-page">#{tag}</span>
                <button
                  type="button"
                  aria-label={dict.removeHashtag(tag)}
                  onClick={() => onChange(value.filter((item) => item !== tag))}
                  className="rounded text-page hover:bg-gold-tint focus-visible:outline-2 focus-visible:outline-page"
                >
                  <CloseIcon className="size-6" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {value.length < KUDO_MAX_HASHTAGS && (
          <button
            type="button"
            aria-label={dict.addHashtag}
            aria-describedby={labelId}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            className={`${COMPOSE_OUTLINE_BUTTON_CLASS} h-12 px-2 py-1`}
          >
            <PlusIcon className="size-6 text-lang-border" />
            <span className="flex flex-col">
              <span className="text-base leading-6 font-bold text-page">{dict.hashtag}</span>
              <span className="text-[11px] leading-4 font-bold tracking-[0.5px] text-kudos-muted">{dict.maxFive}</span>
            </span>
          </button>
        )}
        {open && (
          <div className="absolute top-full left-0 z-20 mt-1 w-full max-w-80 rounded-lg border border-lang-border bg-white p-2 shadow-lg">
            <input
              type="text"
              role="combobox"
              aria-label={dict.hashtagSearch}
              aria-expanded
              aria-controls={listId}
              autoFocus
              placeholder={dict.hashtagSearch}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  if (normalizeHashtag(query)) add(query);
                } else if (event.key === "Escape") {
                  event.preventDefault();
                  setOpen(false);
                }
              }}
              className="h-10 w-full rounded border border-lang-border px-3 text-sm leading-5 font-bold text-page focus-visible:outline-2 focus-visible:outline-page"
            />
            <ul id={listId} role="listbox" aria-label={dict.hashtag} className="mt-1 max-h-52 overflow-y-auto">
              {available.map((tag) => (
                <li
                  key={tag}
                  role="option"
                  aria-selected={false}
                  onClick={() => add(tag)}
                  className="cursor-pointer rounded px-3 py-2 text-sm leading-5 font-bold text-page hover:bg-gold-tint"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </ComposeFieldRow>
  );
}
