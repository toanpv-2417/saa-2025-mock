import type { ReactNode } from "react";

export const COMPOSE_INPUT_CLASS =
  "h-14 w-full rounded-lg border border-lang-border bg-white px-6 text-base leading-6 font-bold tracking-[0.15px] text-page placeholder:text-kudos-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-page";

export const COMPOSE_OUTLINE_BUTTON_CLASS =
  "flex items-center gap-1 rounded-lg border border-lang-border bg-white text-left transition-colors duration-200 hover:bg-gold-tint focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-page";

interface ComposeLabelProps {
  htmlFor?: string;
  id?: string;
  required?: boolean;
  children: ReactNode;
}

export function ComposeLabel({ htmlFor, id, required = false, children }: ComposeLabelProps) {
  const className = "flex shrink-0 items-start text-lg leading-7 font-bold text-page sm:text-[22px]";
  const content = (
    <>
      {children}
      {required && (
        <span aria-hidden className="ml-0.5 text-base leading-5 text-required">
          *
        </span>
      )}
    </>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} id={id} className={className}>
      {content}
    </label>
  ) : (
    <span id={id} className={className}>
      {content}
    </span>
  );
}

interface ComposeFieldRowProps {
  label: ReactNode;
  children: ReactNode;
  labelAlign?: "field" | "top" | "center";
}

const LABEL_ALIGN_CLASS: Record<NonNullable<ComposeFieldRowProps["labelAlign"]>, string> = {
  field: "sm:pt-3.5",
  top: "",
  center: "sm:self-center",
};

export function ComposeFieldRow({ label, children, labelAlign = "field" }: ComposeFieldRowProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      <div className={LABEL_ALIGN_CLASS[labelAlign]}>{label}</div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
