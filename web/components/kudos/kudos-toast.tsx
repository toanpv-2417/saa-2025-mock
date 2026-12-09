interface KudosToastProps {
  message: string | null;
}

export function KudosToast({ message }: KudosToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-28 z-40 flex justify-center px-4 sm:bottom-32"
    >
      {message && (
        <p className="rounded-lg border border-lang-border bg-kudos-panel px-6 py-3 text-base leading-6 font-bold tracking-[0.15px] text-gold shadow-gold motion-safe:animate-[kudos-toast-in_200ms_ease-out]">
          {message}
        </p>
      )}
    </div>
  );
}
