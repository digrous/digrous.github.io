export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

export function formatPeriod(
  startDate: string | undefined,
  endDate: string | undefined,
  current: boolean
): string {
  const start = startDate ? formatDate(startDate) : "";

  const end = current
    ? "Present"
    : endDate
      ? formatDate(endDate)
      : "";

  return [start, end].filter(Boolean).join(" — ");
}