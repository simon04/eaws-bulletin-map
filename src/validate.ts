/** Returns the URL if it is an absolute http(s) URL; rejects `javascript:`, `data:`, etc. */
export function safeURL(url: string | null | undefined, protocols = ["https:", "http:"]) {
  if (!url || !URL.canParse(url)) return undefined;
  return protocols.includes(new URL(url).protocol) ? url : undefined;
}

/** Whether the string is an existing calendar date formatted as YYYY-MM-DD */
export function isDate(date: string | null | undefined): date is string {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(date + "T00:00:00Z");
  return !isNaN(d.getTime()) && d.toISOString().startsWith(date);
}
