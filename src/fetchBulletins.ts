import * as v from "valibot";
import { type AvalancheBulletin, AvalancheBulletinsSchema } from "./caaml";
import type { Region } from "./types";
import eawsOutlineProperties from "@eaws/outline_properties/index.json";

/** Fetches all regions; those which could not be loaded are reported in `failed`. */
export async function fetchBulletins(
  date: string,
  regions: Region[],
): Promise<{ bulletins: AvalancheBulletin[]; failed: Region[] }> {
  const failed: Region[] = [];
  const bulletins = await Promise.all(
    regions.map((region) =>
      fetchRegion(date, region).catch((e) => {
        console.warn(`Failed to load bulletins for ${region}`, e);
        failed.push(region);
        return [];
      }),
    ),
  );
  return { bulletins: bulletins.flat(), failed: failed.sort() };
}

async function fetchRegion(date: string, region: Region): Promise<AvalancheBulletin[]> {
  const { url, aws } = bulletinURL(date, region);
  const { bulletins } = await fetchJSON(url, { bulletins: [] }, AvalancheBulletinsSchema);
  bulletins.forEach((b) => {
    if (!aws?.url) return;
    b.regions = b.regions?.filter((r) => r.regionID.startsWith(region));
    b.source = {
      provider: {
        name: aws?.name,
        website: (aws.url as { en?: string })?.en ?? Object.values(aws.url)[0],
      },
    };
  });
  return bulletins;
}

export function bulletinURL(date: string, region: Region, lang = "en") {
  const aws = eawsOutlineProperties
    .find((p) => region === p.id)
    ?.aws.find((aws0) => {
      const url = (aws0.url as { "api:date"?: string })["api:date"];
      return (
        !url?.startsWith("https://bollettini.aineva.it/") && // CORS not supported
        url?.endsWith("CAAMLv6.json")
      );
    });
  let url: string | undefined = (aws?.url as { "api:date"?: string })?.["api:date"]
    ?.replace(/{date}/g, date)
    ?.replace(/{region}/g, encodeURIComponent(region))
    ?.replace(/{lang}/g, encodeURIComponent(lang));
  url ??= `https://static.avalanche.report/eaws_bulletins/${date}/${date}-${encodeURIComponent(region)}.json`;

  return { url, aws };
}

const OFFICIAL_HOSTS = new Set([
  "static.avalanche.report",
  ...eawsOutlineProperties.flatMap((p) =>
    p.aws.flatMap((aws) => {
      const url = (aws.url as { "api:date"?: string })["api:date"];
      return url ? [new URL(url).host] : [];
    }),
  ),
]);

export function isOfficialURL(url: string): boolean {
  return OFFICIAL_HOSTS.has(new URL(url).host);
}

/**
 * Returns the fallback if the resource does not exist (404, i.e., nothing has been published).
 * Throws on any other failure, so that callers can tell an outage from a missing bulletin.
 */
export async function fetchJSON<T extends v.GenericSchema>(
  url: string,
  fallback: v.InferOutput<T>,
  schema: T,
): Promise<v.InferOutput<T>> {
  const res = await fetch(url, { cache: "no-cache" });
  if (res.status === 404) return fallback;
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return await v.parseAsync(schema, await res.json());
}
