import Link from "next/link";
import { SiteShell } from "./site-shell";

export function ComingSoonPlaceholder({ title }: { title: string }) {
  return (
    <SiteShell>
      {(dict) => (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pt-32 pb-24 text-center">
          <h1 className="text-[32px] leading-10 font-bold text-gold md:text-[57px] md:leading-16">{title}</h1>
          <p className="text-lg font-bold text-white">{dict.placeholderTitle}</p>
          <Link href="/" className="rounded p-4 font-bold text-white underline hover:text-gold">
            {dict.backHome}
          </Link>
        </div>
      )}
    </SiteShell>
  );
}
