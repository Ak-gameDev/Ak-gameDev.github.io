function parseMonth(value: string): Date {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) {
    throw new Error(`Invalid month format: ${value}`);
  }

  return new Date(`${value}-01T00:00:00Z`);
}

export function formatMonthYear(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseMonth(value));
}

export function formatDateRange(startDate: string, endDate?: string): string {
  const start = formatMonthYear(startDate);
  const end = endDate ? formatMonthYear(endDate) : "Present";

  return `${start} – ${end}`;
}

export function getDurationInMonths(
  startDate: string,
  endDate?: string,
): number {
  const start = parseMonth(startDate);
  const end = endDate ? parseMonth(endDate) : new Date();

  const years = end.getUTCFullYear() - start.getUTCFullYear();
  const months = end.getUTCMonth() - start.getUTCMonth();

  return Math.max(0, years * 12 + months);
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  }

  return parts.length > 0 ? parts.join(" ") : "Less than a month";
}

export function getExperienceDuration(
  startDate: string,
  endDate?: string,
): string {
  return formatDuration(getDurationInMonths(startDate, endDate));
}
