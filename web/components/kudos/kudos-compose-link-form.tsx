"use client";

import { useId, useState } from "react";
import type { KudosComposeDictionary } from "@/lib/i18n/kudos-compose-dictionaries";

interface KudosComposeLinkFormProps {
  dict: KudosComposeDictionary;
  isValid: (url: string) => boolean;
  onInsert: (url: string) => void;
  onCancel: () => void;
}

export function KudosComposeLinkForm({ dict, isValid, onInsert, onCancel }: KudosComposeLinkFormProps) {
  const inputId = useId();
  const errorId = useId();
  const [url, setUrl] = useState("https://");
  const [showError, setShowError] = useState(false);

  function submit() {
    const trimmed = url.trim();
    if (!isValid(trimmed)) {
      setShowError(true);
      return;
    }
    onInsert(trimmed);
  }

  return (
    <div className="flex flex-col gap-1 border-x border-lang-border bg-white px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={inputId} className="sr-only">
          {dict.linkUrl}
        </label>
        <input
          id={inputId}
          type="url"
          autoFocus
          value={url}
          aria-invalid={showError}
          aria-describedby={showError ? errorId : undefined}
          onChange={(event) => {
            setUrl(event.target.value);
            setShowError(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              submit();
            } else if (event.key === "Escape") {
              event.preventDefault();
              onCancel();
            }
          }}
          className="h-10 min-w-0 flex-1 rounded border border-lang-border px-3 text-sm leading-5 font-bold text-page focus-visible:outline-2 focus-visible:outline-page"
        />
        <button
          type="button"
          onClick={submit}
          className="h-10 rounded bg-gold px-4 text-sm leading-5 font-bold text-page hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page"
        >
          {dict.insertLink}
        </button>
      </div>
      {showError && (
        <p id={errorId} className="text-sm leading-5 font-bold text-required">
          {dict.invalidLink}
        </p>
      )}
    </div>
  );
}
