import { NZ_POLLS_BLACKOUT } from "../data/nz-polls";
import { switzerlandEntries } from "../../data/ch/search";
import { italySearchEntries } from "../data/italy/entries";
import { AU_INDEX_ENTRIES } from "../countries/au";
import { indexEntries as mexicoIndexEntries } from "../countries/mx";
import { gbSearchEntries } from "../data/gb/search";
import { absoluteUrl } from "../data/site";
import { autonomousCityMunicipality, pageMunicipalities } from "../data/spain/municipalities";
import {
  alphaCommunities,
  CITIES,
  PROVINCES,
  communityBySlug,
  provinceBySlug,
} from "../data/spain/places";
import { canadaIndexEntries } from "../countries/ca";
import { polandEntries } from "../../data/pl/paths";
import { countryHubIndex } from "../data/country-hubs";
import { HUBS, hubEn, hubHome, type HubCode } from "../data/new-hubs";
import type { Lang } from "../data/spain/types";

export const LANGS: Lang[] = ["es", "en"];

export function spainHome(lang: Lang): string {
  return `/es/${lang}/`;
}

export function communityPath(lang: Lang, slug: string): string {
  return `/es/${lang}/${slug}/`;
}

export function provincePath(lang: Lang, communitySlug: string, provinceSlug: string): string {
  return `/es/${lang}/${communitySlug}/${provinceSlug}/`;
}

export function municipalityPath(
  lang: Lang,
  communitySlug: string,
  provinceSlug: string,
  municipalitySlug: string,
): string {
  return `/es/${lang}/${communitySlug}/${provinceSlug}/${municipalitySlug}/`;
}

export type IndexEntry = {
  path: string;
  lang: string;
  title: string;
  kind: string;
  text: string;
};

const STATIC_EN: IndexEntry[] = [
  { path: "/", lang: "en-only", title: "Map the General", kind: "home", text: "live election results worldwide countries spain mexico poland italy united kingdom canada australia switzerland ireland norway sweden elections" },
  { path: "/pl/", lang: "en-only", title: "Poland", kind: "country", text: "Polska Poland Sejm Senat wojewodztwo" },
  { path: "/results/", lang: "en-only", title: "Election results live worldwide", kind: "page", text: "election results live worldwide latest counts next elections calendar spain new zealand israel" },
  { path: "/election-calendar/", lang: "en-only", title: "Election calendar: upcoming elections worldwide", kind: "page", text: "election calendar 2026 2027 upcoming elections worldwide polling day dates next election" },
  { path: "/search/", lang: "en-only", title: "Search", kind: "search", text: "search postcode municipio" },
  { path: "/countries/", lang: "en-only", title: "Country hubs", kind: "page", text: "country hubs election guides Australia Canada Spain Mexico" },
  { path: "/learn/", lang: "en-only", title: "Election explainers", kind: "page", text: "how elections work country guides explainers" },
  { path: "/sources/", lang: "en-only", title: "Sources and methodology", kind: "sources", text: "sources methodology official election authorities" },
  { path: "/about/", lang: "en-only", title: "About", kind: "legal", text: "unofficial independent guide" },
  { path: "/editorial-policy/", lang: "en-only", title: "Editorial and corrections policy", kind: "legal", text: "editorial policy corrections sources independence" },
  { path: "/image-policy/", lang: "en-only", title: "Image policy", kind: "legal", text: "image policy AI-generated photographs no official seals" },
  { path: "/disclaimer/", lang: "en-only", title: "Disclaimer", kind: "legal", text: "unofficial nonpartisan" },
  { path: "/privacy/", lang: "en-only", title: "Privacy", kind: "legal", text: "privacy GDPR cookies advertising ezoic consent analytics" },
  { path: "/terms/", lang: "en-only", title: "Terms of Use", kind: "legal", text: "terms" },
  { path: "/contact/", lang: "en-only", title: "Contact", kind: "legal", text: "contact error report" },
  { path: "/imprint/", lang: "en-only", title: "Legal notice", kind: "legal", text: "legal notice publisher election law" },
  { path: "/copyright/", lang: "en-only", title: "Copyright and corrections", kind: "legal", text: "copyright DMCA corrections content use" },
  { path: "/advertising/", lang: "en-only", title: "Advertising", kind: "legal", text: "advertising ezoic affiliate disclosure no endorsement" },
  { path: "/advertise/", lang: "en", title: "Advertise", kind: "page", text: "sponsor banner Israel election night 27-30 Oct 2026 exclusive non-political 1000" },
  { path: "/advertise/es/", lang: "es", title: "Anunciar", kind: "page", text: "patrocinio banner noche electoral Israel 27-30 oct 2026 exclusivo no político" },
  { path: "/es/", lang: "en-only", title: "Spain", kind: "country", text: "España Spain elecciones generales" },
];

function spainEntries(lang: Lang): IndexEntry[] {
  const home = spainHome(lang);
  const labels =
    lang === "es"
      ? {
          home: "España",
          elections: "Elecciones",
          election: "Elecciones a Cortes Generales del 29 de noviembre de 2026",
          parties: "Partidos",
          candidates: "Candidaturas",
          results: "Resultados",
          faq: "Preguntas frecuentes",
          sources: "Fuentes",
        }
      : {
          home: "Spain",
          elections: "Elections",
          election: "General election of 29 November 2026",
          parties: "Parties",
          candidates: "Candidates",
          results: "Results",
          faq: "FAQ",
          sources: "Sources",
        };
  const fixed: IndexEntry[] = [
    { path: home, lang, title: labels.home, kind: "country", text: "España Spain" },
    { path: `${home}elections/`, lang, title: labels.elections, kind: "elections", text: "elecciones elections" },
    {
      path: `${home}elections/cortes-generales-2026/`,
      lang,
      title: labels.election,
      kind: "election",
      text: "Congreso Senado 29 noviembre 2026 Real Decreto 806/2026",
    },
    { path: `${home}parties/`, lang, title: labels.parties, kind: "parties", text: "partidos parties" },
    { path: `${home}candidates/`, lang, title: labels.candidates, kind: "candidates", text: "candidaturas candidates BOE" },
    { path: `${home}results/`, lang, title: labels.results, kind: "results", text: "resultados escrutinio" },
    { path: `${home}faq/`, lang, title: labels.faq, kind: "faq", text: "faq preguntas" },
    { path: `${home}sources/`, lang, title: labels.sources, kind: "sources", text: "fuentes sources BOE INE" },
  ];
  const communities = alphaCommunities().map((community) => ({
    path: communityPath(lang, community.slug),
    lang,
    title: community.officialName,
    kind: community.kind,
    text: `${community.officialName} ${community.parliamentName}`,
  }));
  const provinces = PROVINCES.map((province) => {
    const community = communityBySlug(province.communitySlug);
    return {
      path: provincePath(lang, province.communitySlug, province.slug),
      lang,
      title: province.decreeName,
      kind: "province",
      text: `${province.decreeName} ${province.capital} ${community?.officialName ?? ""} ${province.ineCode}`,
    };
  });
  const cities = CITIES.map((city) => ({
    path: communityPath(lang, city.slug),
    lang,
    title: city.decreeName,
    kind: "city",
    text: `${city.decreeName} ${autonomousCityMunicipality(city.slug)?.code ?? ""}`,
  }));
  const municipalities = pageMunicipalities().map((municipality) => {
    const province = provinceBySlug(municipality.provinceSlug);
    const community = communityBySlug(municipality.communitySlug);
    return {
      path: municipalityPath(lang, municipality.communitySlug, municipality.provinceSlug, municipality.slug),
      lang,
      title: municipality.name,
      kind: "municipality",
      text: `${municipality.name} ${municipality.code} ${province?.decreeName ?? ""} ${community?.officialName ?? ""}`,
    };
  });
  return [...fixed, ...communities, ...provinces, ...cities, ...municipalities];
}

/** Country modules under src/countries/. Keep every country's entries. */
function registryEntries(): IndexEntry[] {
  return [...mexicoIndexEntries()];
}

const HUB_CODES: HubCode[] = ["ie", "no", "se", "br", "rs", "il", "tw", "kg"];

function hubIndexEntries(): IndexEntry[] {
  return HUB_CODES.flatMap((code) => {
    const hub = HUBS[code];
    const home = hubHome(code);
    const en = hubEn(code);
    const elections = hubEn(code, "elections");
    const election = hubEn(code, `elections/${hub.electionSlug}`);
    return [
      { path: home, lang: "en-only", title: hub.name, kind: "country", text: `${hub.name} ${hub.blurb}` },
      { path: en, lang: "en", title: hub.name, kind: "country", text: hub.blurb },
      { path: elections, lang: "en", title: `Elections in ${hub.name}`, kind: "elections", text: hub.electionName },
      { path: election, lang: "en", title: hub.electionName, kind: "election", text: `${hub.name} ${hub.electionName}` },
      ...(code === "ie"
        ? [{ path: "/ie/en/elections/seanad-2026/", lang: "en", title: "Seanad Éireann bye-election, 6 November 2026", kind: "election", text: "Seanad Éireann bye-election 6 November 2026 Cultural and Educational Panel Oireachtas" }]
        : []),
      ...(code === "br"
        ? [{ path: "/br/pt/elections/geral-2026/", lang: "pt", title: "Eleição geral de 2026 no Brasil", kind: "election", text: "Brasil eleição geral 4 de outubro 25 de outubro 2026 TSE" }]
        : []),
      ...(code === "rs"
        ? [
            { path: "/rs/sr/elections/narodna-skupstina-2026/", lang: "sr", title: "Izbori za Narodnu skupštinu, 25. oktobar 2026", kind: "election", text: "Srbija Narodna skupština 25. oktobar 2026 RIK" },
            { path: "/rs/sr/elections/predsednicki-2026/", lang: "sr", title: "Izbori za predsednika Republike 2026", kind: "election", text: "Srbija predsednički izbori 2026 datum nije raspisan 27. decembar" },
            { path: "/rs/en/elections/president-2026/", lang: "en", title: "Serbia presidential election 2026", kind: "election", text: "Serbia presidential election 2026 no polling day 27 December" },
          ]
        : []),
      ...(code === "il"
        ? [{ path: "/il/he/elections/knesset-2026/", lang: "he", title: "הבחירות לכנסת ה-26, 27 באוקטובר 2026", kind: "election", text: "ישראל בחירות כנסת 27 באוקטובר 2026" }]
        : []),
      ...(code === "tw"
        ? [{ path: "/tw/zh/elections/difang-gongzhi-2026/", lang: "zh", title: "地方公職人員選舉，2026年11月28日", kind: "election", text: "臺灣 地方公職人員選舉 2026年11月28日 中央選舉委員會" }]
        : []),
      { path: hubEn(code, "faq"), lang: "en", title: `${hub.name} questions`, kind: "faq", text: `${hub.name} faq` },
      { path: hubEn(code, "sources"), lang: "en", title: `${hub.name} sources`, kind: "sources", text: `${hub.name} official sources` },
    ];
  });
}

export function searchIndex(): IndexEntry[] {
  const seen = new Set<string>();
  const rows = [
    ...STATIC_EN,
    ...spainEntries("en"),
    ...spainEntries("es"),
    ...gbSearchEntries(),
    ...polandEntries("en"),
    ...polandEntries("pl"),
    ...registryEntries(),
    ...AU_INDEX_ENTRIES,
    ...italySearchEntries(),
    ...canadaIndexEntries(),
    ...switzerlandEntries(),
    ...hubIndexEntries(),
    ...countryHubIndex(),
    { path: "/il/he/results/", lang: "he", title: "תוצאות הבחירות 2026", kind: "election", text: "תוצאות הבחירות לכנסת 2026 ועדת הבחירות המרכזית" },
    { path: "/nz/en/electorates/", lang: "en", title: "New Zealand electorates and candidates 2026", kind: "election", text: "New Zealand 2026 electorates candidates general Māori electorate vote" },
    { path: "/nz/en/parties/", lang: "en", title: "New Zealand parties on the party vote 2026", kind: "election", text: "New Zealand 2026 registered parties party vote MMP threshold" },
    { path: "/nz/en/results-night/", lang: "en", title: "How New Zealand results night works", kind: "election", text: "New Zealand election night preliminary results special votes official count 27 November" },
    { path: "/nz/en/preview/", lang: "en", title: "New Zealand election 2026 preview", kind: "election", text: "New Zealand general election 2026 preview MMP parties what to watch" },
    { path: "/nz/en/results/", lang: "en", title: "NZ election results 2026: New Zealand election results live", kind: "election", text: "NZ election results live New Zealand election results who won the NZ election New Zealand election 2026 general election date 7 November" },
    ...(NZ_POLLS_BLACKOUT ? [] : [{ path: "/nz/en/polls/", lang: "en", title: "New Zealand polls 2026: polling average", kind: "election", text: "New Zealand 2026 opinion polls polling average party vote" }]),
    { path: "/us/en/live/", lang: "en", title: "US midterm election results live 2026", kind: "election", text: "US midterm election results live 2026 House Senate governor official state results" },
    { path: "/il/en/results/", lang: "en", title: "Israel election results 2026", kind: "election", text: "Israel Knesset election results 2026 live" },
  ];
  return rows.filter((row) => {
    if (seen.has(row.path)) return false;
    seen.add(row.path);
    return true;
  });
}

export function allPublicPaths(): string[] {
  return searchIndex().map((item) => item.path);
}

export function absolutePaths(): string[] {
  return allPublicPaths().map((path) => absoluteUrl(path));
}
