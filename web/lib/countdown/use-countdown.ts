"use client";

import { useSyncExternalStore } from "react";
import { computeRemainingTime, type RemainingTime } from "./compute-remaining-time";

const TICK_MS = 1000;

function subscribe(onTick: () => void): () => void {
  const id = setInterval(onTick, TICK_MS);
  return () => clearInterval(id);
}

function currentSecond(): number {
  return Math.floor(Date.now() / TICK_MS);
}

function serverSecond(): null {
  return null;
}

export function useCountdown(targetIso: string): RemainingTime | null {
  const second = useSyncExternalStore(subscribe, currentSecond, serverSecond);
  if (second === null) return null;
  return computeRemainingTime(Date.parse(targetIso), second * TICK_MS);
}
