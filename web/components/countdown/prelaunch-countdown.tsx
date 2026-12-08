"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCountdown } from "@/lib/countdown/use-countdown";
import { ROUTES } from "@/lib/site-routes";
import { CountdownDisplay } from "./countdown-display";

interface PrelaunchCountdownProps {
  targetIso: string;
  unlocksNavigation: boolean;
  labels: { days: string; hours: string; minutes: string };
}

export function PrelaunchCountdown({ targetIso, unlocksNavigation, labels }: PrelaunchCountdownProps) {
  const router = useRouter();
  const remaining = useCountdown(targetIso);
  const isComplete = remaining?.isComplete ?? false;

  useEffect(() => {
    if (unlocksNavigation && isComplete) router.replace(ROUTES.home);
  }, [unlocksNavigation, isComplete, router]);

  return <CountdownDisplay remaining={remaining} labels={labels} size="lg" className="justify-center" />;
}
