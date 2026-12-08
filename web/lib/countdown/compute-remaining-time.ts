export interface RemainingTime {
  days: number;
  hours: number;
  minutes: number;
  isComplete: boolean;
}

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const MAX_DAYS = 99;

export function computeRemainingTime(targetMs: number, nowMs: number): RemainingTime {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.min(MAX_DAYS, Math.floor(diff / DAY_MS)),
    hours: Math.floor((diff % DAY_MS) / HOUR_MS),
    minutes: Math.floor((diff % HOUR_MS) / MINUTE_MS),
    isComplete: diff === 0,
  };
}

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}
