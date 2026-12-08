import Image from "next/image";

export function LoginBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute top-0.5 right-0 h-[1022px] w-full max-w-[1441px]">
        <Image
          src="/login/key-visual.jpg"
          alt=""
          fill
          priority
          sizes="1441px"
          className="object-cover object-right-top"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-page)_25%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-[138px] h-[1093px] bg-[linear-gradient(180deg,transparent_48.3%,var(--color-page)_77.2%)]" />
    </div>
  );
}
