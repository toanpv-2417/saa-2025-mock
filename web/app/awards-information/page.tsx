import { Suspense } from "react";
import { AwardsScreen } from "@/components/awards/awards-screen";

export default function AwardsInformationPage() {
  return (
    <Suspense fallback={null}>
      <AwardsScreen />
    </Suspense>
  );
}
