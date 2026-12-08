"use client";

import { CountdownDisplay } from "@/components/countdown/countdown-display";
import { useCountdown } from "@/lib/countdown/use-countdown";

interface HomeHeroCountdownProps {
  targetIso: string;
  comingSoonLabel: string;
  labels: { days: string; hours: string; minutes: string };
}

export function HomeHeroCountdown({ targetIso, comingSoonLabel, labels }: HomeHeroCountdownProps) {
  const remaining = useCountdown(targetIso);
  return (
    <div className="flex flex-col gap-4">
      {!remaining?.isComplete && (
        <p className="text-lg leading-7 font-bold text-white sm:text-2xl sm:leading-8">{comingSoonLabel}</p>
      )}
      <CountdownDisplay remaining={remaining} labels={labels} size="md" />
    </div>
  );
}
