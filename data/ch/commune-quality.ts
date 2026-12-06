import { CANTONS } from "./cantons";
import { COMMUNES } from "./communes";
import { communePath } from "./search";
import { CH_LANGS } from "./types";

/**
 * A Switzerland commune leaf is indexable only when this map holds a value
 * that belongs to that commune alone and is an electorate, a result, an
 * office, or a boundary. A BFS number, a name, a short name, a valid from
 * date, a shared district, and a sentence copied for the whole canton do
 * not count.
 *
 * Empty on 6 December 2026. The historized commune register does not carry
 * those four fields, and no commune level source for them has been read into
 * this file. Fill a field from a source that was actually read, with the
 * date of that reading in the string, and the four language URLs return to
 * the sitemap on the next build. Do not invent a figure.
 */
export const COMMUNE_LOCAL_VALUES: Record<
  string,
  { electorate?: string; result?: string; office?: string; boundary?: string }
> = {};

export const COMMUNE_QUALITY_CHECKED_ON = "2026-12-06";

export function communeHasLocalValue(bfs: string): boolean {
  const row = COMMUNE_LOCAL_VALUES[bfs];
  if (!row) return false;
  return [row.electorate, row.result, row.office, row.boundary].some((item) => Boolean(item && item.trim()));
}

let excluded: Set<string> | null = null;

/** Language versions of commune leaves that must stay noindex,follow and out of the sitemap. */
export function excludedCommuneLeafPaths(): Set<string> {
  if (excluded) return excluded;
  const slugByAbbr = new Map(CANTONS.map((canton) => [canton.abbr, canton.slug]));
  const paths = new Set<string>();
  for (const lang of CH_LANGS) {
    for (const commune of COMMUNES) {
      if (communeHasLocalValue(commune.bfs)) continue;
      const cantonSlug = slugByAbbr.get(commune.canton);
      if (!cantonSlug) throw new Error(`No canton slug for ${commune.canton}`);
      paths.add(communePath(lang, cantonSlug, commune.districtSlug, commune.slug));
    }
  }
  excluded = paths;
  return paths;
}
