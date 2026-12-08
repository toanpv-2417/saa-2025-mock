import { Suspense } from "react";
import { PrelaunchScreen } from "@/components/countdown/prelaunch-screen";

export default function CountdownPrelaunchPage() {
  return (
    <Suspense fallback={null}>
      <PrelaunchScreen />
    </Suspense>
  );
}
