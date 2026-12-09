import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  caption: string;
  title: string;
  align: "left" | "center";
  actions?: ReactNode;
}

export function SectionHeading({ id, caption, title, align, actions }: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const heading = (
    <h2
      id={id}
      className="text-[32px] leading-10 font-bold tracking-[-0.25px] text-gold md:text-[44px] md:leading-[52px] lg:text-[57px] lg:leading-16"
    >
      {title}
    </h2>
  );
  return (
    <header className={`flex flex-col gap-4 ${alignClass}`}>
      <p className="text-lg leading-7 font-bold text-white sm:text-2xl sm:leading-8">{caption}</p>
      <hr className="border-divider" />
      {actions ? (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {heading}
          <div className="flex flex-wrap items-center gap-2">{actions}</div>
        </div>
      ) : (
        heading
      )}
    </header>
  );
}
