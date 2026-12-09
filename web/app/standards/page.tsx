import { Suspense } from "react";
import { ComingSoonPlaceholder } from "@/components/layout/coming-soon-placeholder";

export default function StandardsPage() {
  return (
    <Suspense fallback={null}>
      <ComingSoonPlaceholder titleKey="standards" />
    </Suspense>
  );
}
