"use client";

import Image from "next/image";
import type { KudosComposeDictionary } from "@/lib/i18n/kudos-compose-dictionaries";
import { KUDO_MAX_IMAGES } from "@/lib/kudos/kudo-draft-rules";
import { COMPOSE_OUTLINE_BUTTON_CLASS, ComposeFieldRow, ComposeLabel } from "./kudos-compose-field-row";
import { CloseIcon, PlusIcon } from "./kudos-compose-icons";

interface KudosComposeImageFieldProps {
  dict: KudosComposeDictionary;
  value: string[];
  onAdd: (files: File[]) => void;
  onRemove: (index: number) => void;
}

export function KudosComposeImageField({ dict, value, onAdd, onRemove }: KudosComposeImageFieldProps) {
  return (
    <ComposeFieldRow label={<ComposeLabel>{dict.image}</ComposeLabel>} labelAlign="center">
      {/* mm:I520:11647;520:9896 */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        {value.map((src, index) => (
          <div key={src} className="relative size-16 shrink-0 sm:size-20">
            {/* mm:I520:11647;662:9197 */}
            <Image
              src={src}
              alt={dict.attachedImage(index + 1)}
              width={80}
              height={80}
              unoptimized
              className="size-full rounded border border-gold bg-white object-cover"
            />
            <button
              type="button"
              aria-label={dict.removeImage(index + 1)}
              onClick={() => onRemove(index)}
              className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-badge text-white transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-page"
            >
              <CloseIcon className="size-3.5" />
            </button>
          </div>
        ))}
        {value.length < KUDO_MAX_IMAGES && (
          /* mm:I520:11647;662:9132 */
          <label className={`${COMPOSE_OUTLINE_BUTTON_CLASS} h-12 cursor-pointer px-2 py-1 focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-page`}>
            <input
              type="file"
              accept="image/*"
              multiple
              aria-label={dict.addImage}
              className="sr-only"
              onChange={(event) => {
                const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith("image/"));
                onAdd(files.slice(0, KUDO_MAX_IMAGES - value.length));
                event.target.value = "";
              }}
            />
            <PlusIcon className="size-6 text-lang-border" />
            <span className="flex flex-col">
              <span className="text-base leading-6 font-bold text-page">{dict.image}</span>
              <span className="text-[11px] leading-4 font-bold tracking-[0.5px] text-kudos-muted">{dict.maxFive}</span>
            </span>
          </label>
        )}
      </div>
    </ComposeFieldRow>
  );
}
