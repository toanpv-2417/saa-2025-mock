export function LoginFooter({ text }: { text: string }) {
  return (
    <footer className="relative z-10 flex h-[91px] items-center justify-center border-t border-footer-border px-6 py-10 text-center md:px-[90px]">
      <p className="font-alt text-base leading-6 font-bold text-white">{text}</p>
    </footer>
  );
}
