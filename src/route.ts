import type { Regions } from "./types";
import { isDate } from "./validate";

const searchParams = new URLSearchParams(location.search);
const dateParam = searchParams.get("date");
export const date = isDate(dateParam) ? dateParam : "";
export const regions: Regions = searchParams.get("regions") || "";
export const bbox = searchParams.get("bbox") || "";
export const details = searchParams.get("details") || "";
export const stations = searchParams.get("stations") || "";
/** opt-out of one danger rating per micro-region via ?elevation=1 */
export const elevation = searchParams.get("elevation") || "";
if (!date || !regions) {
  const now = new Date();
  if (now.getHours() >= 17) now.setDate(now.getDate() + 1); // tomorrow
  to(
    date || now,
    regions ||
      "AD AT-02 AT-03 AT-04 AT-05 AT-06 AT-07 AT-08 CH CZ DE-BY ES-AR ES-CT-L ES-CT ES FI FR GB IS IT-21 IT-23 IT-25 IT-32-BZ IT-32-TN IT-34 IT-36 IT-57 NO PL PL-12 RO SE SI SK UA",
    true,
  );
}
export function to(date: string | Date, regions: Regions, replace = false) {
  if (date instanceof Date) {
    date = date.toISOString().slice(0, "2006-01-02".length);
  }
  const params = new URLSearchParams({ date, regions, bbox, details, stations, elevation });
  params.forEach((value, key) => value || params.delete(key));
  const url = "?" + params;
  if (replace) {
    location.replace(url);
  } else {
    location.assign(url);
  }
}
