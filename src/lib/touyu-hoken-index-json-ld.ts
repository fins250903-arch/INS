import { TOUYU_HOKEN_REGIONS, touyuHokenPath } from '../data/touyu-hoken';
import { TOUYU_HOKEN_INDEX_PATH } from '../data/touyu-hoken-nearby';
import { BUSINESS_NAME, SITE_HOME_PATH } from '../data/site';
import { canonicalUrl } from './canonical-url';
import { buildJsonLdGraph } from './json-ld-graph';

/** Directory page only. Does not alter the per-prefecture graph. */
export function buildTouyuHokenIndexJsonLd(input: {
  title: string;
  description: string;
}): Record<string, unknown> {
  const pageUrl = canonicalUrl(TOUYU_HOKEN_INDEX_PATH);
  return buildJsonLdGraph([
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: BUSINESS_NAME,
          item: canonicalUrl(SITE_HOME_PATH)
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '灯油こぼしの対応エリア',
          item: pageUrl
        }
      ]
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#list`,
      name: input.title,
      description: input.description,
      numberOfItems: TOUYU_HOKEN_REGIONS.length,
      itemListElement: TOUYU_HOKEN_REGIONS.map((region, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${region.regionFull}の灯油こぼし`,
        url: canonicalUrl(touyuHokenPath(region.slug))
      }))
    }
  ]);
}
