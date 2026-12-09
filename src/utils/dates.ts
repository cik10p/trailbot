/** Dates are stored as ISO calendar days (YYYY-MM-DD) and handled in local time. */

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function today(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** Whole days from today until `iso` (negative if in the past). */
export function daysUntil(iso: string): number {
  return Math.round((fromISODate(iso).getTime() - today().getTime()) / MS_PER_DAY);
}

/** Number of calendar days a trip covers, inclusive. */
export function tripLength(startISO: string, endISO: string): number {
  return Math.round((fromISODate(endISO).getTime() - fromISODate(startISO).getTime()) / MS_PER_DAY) + 1;
}

export function formatDate(date: Date, withYear = false): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(withYear ? { year: 'numeric' } : {}),
  });
}

/** "Mar 4 – 12" within a month, "Mar 28 – Apr 3" across months. */
export function formatRange(startISO: string, endISO: string): string {
  const start = fromISODate(startISO);
  const end = fromISODate(endISO);
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  const year = end.getFullYear() !== today().getFullYear();

  if (startISO === endISO) return formatDate(start, year);
  if (sameMonth) {
    const month = start.toLocaleDateString('en-US', { month: 'short' });
    return `${month} ${start.getDate()} – ${end.getDate()}${year ? `, ${end.getFullYear()}` : ''}`;
  }
  return `${formatDate(start, !sameYear)} – ${formatDate(end, year || !sameYear)}`;
}

/** Friendly countdown label for the trip's start. */
export function countdownLabel(startISO: string, endISO: string): string {
  const until = daysUntil(startISO);
  if (until > 1) return `In ${until} days`;
  if (until === 1) return 'Tomorrow';
  if (until === 0) return 'Starts today';
  return daysUntil(endISO) >= 0 ? 'Happening now' : 'Completed';
}
