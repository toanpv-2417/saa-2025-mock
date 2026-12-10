"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  EMPTY_KUDO_DRAFT,
  KUDO_MAX_IMAGES,
  KUDO_NICKNAME_MAX_LENGTH,
  KUDO_TITLE_MAX_LENGTH,
  isKudoDraftComplete,
  toNewKudoInput,
  type KudoDraft,
} from "@/lib/kudos/kudo-draft-rules";
import { createKudo, getKudoRecipients } from "@/lib/services/kudos-compose-service";
import { ROUTES } from "@/lib/site-routes";
import { useKudosBoard } from "./kudos-board-provider";
import { COMPOSE_INPUT_CLASS, ComposeFieldRow, ComposeLabel } from "./kudos-compose-field-row";
import { KudosComposeHashtagField } from "./kudos-compose-hashtag-field";
import { CloseIcon } from "./kudos-compose-icons";
import { KudosComposeImageField } from "./kudos-compose-image-field";
import { KudosComposeMessageEditor } from "./kudos-compose-message-editor";
import { KudosComposeRecipientField } from "./kudos-compose-recipient-field";
import { SendIcon } from "./kudos-icons";

type SubmitStatus = "idle" | "submitting" | "error";

interface KudosComposeDialogProps {
  hashtagOptions: string[];
  onClose: () => void;
}

export function KudosComposeDialog({ hashtagOptions, onClose }: KudosComposeDialogProps) {
  const { locale, dict, currentUserId, addKudo, showToast } = useKudosBoard();
  const t = dict.compose;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const kudoTitleId = useId();
  const nicknameId = useId();
  const [draft, setDraft] = useState<KudoDraft>(EMPTY_KUDO_DRAFT);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const imagesRef = useRef<string[]>([]);
  const submittedRef = useRef(false);
  const recipients = useMemo(() => getKudoRecipients(currentUserId), [currentUserId]);
  const complete = isKudoDraftComplete(draft);
  const submitting = status === "submitting";

  useEffect(() => {
    imagesRef.current = draft.images;
  }, [draft.images]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      if (!submittedRef.current) imagesRef.current.forEach((src) => URL.revokeObjectURL(src));
    };
  }, []);

  function update(patch: Partial<KudoDraft>) {
    setDraft((previous) => ({ ...previous, ...patch }));
    setTouched(true);
    if (status === "error") setStatus("idle");
  }

  function addImages(files: File[]) {
    const urls = files.map((file) => URL.createObjectURL(file));
    update({ images: [...draft.images, ...urls].slice(0, KUDO_MAX_IMAGES) });
  }

  function removeImage(index: number) {
    URL.revokeObjectURL(draft.images[index]);
    update({ images: draft.images.filter((_, position) => position !== index) });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete || submitting) return;
    setStatus("submitting");
    try {
      const kudo = await createKudo(toNewKudoInput(draft), currentUserId);
      submittedRef.current = true;
      addKudo(kudo);
      showToast(t.success);
      onClose();
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!submitting) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[752px] overflow-y-auto overscroll-contain rounded-3xl bg-kudos-card p-0 text-page backdrop:bg-black/60 motion-safe:animate-[kudos-dialog-in_200ms_ease-out]"
    >
      {/* mm:520:11647 */}
      <form noValidate onSubmit={submit} className="flex flex-col gap-6 px-4 py-6 sm:gap-8 sm:p-10">
        {/* mm:I520:11647;520:9870 */}
        <h2 id={titleId} className="text-center text-2xl leading-8 font-bold sm:text-[32px] sm:leading-10">
          {t.dialogTitle}
        </h2>
        <KudosComposeRecipientField
          dict={t}
          recipients={recipients}
          value={draft.receiverId}
          onChange={(receiverId) => update({ receiverId })}
        />
        {/* mm:I520:11647;1688:10448 */}
        <ComposeFieldRow label={<ComposeLabel htmlFor={kudoTitleId} required>{t.title}</ComposeLabel>}>
          <input
            id={kudoTitleId}
            type="text"
            aria-required
            maxLength={KUDO_TITLE_MAX_LENGTH}
            placeholder={t.titlePlaceholder}
            value={draft.title}
            onChange={(event) => update({ title: event.target.value })}
            className={COMPOSE_INPUT_CLASS}
          />
          <p className="mt-1.5 text-sm leading-6 font-bold tracking-[0.15px] whitespace-pre-line text-kudos-muted sm:text-base">
            {t.titleHint}
          </p>
        </ComposeFieldRow>
        <KudosComposeMessageEditor
          dict={t}
          locale={locale}
          mentionCandidates={recipients}
          communityStandardsHref={ROUTES.standards}
          value={draft.content}
          onChange={(content) => update({ content })}
        />
        <KudosComposeHashtagField
          dict={t}
          options={hashtagOptions}
          value={draft.hashtags}
          onChange={(hashtags) => update({ hashtags })}
        />
        <KudosComposeImageField dict={t} value={draft.images} onAdd={addImages} onRemove={removeImage} />
        {/* mm:I520:11647;520:14099 */}
        <label className="flex cursor-pointer items-center gap-4">
          <input
            type="checkbox"
            checked={draft.anonymous}
            onChange={(event) => update({ anonymous: event.target.checked })}
            className="size-6 shrink-0 cursor-pointer rounded accent-lang-border"
          />
          <span
            className={`text-lg leading-7 font-bold sm:text-[22px] ${draft.anonymous ? "text-page" : "text-kudos-muted"}`}
          >
            {t.anonymous}
          </span>
        </label>
        {draft.anonymous && (
          <ComposeFieldRow label={<ComposeLabel htmlFor={nicknameId} required>{t.anonymousName}</ComposeLabel>}>
            <input
              id={nicknameId}
              type="text"
              aria-required
              autoFocus
              maxLength={KUDO_NICKNAME_MAX_LENGTH}
              placeholder={t.anonymousNamePlaceholder}
              value={draft.anonymousName}
              onChange={(event) => update({ anonymousName: event.target.value })}
              className={COMPOSE_INPUT_CLASS}
            />
          </ComposeFieldRow>
        )}
        {(status === "error" || (touched && !complete)) && (
          <p role={status === "error" ? "alert" : undefined} className="text-base leading-6 font-bold text-badge">
            {status === "error" ? t.submitError : t.incomplete}
          </p>
        )}
        {/* mm:I520:11647;520:9905 */}
        <div className="flex gap-4 sm:gap-6">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="flex h-[60px] shrink-0 items-center gap-2 rounded border border-lang-border bg-gold-tint px-6 text-base leading-6 font-bold tracking-[0.15px] transition-colors duration-200 hover:bg-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page sm:px-10"
          >
            {t.cancel}
            <CloseIcon className="size-6" />
          </button>
          <button
            type="submit"
            disabled={!complete || submitting}
            aria-busy={submitting}
            className="flex h-[60px] flex-1 items-center justify-center gap-2 rounded-lg bg-gold text-[22px] leading-7 font-bold transition-shadow duration-200 enabled:hover:shadow-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-page disabled:cursor-not-allowed"
          >
            {submitting ? t.sending : t.send}
            <SendIcon className="size-6" />
          </button>
        </div>
      </form>
    </dialog>
  );
}
