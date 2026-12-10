"use client";

import Image from "next/image";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { useDismissOnOutside } from "@/lib/hooks/use-dismiss-on-outside";
import type { KudosComposeDictionary } from "@/lib/i18n/kudos-compose-dictionaries";
import { matchesName } from "@/lib/kudos/kudo-draft-rules";
import type { Sunner } from "@/types/kudos";
import { COMPOSE_INPUT_CLASS, ComposeFieldRow, ComposeLabel } from "./kudos-compose-field-row";

interface KudosComposeRecipientFieldProps {
  dict: KudosComposeDictionary;
  recipients: Sunner[];
  value: string | null;
  onChange: (receiverId: string | null) => void;
}

export function KudosComposeRecipientField({ dict, recipients, value, onChange }: KudosComposeRecipientFieldProps) {
  const inputId = useId();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(() => recipients.find((sunner) => sunner.id === value)?.name ?? "");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  useDismissOnOutside(open, rootRef, close);

  const selected = recipients.find((sunner) => sunner.id === value);
  const options = useMemo(
    () => (selected && query === selected.name ? recipients : recipients.filter((s) => matchesName(s.name, query))),
    [recipients, query, selected],
  );

  function choose(sunner: Sunner) {
    onChange(sunner.id);
    setQuery(sunner.name);
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (options.length ? (index + step + options.length) % options.length : 0));
    } else if (event.key === "Enter" && open && options[activeIndex]) {
      event.preventDefault();
      choose(options[activeIndex]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <ComposeFieldRow label={<ComposeLabel htmlFor={inputId} required>{dict.recipient}</ComposeLabel>}>
      {/* mm:I520:11647;520:9873 */}
      <div ref={rootRef} className="relative">
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-required
          aria-activedescendant={open && options[activeIndex] ? `${listId}-${options[activeIndex].id}` : undefined}
          autoComplete="off"
          placeholder={dict.recipientPlaceholder}
          value={query}
          onClick={() => setOpen(true)}
          onBlur={close}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
            if (value) onChange(null);
          }}
          onKeyDown={onKeyDown}
          className={`${COMPOSE_INPUT_CLASS} pr-14`}
        />
        <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-4 right-6 size-6 text-page" />
        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-label={dict.recipient}
            className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-lg border border-lang-border bg-white py-1 shadow-lg"
          >
            {options.length === 0 && (
              <li className="px-6 py-3 text-sm leading-5 font-bold text-kudos-muted">{dict.noRecipient}</li>
            )}
            {options.map((sunner, index) => (
              <li
                key={sunner.id}
                id={`${listId}-${sunner.id}`}
                role="option"
                aria-label={sunner.name}
                aria-selected={sunner.id === value}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(sunner)}
                className={`flex cursor-pointer items-center gap-3 px-4 py-2 text-base leading-6 font-bold text-page ${index === activeIndex ? "bg-gold-tint" : ""} hover:bg-gold-tint`}
              >
                <Image src={sunner.avatar} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
                <span className="min-w-0 flex-1 truncate">{sunner.name}</span>
                <span className="shrink-0 text-sm leading-5 text-kudos-muted">{sunner.department}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ComposeFieldRow>
  );
}
