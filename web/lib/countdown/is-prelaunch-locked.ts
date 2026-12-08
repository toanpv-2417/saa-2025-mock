export function isPrelaunchLocked(prelaunchEndAt: string | null, nowMs: number): boolean {
  if (!prelaunchEndAt) return false;
  const endMs = Date.parse(prelaunchEndAt);
  return Number.isFinite(endMs) && nowMs < endMs;
}
