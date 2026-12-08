import { Suspense } from "react";
import { ComingSoonPlaceholder } from "@/components/layout/coming-soon-placeholder";

export default function SunKudosPage() {
  return (
    <Suspense fallback={null}>
      <ComingSoonPlaceholder title="Sun* Kudos" />
    </Suspense>
  );
}
