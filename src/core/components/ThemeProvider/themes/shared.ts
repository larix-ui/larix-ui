export const brandPrimary = (): string => 'hsl(10, 100%, 60%)';

function clamp(value: number, min: number, max: number): number {
  return Math.max(Math.min(value, max), min);
}

export const brandSecondary = (l: number, opacity = 1): string => (
  `hsl(220, 22.5%, ${clamp(l, 0, 100)}%, ${clamp(opacity, 0, 1)})`
);
