"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signInWithGoogleMock } from "@/lib/services/mock-auth-service";

interface GoogleLoginButtonProps {
  label: string;
  errorText: string;
}

export function GoogleLoginButton({ label, errorText }: GoogleLoginButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleClick() {
    setLoading(true);
    setFailed(false);
    try {
      await signInWithGoogleMock();
      router.push("/todo");
    } catch {
      setFailed(true);
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full max-w-[305px] flex-col gap-3">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        aria-busy={loading}
        className="flex h-[60px] w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-4 text-[22px] leading-7 font-bold text-page transition-[filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_4px_16px_rgba(255,234,158,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-80 max-md:text-lg"
      >
        {label}
        {loading ? (
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-6 animate-spin"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <circle cx="12" cy="12" r="9" opacity="0.25" />
            <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
          </svg>
        ) : (
          <Image src="/login/google.svg" alt="" aria-hidden width={24} height={24} />
        )}
      </button>
      {failed && (
        <p role="alert" className="text-sm font-medium text-red-300">
          {errorText}
        </p>
      )}
    </div>
  );
}
