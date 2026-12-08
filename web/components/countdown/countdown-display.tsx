import { padTwoDigits, type RemainingTime } from "@/lib/countdown/compute-remaining-time";
import { SevenSegmentDigit } from "@/components/ui/seven-segment-digit";

type CountdownSize = "md" | "lg";

const SIZE_STYLES: Record<
  CountdownSize,
  { row: string; unit: string; tiles: string; tile: string; digit: string; label: string }
> = {
  md: {
    row: "gap-6 sm:gap-10",
    unit: "gap-3.5",
    tiles: "gap-2.5 sm:gap-3.5",
    tile: "h-[64px] w-10 rounded-lg sm:h-[81.92px] sm:w-[51.2px]",
    digit: "h-[39px] sm:h-[50px]",
    label: "text-lg leading-7 sm:text-2xl sm:leading-8",
  },
  lg: {
    row: "gap-5 sm:gap-[60px]",
    unit: "gap-3 sm:gap-[21px]",
    tiles: "gap-2 sm:gap-[21px]",
    tile: "h-[68px] w-[42px] rounded-lg sm:h-[122.88px] sm:w-[76.8px] sm:rounded-xl",
    digit: "h-[41px] sm:h-[75px]",
    label: "text-lg leading-7 sm:text-4xl sm:leading-[48px]",
  },
};

interface CountdownDisplayProps {
  remaining: RemainingTime | null;
  labels: { days: string; hours: string; minutes: string };
  size: CountdownSize;
  className?: string;
}

function DigitTile({ digit, size }: { digit: string; size: CountdownSize }) {
  const styles = SIZE_STYLES[size];
  return (
    <span className={`relative flex items-center justify-center ${styles.tile}`}>
      <span
        aria-hidden
        className="absolute inset-0 rounded-[inherit] border border-gold bg-[linear-gradient(180deg,#ffffff_0%,var(--color-tile-shade)_100%)] opacity-50 backdrop-blur-[33px]"
      />
      <SevenSegmentDigit digit={digit} className={`relative text-white ${styles.digit}`} />
    </span>
  );
}

export function CountdownDisplay({ remaining, labels, size, className = "" }: CountdownDisplayProps) {
  const styles = SIZE_STYLES[size];
  const units = [
    { key: "days", label: labels.days, value: remaining?.days ?? 0 },
    { key: "hours", label: labels.hours, value: remaining?.hours ?? 0 },
    { key: "minutes", label: labels.minutes, value: remaining?.minutes ?? 0 },
  ];
  return (
    <div role="timer" aria-live="off" className={`flex ${styles.row} ${className}`}>
      {units.map((unit) => {
        const text = padTwoDigits(unit.value);
        return (
          <div key={unit.key} className={`flex flex-col ${styles.unit}`}>
            <div className={`flex ${styles.tiles}`}>
              <span data-testid={`countdown-${unit.key}`} className="sr-only">
                {text}
              </span>
              {text.split("").map((digit, index) => (
                <DigitTile key={index} digit={digit} size={size} />
              ))}
            </div>
            <span className={`font-bold text-white ${styles.label}`}>{unit.label}</span>
          </div>
        );
      })}
    </div>
  );
}
