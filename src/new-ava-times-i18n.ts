import type {
  AvalancheProblemType,
  DangerRatingValue,
  TendencyType,
  ValidTimePeriod,
} from "./caaml";

// Avalanche terminology follows the EAWS glossary as used by albina-website (app/i18n/caaml/*.json).

export const LANGS = ["en", "de", "it", "fr", "sl"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  de: "Deutsch",
  it: "Italiano",
  fr: "Français",
  sl: "Slovenščina",
};

type Messages = {
  motto: [string, string];
  today: (n: number, label: string) => string;
  tendency: (t: string) => string;
  volume: (vol: string, no: string) => string;
  yesterday: string;
  tomorrow: string;
  noEdition: string;
  noBulletin: (region: string) => string;
  loadFailed: (region: string) => string;
  unofficialSource: (host: string) => string;
  elsewhere: string;
  printedFrom: string;
  disclaimer: string;
  andMore: (n: number) => string;
  dangerLevel: (label: string) => string;
  avalancheBulletin: string;
  by: (name: string) => string;
  published: (d: string) => string;
  validUntil: (d: string) => string;
  updatedEdition: string;
  avalancheActivity: string;
  snowpack: string;
  weatherReview: string;
  weatherForecast: string;
  travelAdvisory: string;
  regions: string;
  dangerPatterns: string;
  theDanger: string;
  avalancheProblems: string;
  outlook: string;
  outlookFor: (date: string) => string;
  tendencyTypes: Record<TendencyType, string>;
  periods: Record<ValidTimePeriod, string>;
  dangerRatings: Record<DangerRatingValue, string>;
  problems: Record<AvalancheProblemType, string>;
  patterns: Record<string, string>;
  /** prefix used for danger pattern numbers, e.g. "DP" or "GM" */
  patternPrefix: string;
  /** clockwise from N */
  aspects: [string, string, string, string, string, string, string, string];
  allAspects: string;
  someAspects: (list: string) => string;
  treeline: string;
  allElevations: string;
  above: (x: string) => string;
  below: (x: string) => string;
  between: (lo: string, hi: string) => string;
  stability: Record<string, string>;
  frequency: Record<string, string>;
  /** index 1–5 */
  sizes: string[];
  problemFacts: (f: { stability?: string; frequency?: string; size?: string }) => string[];
};

const en: Messages = {
  motto: ["“All the Danger", "That’s Fit to Print”"],
  today: (n, label) => `Today: ${n}, ${label}`,
  tendency: (t) => `Tendency: ${t}`,
  volume: (vol, no) => `VOL. ${vol} . . . No. ${no}`,
  yesterday: "‹ Yesterday",
  tomorrow: "Tomorrow ›",
  noEdition: "No Edition Printed Today",
  noBulletin: (region) => `No avalanche bulletin could be found for ${region}.`,
  loadFailed: (region) =>
    `The avalanche bulletin for ${region} could not be loaded. Please try again later.`,
  unofficialSource: (host) =>
    `Unofficial source: this content was loaded from ${host} and is not an official avalanche bulletin.`,
  elsewhere: "Elsewhere in the Mountains",
  printedFrom: "Printed from the official avalanche bulletin: ",
  disclaimer:
    "Avalanche bulletins are forecasts. Readers venturing into the backcountry do so at their own risk and are advised to assess local conditions.",
  andMore: (n) => `and ${n} more`,
  dangerLevel: (label) => `Danger Level ${label}`,
  avalancheBulletin: "Avalanche Bulletin",
  by: (name) => `By ${name.toUpperCase()}`,
  published: (d) => `Published ${d}`,
  validUntil: (d) => `Valid until ${d}`,
  updatedEdition: "Updated edition",
  avalancheActivity: "Avalanche Activity",
  snowpack: "Snowpack",
  weatherReview: "Weather Review",
  weatherForecast: "Weather Forecast",
  travelAdvisory: "Travel Advisory",
  regions: "Regions: ",
  dangerPatterns: "Danger patterns: ",
  theDanger: "The Danger",
  avalancheProblems: "Avalanche Problems",
  outlook: "Outlook",
  outlookFor: (date) => `Outlook for ${date}`,
  tendencyTypes: {
    increasing: "Danger increasing.",
    steady: "Danger remains steady.",
    decreasing: "Danger decreasing.",
  },
  periods: { all_day: "All day", earlier: "Morning", later: "Afternoon" },
  dangerRatings: {
    low: "Low",
    moderate: "Moderate",
    considerable: "Considerable",
    high: "High",
    very_high: "Very high",
    no_snow: "No snow",
    no_rating: "No rating",
  },
  problems: {
    new_snow: "New snow",
    wind_slab: "Wind slab",
    persistent_weak_layers: "Persistent weak layers",
    wet_snow: "Wet snow",
    gliding_snow: "Gliding snow",
    cornices: "Cornices",
    favourable_situation: "Favourable situation",
    no_distinct_avalanche_problem: "No distinct avalanche problem",
  },
  patternPrefix: "DP",
  patterns: {
    DP1: "deep persistent weak layer",
    DP2: "gliding snow",
    DP3: "rain",
    DP4: "cold following warm / warm following cold",
    DP5: "snowfall after a prolonged period of cold",
    DP6: "cold, loose snow and wind",
    DP7: "snow-poor zones in snow-rich surrounding",
    DP8: "surface hoar blanketed with snow",
    DP9: "graupel blanketed with snow",
    DP10: "springtime scenario",
  },
  aspects: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
  allAspects: "All aspects",
  someAspects: (list) => `${list} aspects`,
  treeline: "the treeline",
  allElevations: "all elevations",
  above: (x) => `above ${x}`,
  below: (x) => `below ${x}`,
  between: (lo, hi) => `between ${lo} and ${hi}`,
  stability: { good: "good", fair: "fair", poor: "poor", very_poor: "very poor" },
  frequency: { none: "no", few: "few", some: "some", many: "many" },
  sizes: ["", "small", "medium", "large", "very large", "extremely large"],
  problemFacts: ({ stability, frequency, size }) =>
    [
      stability && `stability ${stability}`,
      frequency && `${frequency} avalanches`,
      size && `${size} in size`,
    ].filter((s): s is string => !!s),
};

const de: Messages = {
  motto: ["„Alle Gefahren,", "die sich drucken lassen“"],
  today: (n, label) => `Heute: ${n}, ${label}`,
  tendency: (t) => `Tendenz: ${t}`,
  volume: (vol, no) => `JAHRGANG ${vol} . . . Nr. ${no}`,
  yesterday: "‹ Gestern",
  tomorrow: "Morgen ›",
  noEdition: "Heute keine Ausgabe",
  noBulletin: (region) => `Für ${region} wurde kein Lawinenlagebericht gefunden.`,
  loadFailed: (region) =>
    `Der Lawinenlagebericht für ${region} konnte nicht geladen werden. Bitte später erneut versuchen.`,
  unofficialSource: (host) =>
    `Inoffizielle Quelle: Dieser Inhalt stammt von ${host} und ist kein offizieller Lawinenlagebericht.`,
  elsewhere: "Aus den übrigen Bergen",
  printedFrom: "Gedruckt nach dem offiziellen Lawinenlagebericht: ",
  disclaimer:
    "Lawinenlageberichte sind Prognosen. Wer sich ins freie Gelände begibt, tut dies auf eigene Gefahr und sollte die Verhältnisse vor Ort beurteilen.",
  andMore: (n) => `und ${n} weitere`,
  dangerLevel: (label) => `Gefahrenstufe ${label}`,
  avalancheBulletin: "Lawinenlagebericht",
  by: (name) => `Von ${name.toUpperCase()}`,
  published: (d) => `Veröffentlicht ${d}`,
  validUntil: (d) => `Gültig bis ${d}`,
  updatedEdition: "Aktualisierte Ausgabe",
  avalancheActivity: "Lawinengefahr",
  snowpack: "Schneedecke",
  weatherReview: "Wetterrückblick",
  weatherForecast: "Wettervorhersage",
  travelAdvisory: "Gelände- und Tourenhinweise",
  regions: "Regionen: ",
  dangerPatterns: "Gefahrenmuster: ",
  theDanger: "Die Gefahr",
  avalancheProblems: "Lawinenprobleme",
  outlook: "Ausblick",
  outlookFor: (date) => `Ausblick auf ${date}`,
  tendencyTypes: {
    increasing: "Lawinengefahr steigt.",
    steady: "Lawinengefahr bleibt gleich.",
    decreasing: "Lawinengefahr nimmt ab.",
  },
  periods: { all_day: "Den ganzen Tag", earlier: "Vormittag", later: "Nachmittag" },
  dangerRatings: {
    low: "Gering",
    moderate: "Mäßig",
    considerable: "Erheblich",
    high: "Groß",
    very_high: "Sehr groß",
    no_snow: "Kein Schnee",
    no_rating: "Keine Beurteilung",
  },
  problems: {
    new_snow: "Neuschnee",
    wind_slab: "Triebschnee",
    persistent_weak_layers: "Altschnee",
    wet_snow: "Nassschnee",
    gliding_snow: "Gleitschnee",
    cornices: "Wechten",
    favourable_situation: "Günstige Situation",
    no_distinct_avalanche_problem: "Kein ausgeprägtes Lawinenproblem",
  },
  patternPrefix: "GM",
  patterns: {
    DP1: "bodennahe Schwachschicht",
    DP2: "Gleitschnee",
    DP3: "Regen auf Schnee",
    DP4: "kalt auf warm / warm auf kalt",
    DP5: "Schnee nach langer Kälteperiode",
    DP6: "lockerer Schnee und Wind",
    DP7: "schneearm neben schneereich",
    DP8: "eingeschneiter Oberflächenreif",
    DP9: "eingeschneiter Graupel",
    DP10: "Frühjahrssituation",
  },
  aspects: ["N", "NO", "O", "SO", "S", "SW", "W", "NW"],
  allAspects: "Alle Expositionen",
  someAspects: (list) => `Expositionen ${list}`,
  treeline: "der Waldgrenze",
  allElevations: "alle Höhenlagen",
  above: (x) => `oberhalb ${x}`,
  below: (x) => `unterhalb ${x}`,
  between: (lo, hi) => `zwischen ${lo} und ${hi}`,
  stability: { good: "gut", fair: "mittel", poor: "schlecht", very_poor: "sehr schlecht" },
  frequency: { none: "keine", few: "wenige", some: "einige", many: "viele" },
  sizes: ["", "klein", "mittel", "groß", "sehr groß", "extrem groß"],
  problemFacts: ({ stability, frequency, size }) =>
    [
      stability && `Schneedeckenstabilität ${stability}`,
      frequency && `${frequency} Gefahrenstellen`,
      size && `Lawinengröße ${size}`,
    ].filter((s): s is string => !!s),
};

const it: Messages = {
  motto: ["«Tutto il pericolo", "che merita di essere stampato»"],
  today: (n, label) => `Oggi: ${n}, ${label}`,
  tendency: (t) => `Tendenza: ${t}`,
  volume: (vol, no) => `ANNO ${vol} . . . N. ${no}`,
  yesterday: "‹ Ieri",
  tomorrow: "Domani ›",
  noEdition: "Oggi nessuna edizione",
  noBulletin: (region) => `Nessun bollettino valanghe trovato per ${region}.`,
  loadFailed: (region) =>
    `Impossibile caricare il bollettino valanghe per ${region}. Riprovare più tardi.`,
  unofficialSource: (host) =>
    `Fonte non ufficiale: questo contenuto proviene da ${host} e non è un bollettino valanghe ufficiale.`,
  elsewhere: "Dalle altre montagne",
  printedFrom: "Stampato dal bollettino valanghe ufficiale: ",
  disclaimer:
    "I bollettini valanghe sono previsioni. Chi si avventura fuori pista lo fa a proprio rischio ed è invitato a valutare le condizioni locali.",
  andMore: (n) => `e altre ${n}`,
  dangerLevel: (label) => `Grado di pericolo ${label}`,
  avalancheBulletin: "Bollettino valanghe",
  by: (name) => `Di ${name.toUpperCase()}`,
  published: (d) => `Pubblicato ${d}`,
  validUntil: (d) => `Valido fino a ${d}`,
  updatedEdition: "Edizione aggiornata",
  avalancheActivity: "Pericolo valanghe",
  snowpack: "Manto nevoso",
  weatherReview: "Meteo passato",
  weatherForecast: "Previsioni meteo",
  travelAdvisory: "Consigli di comportamento",
  regions: "Regioni: ",
  dangerPatterns: "Situazioni tipo: ",
  theDanger: "Il pericolo",
  avalancheProblems: "Problemi valanghivi",
  outlook: "Tendenza",
  outlookFor: (date) => `Tendenza per ${date}`,
  tendencyTypes: {
    increasing: "Pericolo valanghe in aumento.",
    steady: "Pericolo valanghe stabile.",
    decreasing: "Pericolo valanghe in diminuzione.",
  },
  periods: { all_day: "Tutto il giorno", earlier: "Mattino", later: "Pomeriggio" },
  dangerRatings: {
    low: "Debole",
    moderate: "Moderato",
    considerable: "Marcato",
    high: "Forte",
    very_high: "Molto forte",
    no_snow: "Nessuna neve",
    no_rating: "Nessuna valutazione",
  },
  problems: {
    new_snow: "Neve fresca",
    wind_slab: "Neve ventata",
    persistent_weak_layers: "Strati deboli persistenti",
    wet_snow: "Neve bagnata",
    gliding_snow: "Valanghe di slittamento",
    cornices: "Cornici",
    favourable_situation: "Situazione favorevole",
    no_distinct_avalanche_problem: "Nessun problema valanghivo evidente",
  },
  patternPrefix: "ST",
  patterns: {
    DP1: "strato debole persistente basale",
    DP2: "neve da slittamento",
    DP3: "pioggia su neve",
    DP4: "freddo su caldo / caldo su freddo",
    DP5: "neve dopo un lungo periodo di freddo",
    DP6: "neve a debole coesione e vento",
    DP7: "passaggio da poca a molta neve",
    DP8: "brina di superficie sepolta",
    DP9: "neve pallottolare sepolta",
    DP10: "situazione primaverile",
  },
  aspects: ["N", "NE", "E", "SE", "S", "SO", "O", "NO"],
  allAspects: "Tutte le esposizioni",
  someAspects: (list) => `Esposizioni ${list}`,
  treeline: "il limite del bosco",
  allElevations: "tutte le quote",
  above: (x) => `sopra ${x}`,
  below: (x) => `sotto ${x}`,
  between: (lo, hi) => `tra ${lo} e ${hi}`,
  stability: { good: "buona", fair: "discreta", poor: "scarsa", very_poor: "molto scarsa" },
  frequency: { none: "pochissimi", few: "pochi", some: "alcuni", many: "molti" },
  sizes: ["", "piccole", "medie", "grandi", "molto grandi", "estremamente grandi"],
  problemFacts: ({ stability, frequency, size }) =>
    [
      stability && `stabilità del manto nevoso ${stability}`,
      frequency && `${frequency} punti pericolosi`,
      size && `valanghe ${size}`,
    ].filter((s): s is string => !!s),
};

const fr: Messages = {
  motto: ["« Tout le danger", "digne d’être imprimé »"],
  today: (n, label) => `Aujourd’hui : ${n}, ${label}`,
  tendency: (t) => `Tendance : ${t}`,
  volume: (vol, no) => `VOL. ${vol} . . . N° ${no}`,
  yesterday: "‹ Hier",
  tomorrow: "Demain ›",
  noEdition: "Pas d’édition aujourd’hui",
  noBulletin: (region) => `Aucun bulletin d’avalanches trouvé pour ${region}.`,
  loadFailed: (region) =>
    `Le bulletin d’avalanches pour ${region} n’a pas pu être chargé. Veuillez réessayer plus tard.`,
  unofficialSource: (host) =>
    `Source non officielle : ce contenu provient de ${host} et n’est pas un bulletin d’avalanches officiel.`,
  elsewhere: "Ailleurs dans les montagnes",
  printedFrom: "Imprimé d’après le bulletin d’avalanches officiel : ",
  disclaimer:
    "Les bulletins d’avalanches sont des prévisions. Les lecteurs qui s’aventurent hors des pistes le font à leurs propres risques et sont invités à évaluer les conditions locales.",
  andMore: (n) => `et ${n} autres`,
  dangerLevel: (label) => `Degré de danger ${label}`,
  avalancheBulletin: "Bulletin d’avalanches",
  by: (name) => `Par ${name.toUpperCase()}`,
  published: (d) => `Publié le ${d}`,
  validUntil: (d) => `Valable jusqu’au ${d}`,
  updatedEdition: "Édition mise à jour",
  avalancheActivity: "Danger d’avalanche",
  snowpack: "Manteau neigeux",
  weatherReview: "Rétrospective météo",
  weatherForecast: "Prévisions météo",
  travelAdvisory: "Conseils sur le terrain et les parcours",
  regions: "Régions : ",
  dangerPatterns: "Modèles de danger : ",
  theDanger: "Le danger",
  avalancheProblems: "Situations avalancheuses typiques",
  outlook: "Tendance",
  outlookFor: (date) => `Tendance pour ${date}`,
  tendencyTypes: {
    increasing: "Augmentation du danger d’avalanche.",
    steady: "Danger d’avalanche constant.",
    decreasing: "Diminution du danger d’avalanche.",
  },
  periods: { all_day: "Toute la journée", earlier: "Matin", later: "Après-midi" },
  dangerRatings: {
    low: "Faible",
    moderate: "Limité",
    considerable: "Marqué",
    high: "Fort",
    very_high: "Très fort",
    no_snow: "Pas de neige",
    no_rating: "Pas d’évaluation",
  },
  problems: {
    new_snow: "Neige fraîche",
    wind_slab: "Neige soufflée",
    persistent_weak_layers: "Neige ancienne",
    wet_snow: "Neige mouillée",
    gliding_snow: "Avalanches de glissement",
    cornices: "Corniches",
    favourable_situation: "Situation favorable",
    no_distinct_avalanche_problem: "Pas de situation avalancheuse typique",
  },
  patternPrefix: "MD",
  patterns: {
    DP1: "sous-couche fragile persistante",
    DP2: "neige glissante",
    DP3: "pluie",
    DP4: "froid suivant chaud / chaud suivant froid",
    DP5: "chute de neige après une longue période de froid",
    DP6: "froid, neige légère et vent",
    DP7: "zones avec peu de neige à côté des zones enneigées",
    DP8: "givre de surface enneigé",
    DP9: "neige roulée enneigée",
    DP10: "situation de printemps",
  },
  aspects: ["N", "NE", "E", "SE", "S", "SO", "O", "NO"],
  allAspects: "Toutes les expositions",
  someAspects: (list) => `Expositions ${list}`,
  treeline: "la limite de la forêt",
  allElevations: "toutes les altitudes",
  above: (x) => `au-dessus de ${x}`,
  below: (x) => `au-dessous de ${x}`,
  between: (lo, hi) => `entre ${lo} et ${hi}`,
  stability: { good: "bonne", fair: "moyenne", poor: "mauvaise", very_poor: "très mauvaise" },
  frequency: { none: "aucun", few: "rares", some: "quelques", many: "nombreux" },
  sizes: [
    "",
    "petites avalanches",
    "avalanches moyennes",
    "grandes avalanches",
    "très grandes avalanches",
    "avalanches extrêmement grandes",
  ],
  problemFacts: ({ stability, frequency, size }) =>
    [
      stability && `stabilité du manteau neigeux ${stability}`,
      frequency && `${frequency} endroits dangereux`,
      size,
    ].filter((s): s is string => !!s),
};

const sl: Messages = {
  motto: ["»Vsa nevarnost,", "vredna tiska«"],
  today: (n, label) => `Danes: ${n}, ${label}`,
  tendency: (t) => `Obeti: ${t}`,
  volume: (vol, no) => `LETNIK ${vol} . . . Št. ${no}`,
  yesterday: "‹ Včeraj",
  tomorrow: "Jutri ›",
  noEdition: "Danes brez izdaje",
  noBulletin: (region) => `Za ${region} ni bilo mogoče najti plazovne napovedi.`,
  loadFailed: (region) =>
    `Plazovne napovedi za ${region} ni bilo mogoče naložiti. Poskusite znova pozneje.`,
  unofficialSource: (host) =>
    `Neuraden vir: ta vsebina je bila naložena z ${host} in ni uradna plazovna napoved.`,
  elsewhere: "Drugod v gorah",
  printedFrom: "Natisnjeno po uradni plazovni napovedi: ",
  disclaimer:
    "Plazovne napovedi so napovedi. Bralci, ki se odpravijo v neurejen teren, to storijo na lastno odgovornost in naj presodijo razmere na terenu.",
  andMore: (n) => `in še ${n}`,
  dangerLevel: (label) => `Stopnja nevarnosti ${label}`,
  avalancheBulletin: "Plazovna napoved",
  by: (name) => `Pripravil ${name.toUpperCase()}`,
  published: (d) => `Objavljeno ${d}`,
  validUntil: (d) => `Velja do ${d}`,
  updatedEdition: "Posodobljena izdaja",
  avalancheActivity: "Nevarnost plazov",
  snowpack: "Snežna odeja",
  weatherReview: "Pregled vremena",
  weatherForecast: "Vremenska napoved",
  travelAdvisory: "Nasvet za gibanje po gorah",
  regions: "Regije: ",
  dangerPatterns: "Vzorci nevarnosti: ",
  theDanger: "Nevarnost",
  avalancheProblems: "Plazovni problemi",
  outlook: "Obeti",
  outlookFor: (date) => `Obeti: ${date}`,
  tendencyTypes: {
    increasing: "Plazovna nevarnost se povečuje.",
    steady: "Plazovna nevarnost ostaja nespremenjena.",
    decreasing: "Plazovna nevarnost se zmanjšuje.",
  },
  periods: { all_day: "Cel dan", earlier: "Dopoldne", later: "Popoldne" },
  dangerRatings: {
    low: "Majhna",
    moderate: "Zmerna",
    considerable: "Znatna",
    high: "Velika",
    very_high: "Zelo velika",
    no_snow: "Ni snega",
    no_rating: "Brez ocene",
  },
  problems: {
    new_snow: "Nov sneg",
    wind_slab: "Napihan sneg",
    persistent_weak_layers: "Šibke plasti v starem snegu",
    wet_snow: "Moker sneg",
    gliding_snow: "Drseč sneg",
    cornices: "Opasti",
    favourable_situation: "Ugodne razmere",
    no_distinct_avalanche_problem: "Ni določljivega plazovnega problema",
  },
  patternPrefix: "VN",
  patterns: {
    DP1: "globoka trdoživa šibka plast",
    DP2: "drseč sneg",
    DP3: "dež",
    DP4: "ohladitev po toploti / otoplitev po mrazu",
    DP5: "sneženje po dolgem hladnem obdobju",
    DP6: "mrzel nesprijet sneg z vetrom",
    DP7: "območja s tanjšo snežno odejo, obkrožena z debelejšo",
    DP8: "zasnežen površinski srež",
    DP9: "zasnežena plast babjega pšena",
    DP10: "spomladanske razmere",
  },
  aspects: ["S", "SV", "V", "JV", "J", "JZ", "Z", "SZ"],
  allAspects: "Vse ekspozicije",
  someAspects: (list) => `Ekspozicije ${list}`,
  treeline: "gozdno mejo",
  allElevations: "na vseh višinah",
  above: (x) => `nad ${x}`,
  below: (x) => `pod ${x}`,
  between: (lo, hi) => `med ${lo} in ${hi}`,
  stability: { good: "dobra", fair: "zadovoljiva", poor: "slaba", very_poor: "zelo slaba" },
  frequency: { none: "nič", few: "redki", some: "nekaj", many: "veliko" },
  sizes: ["", "majhen", "srednji", "velik", "zelo velik", "izjemno velik"],
  problemFacts: ({ stability, frequency, size }) =>
    [
      stability && `stabilnost snežne odeje ${stability}`,
      frequency && `pogostost ${frequency}`,
      size && `velikost plazu ${size}`,
    ].filter((s): s is string => !!s),
};

export const MESSAGES: Record<Lang, Messages> = { en, de, it, fr, sl };

export function isLang(l: string): l is Lang {
  return (LANGS as readonly string[]).includes(l);
}

export async function loadRegionNames(lang: Lang): Promise<Record<string, string>> {
  const loaders: Record<Lang, () => Promise<{ default: Record<string, string> }>> = {
    en: () => import("@eaws/micro-regions_names/en.json"),
    de: () => import("@eaws/micro-regions_names/de.json"),
    it: () => import("@eaws/micro-regions_names/it.json"),
    fr: () => import("@eaws/micro-regions_names/fr.json"),
    sl: () => import("@eaws/micro-regions_names/sl.json"),
  };
  return (await loaders[lang]()).default;
}
