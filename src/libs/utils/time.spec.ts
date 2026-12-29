import { type Duration, durationToMs, nowInSeconds } from './time.js';

describe('time utils', () => {
  it('converts each unit to milliseconds', () => {
    expect(durationToMs('500ms')).toBe(500);
    expect(durationToMs('30s')).toBe(30_000);
    expect(durationToMs('15m')).toBe(900_000);
    expect(durationToMs('1h')).toBe(3_600_000);
    expect(durationToMs('7d')).toBe(604_800_000);
    expect(durationToMs('2w')).toBe(1_209_600_000);
  });

  it('throws on a string that is not a duration', () => {
    expect(() => durationToMs('1hr' as Duration)).toThrow('Invalid duration');
    expect(() => durationToMs('3600' as Duration)).toThrow('Invalid duration');
  });

  it('gives the current time in whole seconds', () => {
    vi.useFakeTimers({ now: new Date('2026-12-29T10:00:00.900Z') });
    expect(nowInSeconds()).toBe(Date.UTC(2026, 11, 29, 10) / 1000);
    vi.useRealTimers();
  });
});
