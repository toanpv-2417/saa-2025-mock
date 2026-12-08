import Image from "next/image";
import type { Award } from "@/types/saa";

export function AwardThumbnail({ award, className = "" }: { award: Award; className?: string }) {
  const { nameImage } = award;
  return (
    <div
      className={`relative aspect-square w-full overflow-hidden rounded-3xl border border-gold shadow-gold transition-[transform,box-shadow] duration-200 ${className}`}
    >
      <Image src="/assets/saa/award-bg.png" alt="" fill sizes="336px" className="object-cover" />
      <Image
        src={nameImage.src}
        alt={award.name}
        width={nameImage.width}
        height={nameImage.height}
        className="absolute top-1/2 left-1/2 h-auto -translate-x-1/2 -translate-y-1/2"
        style={{ width: `${(nameImage.width / 336) * 100}%` }}
      />
    </div>
  );
}
