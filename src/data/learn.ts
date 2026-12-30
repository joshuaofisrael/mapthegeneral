import { countryGuide } from "@/data/guides/copy";

export type LearnCard = {
  slug: string;
  name: string;
  href: string;
  sourcesHref: string;
  title: string;
  description: string;
};

const ENGLISH_HUB: Record<string, { name: string; href: string; sourcesHref: string }> = {
  au: { name: "Australia", href: "/au/en/", sourcesHref: "/au/en/sources/" },
  br: { name: "Brazil", href: "/br/en/", sourcesHref: "/br/en/sources/" },
  ca: { name: "Canada", href: "/ca/en/", sourcesHref: "/ca/en/sources/" },
  ch: { name: "Switzerland", href: "/ch/en/", sourcesHref: "/ch/en/sources/" },
  es: { name: "Spain", href: "/es/en/", sourcesHref: "/es/en/sources/" },
  gb: { name: "United Kingdom", href: "/gb/en/", sourcesHref: "/gb/en/sources/" },
  ie: { name: "Ireland", href: "/ie/en/", sourcesHref: "/ie/en/sources/" },
  il: { name: "Israel", href: "/il/en/", sourcesHref: "/il/en/sources/" },
  it: { name: "Italy", href: "/it/en/", sourcesHref: "/it/en/sources/" },
  kg: { name: "Kyrgyzstan", href: "/kg/en/", sourcesHref: "/kg/en/sources/" },
  mx: { name: "Mexico", href: "/mx/en/", sourcesHref: "/mx/en/sources/" },
  no: { name: "Norway", href: "/no/en/", sourcesHref: "/no/en/sources/" },
  pl: { name: "Poland", href: "/pl/en/", sourcesHref: "/pl/en/" },
  rs: { name: "Serbia", href: "/rs/en/", sourcesHref: "/rs/en/sources/" },
  se: { name: "Sweden", href: "/se/en/", sourcesHref: "/se/en/sources/" },
  tw: { name: "Taiwan", href: "/tw/en/", sourcesHref: "/tw/en/sources/" },
};

/** Country explainers already published on each English hub. */
export function learnCards(): LearnCard[] {
  return Object.entries(ENGLISH_HUB)
    .flatMap(([slug, hub]) => {
      const guide = countryGuide(slug, "en");
      if (!guide) return [];
      return [
        {
          slug,
          name: hub.name,
          href: `${hub.href}#how-elections-work`,
          sourcesHref: hub.sourcesHref,
          title: guide.title,
          description: guide.intro,
        },
      ];
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const LEARN_EXTRA = [
  {
    href: "/nz/en/preview/",
    title: "New Zealand’s 2026 general election: what is being decided",
    description:
      "A nonpartisan preview of the 7 November 2026 general election: the 2023 result, the parties, the MMP thresholds and what to watch on results night.",
  },
  {
    href: "/nz/en/results-night/",
    title: "How New Zealand results night works",
    description:
      "How preliminary results, special votes and the official count are published after polls close, from the Electoral Commission pages cited on that article.",
  },
  {
    href: "/results/",
    title: "How this site labels a count",
    description:
      "Results pages copy figures from the official election authority, or a named outlet carrying its data, and label each figure preliminary or official final.",
  },
] as const;
