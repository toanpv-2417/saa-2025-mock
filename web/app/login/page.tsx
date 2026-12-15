import { Suspense } from "react";
import { LoginScreen } from "@/components/login/login-screen";
import { LOGIN_ERROR_PARAM, parseLoginErrorCode } from "@/lib/auth/auth-routes";

async function LoginContent({ searchParams }: PageProps<"/login">) {
  const raw = (await searchParams)[LOGIN_ERROR_PARAM];
  return <LoginScreen errorCode={parseLoginErrorCode(Array.isArray(raw) ? raw[0] : raw)} />;
}

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <Suspense fallback={null}>
      <LoginContent {...props} />
    </Suspense>
  );
}
