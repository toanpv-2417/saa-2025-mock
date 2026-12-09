import { Suspense } from "react";
import { KudosScreen } from "@/components/kudos/kudos-screen";

export default function SunKudosPage() {
  return (
    <Suspense fallback={null}>
      <KudosScreen />
    </Suspense>
  );
}
