/** A duration such as "500ms", "30s", "15m", "1h", "7d" or "2w". */
export type Duration = `${number}${'ms' | 's' | 'm' | 'h' | 'd' | 'w'}`;

const DURATION_PATTERN = /^(\d+)(ms|s|m|h|d|w)$/;

const MS_PER_UNIT = {
  ms: 1,
  s: 1_000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
  w: 604_800_000,
} as const;

/** "15m" -> 900000. Throws on anything that isn't a Duration. */
export const durationToMs = (value: Duration): number => {
  const match = DURATION_PATTERN.exec(value);
  if (!match) {
    throw new Error(`Invalid duration "${value}": expected something like 15m, 1h or 7d`);
  }
  const [, amount, unit] = match;
  return Number(amount) * MS_PER_UNIT[unit as keyof typeof MS_PER_UNIT];
};

/** The current Unix timestamp in seconds, the unit JWT times (`iat`, `exp`) use. */
export const nowInSeconds = (): number => Math.floor(Date.now() / 1000);
