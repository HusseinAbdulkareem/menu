/**
 * Formats a date as a UTC "YYYY-MM-DD" key for daily aggregation.
 */
export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}
