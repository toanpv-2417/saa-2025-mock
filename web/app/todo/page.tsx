import { Suspense } from "react";
import { requireUser } from "@/lib/auth/require-user";

async function TodoContent() {
  await requireUser();
  return <h1 className="text-2xl font-bold">TODO</h1>;
}

export default function TodoPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-page text-white">
      <Suspense fallback={null}>
        <TodoContent />
      </Suspense>
    </main>
  );
}
