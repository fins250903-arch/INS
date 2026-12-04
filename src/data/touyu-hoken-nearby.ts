/**
 * Undirected geographic neighbors among the 45 kerosene pages.
 * Each page links to 4–6 others. Hokkaido and Okinawa have no page.
 * Bridge-linked islands stay in their prefecture; this list is prefecture to prefecture.
 */
import { TOUYU_HOKEN_REGIONS, touyuHokenPath, type TouyuHokenRegion } from './touyu-hoken';

const EDGES: readonly [string, string][] = [
  ['aomori', 'iwate'],
  ['aomori', 'akita'],
  ['aomori', 'miyagi'],
  ['aomori', 'yamagata'],
  ['iwate', 'akita'],
  ['iwate', 'miyagi'],
  ['iwate', 'yamagata'],
  ['miyagi', 'akita'],
  ['miyagi', 'yamagata'],
  ['miyagi', 'fukusima'],
  ['akita', 'yamagata'],
  ['yamagata', 'fukusima'],
  ['yamagata', 'niigata'],
  ['fukusima', 'niigata'],
  ['fukusima', 'ibaraki'],
  ['fukusima', 'totigi'],
  ['fukusima', 'gunnma'],
  ['ibaraki', 'totigi'],
  ['ibaraki', 'saitama'],
  ['ibaraki', 'tiba'],
  ['totigi', 'gunnma'],
  ['totigi', 'saitama'],
  ['gunnma', 'saitama'],
  ['gunnma', 'niigata'],
  ['saitama', 'tiba'],
  ['saitama', 'tokyou'],
  ['saitama', 'yamanasi'],
  ['tiba', 'tokyou'],
  ['tiba', 'kanagawa'],
  ['tokyou', 'kanagawa'],
  ['tokyou', 'yamanasi'],
  ['kanagawa', 'yamanasi'],
  ['kanagawa', 'sizuoka'],
  ['niigata', 'toyama'],
  ['niigata', 'nagano'],
  ['niigata', 'isikawa'],
  ['toyama', 'isikawa'],
  ['toyama', 'nagano'],
  ['toyama', 'gifu'],
  ['isikawa', 'fukui'],
  ['isikawa', 'gifu'],
  ['fukui', 'gifu'],
  ['fukui', 'siga'],
  ['fukui', 'kyouto'],
  ['yamanasi', 'nagano'],
  ['yamanasi', 'sizuoka'],
  ['nagano', 'gifu'],
  ['nagano', 'sizuoka'],
  ['nagano', 'aiti'],
  ['gifu', 'aiti'],
  ['gifu', 'siga'],
  ['sizuoka', 'aiti'],
  ['aiti', 'mie'],
  ['mie', 'siga'],
  ['mie', 'kyouto'],
  ['mie', 'nara'],
  ['mie', 'wakayama'],
  ['siga', 'kyouto'],
  ['kyouto', 'nara'],
  ['kyouto', 'osaka'],
  ['kyouto', 'hyougo'],
  ['osaka', 'nara'],
  ['osaka', 'hyougo'],
  ['osaka', 'wakayama'],
  ['nara', 'wakayama'],
  ['hyougo', 'tottori'],
  ['hyougo', 'okayama'],
  ['wakayama', 'tokushima'],
  ['wakayama', 'kouti'],
  ['tottori', 'simane'],
  ['tottori', 'okayama'],
  ['tottori', 'hiroshima'],
  ['simane', 'okayama'],
  ['simane', 'hiroshima'],
  ['simane', 'yamaguti'],
  ['okayama', 'hiroshima'],
  ['okayama', 'kagawa'],
  ['hiroshima', 'yamaguti'],
  ['hiroshima', 'ehime'],
  ['yamaguti', 'ehime'],
  ['yamaguti', 'fukuoka'],
  ['tokushima', 'kagawa'],
  ['tokushima', 'ehime'],
  ['tokushima', 'kouti'],
  ['kagawa', 'ehime'],
  ['kagawa', 'kouti'],
  ['ehime', 'kouti'],
  ['fukuoka', 'saga'],
  ['fukuoka', 'nagasaki'],
  ['fukuoka', 'kumamoto'],
  ['fukuoka', 'ooit'],
  ['fukuoka', 'miyazaki'],
  ['saga', 'nagasaki'],
  ['saga', 'kumamoto'],
  ['saga', 'ooit'],
  ['nagasaki', 'kumamoto'],
  ['nagasaki', 'kagoshima'],
  ['kumamoto', 'ooit'],
  ['kumamoto', 'miyazaki'],
  ['kumamoto', 'kagoshima'],
  ['ooit', 'miyazaki'],
  ['ooit', 'kagoshima'],
  ['miyazaki', 'kagoshima']
];

export const TOUYU_HOKEN_INDEX_PATH = '/touyu-hoken/' as const;

export const TOUYU_HOKEN_AREA_GROUPS: readonly { name: string; slugs: readonly string[] }[] = [
  { name: '東北', slugs: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukusima'] },
  { name: '関東', slugs: ['ibaraki', 'totigi', 'gunnma', 'saitama', 'tiba', 'tokyou', 'kanagawa'] },
  { name: '中部', slugs: ['niigata', 'toyama', 'isikawa', 'fukui', 'yamanasi', 'nagano', 'gifu', 'sizuoka', 'aiti'] },
  { name: '近畿', slugs: ['mie', 'siga', 'kyouto', 'osaka', 'hyougo', 'nara', 'wakayama'] },
  { name: '中国', slugs: ['tottori', 'simane', 'okayama', 'hiroshima', 'yamaguti'] },
  { name: '四国', slugs: ['tokushima', 'kagawa', 'ehime', 'kouti'] },
  { name: '九州', slugs: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'ooit', 'miyazaki', 'kagoshima'] }
];

const regionBySlug = new Map(TOUYU_HOKEN_REGIONS.map((region) => [region.slug, region]));

function buildNeighborMap(): Map<string, string[]> {
  const map = new Map<string, string[]>(TOUYU_HOKEN_REGIONS.map((region) => [region.slug, []]));
  for (const [left, right] of EDGES) {
    if (left === right) throw new Error(`self neighbor ${left}`);
    if (!map.has(left) || !map.has(right)) throw new Error(`unknown neighbor ${left}-${right}`);
    map.get(left)!.push(right);
    map.get(right)!.push(left);
  }
  return map;
}

const neighborMap = buildNeighborMap();

for (const region of TOUYU_HOKEN_REGIONS) {
  const neighbors = neighborMap.get(region.slug) ?? [];
  if (new Set(neighbors).size !== neighbors.length) throw new Error(`duplicate neighbor ${region.slug}`);
  if (neighbors.length < 4 || neighbors.length > 6) {
    throw new Error(`neighbor count ${region.slug}: ${neighbors.length}`);
  }
  if (!neighbors.some((slug) => (neighborMap.get(slug) ?? []).includes(region.slug))) {
    throw new Error(`unlinked ${region.slug}`);
  }
}

const grouped = TOUYU_HOKEN_AREA_GROUPS.flatMap((group) => group.slugs);
if (new Set(grouped).size !== grouped.length || grouped.length !== TOUYU_HOKEN_REGIONS.length) {
  throw new Error('area groups must list each kerosene prefecture once');
}
for (const slug of grouped) {
  if (!regionBySlug.has(slug)) throw new Error(`group slug missing ${slug}`);
}

export function nearbyTouyuHokenRegions(slug: string): TouyuHokenRegion[] {
  return (neighborMap.get(slug) ?? []).map((neighbor) => {
    const region = regionBySlug.get(neighbor);
    if (!region) throw new Error(`missing neighbor region ${neighbor}`);
    return region;
  });
}

export function touyuHokenAreaGroups(): { name: string; regions: TouyuHokenRegion[] }[] {
  return TOUYU_HOKEN_AREA_GROUPS.map((group) => ({
    name: group.name,
    regions: group.slugs.map((slug) => {
      const region = regionBySlug.get(slug);
      if (!region) throw new Error(`missing group region ${slug}`);
      return region;
    })
  }));
}

export function touyuHokenNeighborHref(region: TouyuHokenRegion): { href: string; label: string } {
  return {
    href: touyuHokenPath(region.slug),
    label: `${region.regionFull}の灯油こぼし`
  };
}
