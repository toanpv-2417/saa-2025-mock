import Image from "next/image";
import type { LoginErrorCode } from "@/lib/auth/auth-routes";
import type { Dictionary } from "@/lib/i18n/types";
import { GoogleLoginButton } from "./google-login-button";

interface LoginHeroProps {
  dict: Dictionary;
  errorCode: LoginErrorCode | null;
}

export function LoginHero({ dict, errorCode }: LoginHeroProps) {
  const errorText = errorCode ? (errorCode === "session_expired" ? dict.sessionExpired : dict.loginError) : null;
  return (
    <main className="relative z-10 flex flex-1 px-6 pt-[88px] pb-12 max-md:px-4 md:px-12 md:pt-[152px] md:pb-16 lg:px-36 lg:pt-[184px] lg:pb-24">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-start pt-12 lg:pt-[104px]">
        <h1>
          <span className="sr-only">ROOT FURTHER</span>
          <Image
            src="/login/root-further-logo.png"
            alt=""
            aria-hidden
            width={451}
            height={200}
            priority
            className="h-auto w-[280px] md:w-[451px]"
          />
        </h1>
        <div className="mt-10 flex w-full flex-col gap-6 pl-4 md:mt-20">
          <p className="max-w-[480px] text-base leading-7 font-bold tracking-[0.5px] md:text-xl md:leading-10">
            <span className="block">{dict.subtitle}</span>
            <span className="block">{dict.tagline}</span>
          </p>
          <GoogleLoginButton label={dict.loginButton} errorText={errorText} failureText={dict.loginError} />
        </div>
      </div>
    </main>
  );
}
