import Image from "next/image";
import type { RootFurtherContent } from "@/types/saa";

const PARAGRAPH_CLASS =
  "text-base leading-6 font-bold text-white text-justify md:text-xl md:leading-8 lg:text-2xl lg:leading-8";

export function RootFurtherSection({ content }: { content: RootFurtherContent }) {
  return (
    <section aria-label="Root Further" className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-8">
      <div aria-hidden className="flex flex-col items-center">
        <Image src="/assets/saa/root-text.png" alt="" width={189} height={67} className="h-auto w-[130px] md:w-[189px]" />
        <Image src="/assets/saa/further-text.png" alt="" width={290} height={67} className="h-auto w-[200px] md:w-[290px]" />
      </div>
      <div className={PARAGRAPH_CLASS}>
        {content.introParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
      <blockquote className="text-center font-bold text-white">
        <p className="text-lg leading-7 md:text-2xl md:leading-8">{content.quote}</p>
        <p className="text-sm leading-5 md:text-base md:leading-[34px]">{content.quoteTranslation}</p>
      </blockquote>
      <div className={PARAGRAPH_CLASS}>
        {content.closingParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
