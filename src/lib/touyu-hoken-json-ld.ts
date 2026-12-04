import type { Faq, FlowStep, TouyuHokenRegion } from '../data/touyu-hoken';
import { CUSTODY_LINE, FV_IMAGE, TOUYU_HOKEN_PHONE_DISPLAY, TOUYU_HOKEN_PUBLISHED } from '../data/touyu-hoken';
import { BUSINESS_NAME, SITE_CANONICAL_ORIGIN } from '../data/site';
import { canonicalUrl, pageId, SITE_ORGANIZATION_ID, SITE_PERSON_ID, SITE_WEBSITE_ID } from './canonical-url';
import { buildJsonLdGraph } from './json-ld-graph';
import { siteOrganizationNode, sitePersonNode, siteWebSiteNode } from './json-ld-site';

export type Crumb = { name: string; path: string };

/** Kerosene pickup does not cover these prefectures. Other pages keep them. */
const KEROSENE_EXCLUDED_AREAS = new Set(['北海道', '沖縄県']);

function omitKeroseneExcludedAreas(node: Record<string, unknown>): void {
  const areas = node.areaServed;
  const isExcluded = (area: unknown) => {
    if (!area || typeof area !== 'object') return false;
    const name = (area as { name?: unknown }).name;
    return typeof name === 'string' && KEROSENE_EXCLUDED_AREAS.has(name);
  };
  if (Array.isArray(areas)) {
    node.areaServed = areas.filter((area) => !isExcluded(area));
    return;
  }
  if (isExcluded(areas)) delete node.areaServed;
}

/**
 * FAQPage + Service + HowTo + BreadcrumbList.
 * No Offer, no price, no priceRange, no street address, no geo.
 * The headquarters address stays on the shared Organization node.
 */
export function buildTouyuHokenJsonLd(input: {
  region: TouyuHokenRegion;
  path: string;
  pageTitle: string;
  description: string;
  faqs: Faq[];
  steps: FlowStep[];
  breadcrumbs: Crumb[];
}): Record<string, unknown> {
  const pageUrl = canonicalUrl(input.path);
  const baseId = pageId(input.path);
  const serviceId = `${baseId}#service`;
  const faqId = `${baseId}#faq`;
  const howToId = `${baseId}#howto`;
  const breadcrumbId = `${baseId}#breadcrumb`;
  const webpageId = `${baseId}#webpage`;
  const origin = SITE_CANONICAL_ORIGIN.replace(/\/$/, '');
  const imagePath = FV_IMAGE.desktop.src.startsWith('/') ? FV_IMAGE.desktop.src : `/${FV_IMAGE.desktop.src}`;
  const imageUrl = `${origin}${imagePath}`;

  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: input.pageTitle,
    description: input.description,
    isPartOf: { '@id': SITE_WEBSITE_ID },
    inLanguage: 'ja-JP',
    datePublished: TOUYU_HOKEN_PUBLISHED,
    dateModified: TOUYU_HOKEN_PUBLISHED,
    author: { '@id': SITE_PERSON_ID },
    reviewedBy: { '@id': SITE_PERSON_ID },
    publisher: { '@id': SITE_ORGANIZATION_ID },
    image: imageUrl,
    primaryImageOfPage: imageUrl,
    about: { '@id': serviceId },
    mainEntity: { '@id': serviceId },
    breadcrumb: { '@id': breadcrumbId },
    hasPart: [{ '@id': faqId }, { '@id': howToId }]
  };

  const service: Record<string, unknown> = {
    '@type': 'Service',
    '@id': serviceId,
    name: `${BUSINESS_NAME}｜${input.region.regionFull}の灯油こぼし（車両保険を使う場合）`,
    serviceType: ['車内・荷室の灯油こぼし洗浄', '車両お預かり洗浄', '消臭'],
    description: input.description,
    image: imageUrl,
    url: pageUrl,
    telephone: TOUYU_HOKEN_PHONE_DISPLAY,
    provider: { '@id': SITE_ORGANIZATION_ID },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: input.region.regionFull
    },
    dateModified: TOUYU_HOKEN_PUBLISHED
  };

  const howTo: Record<string, unknown> = {
    '@type': 'HowTo',
    '@id': howToId,
    name: `${input.region.regionFull}で灯油がこぼれた車をお預かりして洗浄する流れ`,
    description: CUSTODY_LINE,
    image: imageUrl,
    step: input.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.text,
      url: `${pageUrl}#step-${index + 1}`
    }))
  };

  const faq: Record<string, unknown> = {
    '@type': 'FAQPage',
    '@id': faqId,
    mainEntity: input.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  const breadcrumb: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: input.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path)
    }))
  };

  const organization = siteOrganizationNode();
  omitKeroseneExcludedAreas(organization);
  omitKeroseneExcludedAreas(service);
  if (input.region.slug !== 'osaka') {
    organization.url = `${origin}/`;
  }

  return buildJsonLdGraph([
    organization,
    sitePersonNode(),
    siteWebSiteNode(),
    webpage,
    breadcrumb,
    faq,
    howTo,
    service
  ]);
}
