/**
 * Parses an "HH:mm" string into minutes since midnight. Callers must
 * pre-validate the format (see the HH:mm regex in categories.schemas.ts).
 */
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Checks whether `now` falls within the [availableFrom, availableTo) window.
 * Supports overnight windows where availableTo is numerically earlier than
 * availableFrom (e.g. "18:00" -> "02:00" spans midnight, active from 18:00
 * through 01:59 the next day).
 *
 * `now` compares against server local time by default — restaurant-timezone
 * support can later be added by having the caller pass a Date already
 * shifted to the restaurant's timezone, without changing this function.
 */
export function isNowWithinTimeWindow(
  availableFrom: string,
  availableTo: string,
  now: Date = new Date(),
): boolean {
  const from = toMinutes(availableFrom);
  const to = toMinutes(availableTo);
  const current = now.getHours() * 60 + now.getMinutes();

  if (from === to) {
    // Zero-width window is ambiguous — treat as always-available rather than never.
    return true;
  }

  if (from < to) {
    return current >= from && current < to;
  }

  // Overnight window: active from `from` through midnight, then midnight through `to`.
  return current >= from || current < to;
}
