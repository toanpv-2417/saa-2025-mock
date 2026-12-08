import Image from "next/image";

export function RootFurtherLogo({ className }: { className: string }) {
  return (
    <h1>
      <span className="sr-only">ROOT FURTHER</span>
      <Image
        src="/login/root-further-logo.png"
        alt=""
        aria-hidden
        width={451}
        height={200}
        priority
        className={`h-auto ${className}`}
      />
    </h1>
  );
}
