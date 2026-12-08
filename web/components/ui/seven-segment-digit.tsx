const SEGMENT_PATHS = {
  a: "M2.36 0h32.96l-7.3 7.96H9.95L2.36 0Z",
  b: "M37.53 3.17v32.96l-7.96-7.16V10.76l7.96-7.6Z",
  c: "M37.75 71.66 29.79 64.07V45.93l7.96-7.22v32.95Z",
  d: "M2.43 74.91 10.03 66.94h18.21l7.15 7.97H2.43Z",
  e: "M.22 38.71 8.18 46.37v18.07L.22 71.66V38.71Z",
  f: "M0 36.13V3.17l7.96 7.15v18.29L0 36.13Z",
  g: "M2 37.42 8.2 33.42h21.4l6.2 4-6.2 4H8.2l-6.2-4Z",
} as const;

type Segment = keyof typeof SEGMENT_PATHS;

const DIGIT_SEGMENTS: Record<string, Segment[]> = {
  "0": ["a", "b", "c", "d", "e", "f"],
  "1": ["b", "c"],
  "2": ["a", "b", "g", "e", "d"],
  "3": ["a", "b", "g", "c", "d"],
  "4": ["f", "g", "b", "c"],
  "5": ["a", "f", "g", "c", "d"],
  "6": ["a", "f", "g", "e", "c", "d"],
  "7": ["a", "b", "c"],
  "8": ["a", "b", "c", "d", "e", "f", "g"],
  "9": ["a", "b", "c", "d", "f", "g"],
};

export function SevenSegmentDigit({ digit, className }: { digit: string; className?: string }) {
  const segments = DIGIT_SEGMENTS[digit] ?? DIGIT_SEGMENTS["0"];
  return (
    <svg viewBox="0 0 38 75" fill="currentColor" aria-hidden className={className}>
      {segments.map((segment) => (
        <path key={segment} d={SEGMENT_PATHS[segment]} />
      ))}
    </svg>
  );
}
