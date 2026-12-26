const monthYear = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Parse a 'YYYY-MM' (or 'YYYY') string into a UTC date. */
export function parseYearMonth(value) {
  const [year, month = '1'] = value.split('-');
  return new Date(Date.UTC(Number(year), Number(month) - 1, 1));
}

/** '2024-03' → 'Mar 2024' */
export const formatYearMonth = (value) => monthYear.format(parseYearMonth(value));

/** Human duration between two 'YYYY-MM' values (end = null means today), e.g. '1 yr 4 mos'. */
export function formatDuration(start, end) {
  const from = parseYearMonth(start);
  const to = end ? parseYearMonth(end) : new Date();
  const months =
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
    (to.getUTCMonth() - from.getUTCMonth()) +
    1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr${years > 1 ? 's' : ''}`, rest && `${rest} mo${rest > 1 ? 's' : ''}`]
    .filter(Boolean)
    .join(' ');
}
