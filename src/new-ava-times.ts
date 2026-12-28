import "./new-ava-times.css";
import eawsOutlineProperties from "@eaws/outline_properties/index.json";
import {
  type Aspect,
  type AvalancheBulletin,
  type AvalancheProblem,
  AvalancheBulletinsSchema,
  type DangerRating,
  type DangerRatingValue,
  type ElevationBoundaryOrBand,
  type Tendency,
  type Texts,
} from "./caaml";
import { DANGER_RATINGS } from "./danger-ratings";
import { bulletinURL, fetchJSON, isOfficialURL } from "./fetchBulletins";
import { isLang, LANG_NAMES, LANGS, loadRegionNames, MESSAGES } from "./new-ava-times-i18n";
import { isDate, safeURL } from "./validate";

const ASPECTS: Aspect[] = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

const params = new URLSearchParams(location.search);
const dateParam = params.get("date");
const date = isDate(dateParam) ? dateParam : defaultDate();
const region = params.get("region") || "AT-07";
const lang = params.get("lang") || "en";
const uiLang = isLang(lang) ? lang : "en";
const t = MESSAGES[uiLang];
let regionNames: Record<string, string> = {};

void main();

async function main() {
  const paper = document.querySelector<HTMLDivElement>("#paper")!;
  const provider = eawsOutlineProperties
    .filter((p) => region === p.id || region.startsWith(p.id + "-"))
    .sort((a, b) => b.id.length - a.id.length)[0];
  const url =
    safeURL(params.get("source"), ["https:"]) ??
    bulletinURL(date, provider?.id ?? region, lang).url;
  const official = isOfficialURL(url);
  const providerName = official ? provider?.aws[0]?.name : undefined;

  document.documentElement.lang = uiLang;
  let failed = false;
  const [{ bulletins }, names] = await Promise.all([
    fetchJSON(url, { bulletins: [] }, AvalancheBulletinsSchema).catch((e) => {
      console.warn("Failed to load bulletins from " + url, e);
      failed = true;
      return { bulletins: [] as AvalancheBulletin[] };
    }),
    loadRegionNames(uiLang),
  ]);
  regionNames = names;
  bulletins.sort((a, b) => maxDanger(b) - maxDanger(a));
  const leadIndex = Math.max(
    0,
    bulletins.findIndex((b) => b.regions?.some((r) => r.regionID === region)),
  );
  const [lead] = bulletins.splice(leadIndex, 1);
  const leadRegion = lead?.regions?.find((r) => r.regionID === region);

  document.title = `The New Ava Times — ${formatDate(date, { dateStyle: "long" })}`;
  if (!official) {
    paper.append(
      h("p", { className: "warning", role: "alert" }, t.unofficialSource(new URL(url).host)),
    );
  }
  paper.append(masthead(lead));
  const main = paper.appendChild(h("main"));
  if (!lead) {
    main.append(
      h("article", { className: "lead" }, [
        h("h2", { className: "headline" }, t.noEdition),
        h("p", { className: "deck" }, (failed ? t.loadFailed : t.noBulletin)(regionName(region))),
      ]),
    );
  } else {
    main.append(
      article(lead, true, providerName, leadRegion && (leadRegion.name || regionName(region))),
    );
    if (bulletins.length) {
      main.append(h("h2", { className: "section-title" }, t.elsewhere));
      main.append(
        h(
          "div",
          { className: "others" },
          bulletins.map((b) => article(b, false, providerName)),
        ),
      );
    }
  }
  paper.append(
    h("footer", {}, [
      h(
        "p",
        { className: "languages" },
        LANGS.flatMap((l, i) => [
          i ? " · " : "",
          l === uiLang
            ? h("b", {}, LANG_NAMES[l])
            : h("a", { href: langLink(l), lang: l, hreflang: l }, LANG_NAMES[l]),
        ]),
      ),
      h("p", {}, [official ? t.printedFrom : "", h("a", { href: url, rel: "external" }, url)]),
      h("p", {}, t.disclaimer),
    ]),
  );
}

function masthead(lead?: AvalancheBulletin): HTMLElement {
  const day = new Date(date + "T12:00:00Z");
  const vol = toRoman(day.getUTCFullYear() - 1982);
  const start = Date.UTC(day.getUTCFullYear(), 0, 0);
  const no = Math.floor((day.getTime() - start) / 864e5);
  const danger = lead && maxDangerValue(lead);
  const tendency = lead?.tendency?.find((t) => t?.tendencyType)?.tendencyType;
  return h("header", { className: "masthead" }, [
    h("div", { className: "flag" }, [
      h("div", { className: "ear" }, [h("span", {}, t.motto[0]), h("span", {}, t.motto[1])]),
      h("h1", {}, [h("a", { href: "?" + params }, "The New Ava Times")]),
      h("div", { className: "ear" }, [
        h("span", {}, danger ? t.today(DANGER_RATINGS[danger].warnLevelNumber, label(danger)) : ""),
        h("span", {}, tendency ? t.tendency(t.tendencyTypes[tendency].replace(/\.$/, "")) : ""),
      ]),
    ]),
    h("div", { className: "dateline" }, [
      h("span", {}, t.volume(vol, no.toLocaleString(uiLang))),
      h("span", {}, formatDate(date, { dateStyle: "full" }).toLocaleUpperCase(uiLang)),
      h("span", {}, [
        h("a", { href: link(shiftDate(date, -1)) }, t.yesterday),
        " · ",
        h("a", { href: link(shiftDate(date, +1)) }, t.tomorrow),
      ]),
    ]),
  ]);
}

function article(
  b: AvalancheBulletin,
  isLead: boolean,
  providerName?: string,
  leadRegionName?: string,
): HTMLElement {
  const danger = maxDangerValue(b);
  const names = b.regions?.map((r) => r.name || regionName(r.regionID)) ?? [];
  const kicker =
    leadRegionName ??
    (names.length > 3
      ? `${names.slice(0, 3).join(", ")} ${t.andMore(names.length - 3)}`
      : names.join(", "));
  const headline =
    b.avalancheActivity?.highlights ||
    (danger ? t.dangerLevel(label(danger)) : t.avalancheBulletin);
  const deck = b.tendency?.find((t) => t?.highlights)?.highlights;

  const byline = [
    providerName && t.by(providerName),
    t.published(formatDateTime(b.publicationTime)),
    b.validTime?.endTime && t.validUntil(formatDateTime(b.validTime.endTime)),
    b.unscheduled && t.updatedEdition,
  ].filter(Boolean);

  const text: (HTMLElement | undefined)[] = [
    b.highlights ? h("p", { className: "notice" }, b.highlights) : undefined,
    ...section(t.avalancheActivity, b.avalancheActivity, false),
    ...section(t.snowpack, b.snowpackStructure),
    dangerPatterns(b),
    ...section(t.weatherReview, b.weatherReview),
    ...section(t.weatherForecast, b.weatherForecast),
    ...section(t.travelAdvisory, b.travelAdvisory),
    ...(b.tendency ?? []).flatMap((x) => tendency(x)),
    h("p", { className: "regions" }, [
      h("span", { className: "smallcaps" }, t.regions),
      names.join(", ") + ".",
    ]),
  ];

  return h("article", { className: isLead ? "lead" : "story" }, [
    h("p", { className: "kicker" }, kicker),
    h("h2", { className: "headline" }, headline),
    deck && isLead ? h("p", { className: "deck" }, deck) : undefined,
    h("p", { className: "byline" }, byline.join(" · ")),
    h("div", { className: "body" }, [factBox(b), h("div", { className: "text" }, text)]),
  ]);
}

function factBox(b: AvalancheBulletin): HTMLElement {
  const ratings = (b.dangerRatings ?? []).filter((r) => r.mainValue);
  const periods = [...new Set(ratings.map((r) => r.validTimePeriod || "all_day"))];
  const problems = b.avalancheProblems ?? [];
  return h("aside", { className: "box" }, [
    h("h3", {}, t.theDanger),
    ...periods.flatMap((period) => [
      periods.length > 1 || period !== "all_day" ? h("h4", {}, t.periods[period]) : undefined,
      h(
        "table",
        {},
        ratings.filter((r) => (r.validTimePeriod || "all_day") === period).map((r) => dangerRow(r)),
      ),
    ]),
    problems.length ? h("h3", {}, t.avalancheProblems) : undefined,
    problems.length
      ? h(
          "ol",
          {},
          problems.map((p) => problem(p)),
        )
      : undefined,
  ]);
}

function dangerRow(r: DangerRating): HTMLElement {
  const rating = DANGER_RATINGS[r.mainValue!];
  const n = rating.warnLevelNumber;
  return h("tr", { title: uiLang === "en" ? rating.text : "" }, [
    h("th", {}, capitalize(formatElevation(r.elevation))),
    h("td", { className: "scale" }, "■".repeat(n) + "□".repeat(5 - n)),
    h("td", {}, [h("b", {}, String(n || "–")), " ", label(r.mainValue!)]),
  ]);
}

function problem(p: AvalancheProblem): HTMLElement {
  const id = p.problemType.replace(/_/g, "-");
  const facts = t.problemFacts({
    stability: p.snowpackStability && t.stability[p.snowpackStability],
    frequency: p.frequency && t.frequency[p.frequency],
    size: p.avalancheSize ? t.sizes[p.avalancheSize] : undefined,
  });
  return h("li", {}, [
    h(
      "a",
      {
        href: `https://www.avalanches.org/standards/avalanche-problems/#${id}`,
        className: "smallcaps",
      },
      t.problems[p.problemType],
    ),
    p.validTimePeriod && p.validTimePeriod !== "all_day"
      ? ` (${t.periods[p.validTimePeriod].toLocaleLowerCase(uiLang)})`
      : "",
    h("br"),
    `${formatAspects(p.aspects)}, ${formatElevation(p.elevation)}.`,
    facts.length ? h("br") : undefined,
    facts.length ? capitalize(facts.join(", ")) + "." : "",
    ...(p.comment ? paragraphs(p.comment).map((t) => h("p", {}, t)) : []),
  ]);
}

function section(title: string, texts?: Texts, heading = true): HTMLElement[] {
  if (!texts?.comment && !texts?.highlights) return [];
  return [
    heading ? h("h3", {}, title) : undefined,
    texts.highlights && heading ? h("p", { className: "highlight" }, texts.highlights) : undefined,
    ...paragraphs(texts.comment).map((t) => h("p", {}, t)),
  ].filter((e) => !!e);
}

function tendency(x?: Tendency): HTMLElement[] {
  if (!x) return [];
  const until = x.validTime?.endTime;
  const title = until
    ? t.outlookFor(
        until.toLocaleDateString(uiLang, { weekday: "long", month: "long", day: "numeric" }),
      )
    : t.outlook;
  return [
    h("h3", {}, title),
    x.tendencyType
      ? h("p", { className: "highlight" }, t.tendencyTypes[x.tendencyType])
      : undefined,
    ...[x.highlights, ...paragraphs(x.comment)].filter(Boolean).map((s) => h("p", {}, s!)),
  ].filter((e) => !!e);
}

function dangerPatterns(b: AvalancheBulletin): HTMLElement | undefined {
  const patterns: string[] = b.customData?.LWD_Tyrol?.dangerPatterns ?? [];
  if (!patterns.length) return;
  return h("p", { className: "patterns" }, [
    h("span", { className: "smallcaps" }, t.dangerPatterns),
    patterns
      .map((p) => `${p.replace("DP", t.patternPrefix + " ")} — ${t.patterns[p] ?? p}`)
      .join("; ") + ".",
  ]);
}

function formatElevation(e?: ElevationBoundaryOrBand): string {
  const f = (x: string) =>
    /^\d+$/.test(x) ? `${Number(x).toLocaleString(uiLang)} m` : x === "treeline" ? t.treeline : x;
  const { lowerBound: lo, upperBound: hi } = e ?? {};
  if (lo && hi) return t.between(f(lo), f(hi));
  if (lo) return t.above(f(lo));
  if (hi) return t.below(f(hi));
  return t.allElevations;
}

function formatAspects(aspects?: Aspect[]): string {
  const set = new Set<Aspect>(aspects?.filter((a) => a !== "n/a"));
  if (!set.size || set.size === 8) return t.allAspects;
  // start the clockwise sequence right after an omitted aspect
  const i = ASPECTS.findIndex((a, i) => set.has(a) && !set.has(ASPECTS[(i + 7) % 8]));
  const ordered = [...ASPECTS.slice(i), ...ASPECTS.slice(0, i)].filter((a) => set.has(a));
  return t.someAspects(ordered.map((a) => t.aspects[ASPECTS.indexOf(a)]).join("–"));
}

function maxDangerValue(b: AvalancheBulletin): DangerRatingValue | undefined {
  return b.dangerRatings
    ?.map((r) => r.mainValue)
    .filter((v) => !!v)
    .sort((x, y) => DANGER_RATINGS[y].warnLevelNumber - DANGER_RATINGS[x].warnLevelNumber)[0];
}

function maxDanger(b: AvalancheBulletin): number {
  const v = maxDangerValue(b);
  return v ? DANGER_RATINGS[v].warnLevelNumber : 0;
}

function label(v: DangerRatingValue): string {
  return t.dangerRatings[v];
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Converts bulletin HTML (paragraphs separated by `<br/>`) into plain-text paragraphs. */
function paragraphs(html?: string): string[] {
  if (!html) return [];
  return html
    .split(/(?:<br\s*\/?>\s*)+/i)
    .map((p) => new DOMParser().parseFromString(p, "text/html").body.textContent?.trim() ?? "")
    .filter((p) => !!p);
}

function formatDate(d: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(d + "T12:00:00Z").toLocaleDateString(uiLang, { ...options, timeZone: "UTC" });
}

function formatDateTime(d: Date): string {
  return d.toLocaleString(uiLang, { dateStyle: "medium", timeStyle: "short" });
}

function shiftDate(d: string, days: number): string {
  const x = new Date(d + "T12:00:00Z");
  x.setUTCDate(x.getUTCDate() + days);
  return x.toISOString().slice(0, 10);
}

function defaultDate(): string {
  const now = new Date();
  if (now.getHours() >= 17) now.setDate(now.getDate() + 1); // tomorrow
  return now.toISOString().slice(0, 10);
}

function langLink(l: string): string {
  const p = new URLSearchParams(params);
  p.set("lang", l);
  p.delete("source");
  return "?" + p;
}

function link(d: string): string {
  const p = new URLSearchParams(params);
  p.set("date", d);
  p.delete("source");
  return "?" + p;
}

function toRoman(n: number): string {
  const map: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let s = "";
  for (const [v, r] of map) {
    while (n >= v) {
      s += r;
      n -= v;
    }
  }
  return s;
}

type Child = Node | string | undefined | false;

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  children: Child | Child[] = [],
): HTMLElementTagNameMap[K] {
  const el = Object.assign(document.createElement(tag), props);
  for (const c of [children].flat()) {
    if (c) el.append(c);
  }
  return el;
}

function regionName(id: string): string {
  return regionNames[id] ?? id;
}
