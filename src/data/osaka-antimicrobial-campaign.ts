import { basePriceFaqAnswer, pricingOptions } from './lp-pricing';

/**
 * Dated antimicrobial offer shared by the Osaka hub, every other prefecture LP,
 * keyword LPs, and blog surfaces that mention the free coat.
 *
 * The offer is valid through 2026-12-31 Japan time. The first instant it is
 * over is 2027-01-01 00:00:00+09:00. The browser compares `Date.now()` to this
 * absolute instant, so the visitor's timezone does not move the deadline.
 */
export const OSAKA_ANTIMICROBIAL_CAMPAIGN_ENDS_AT = '2027-01-01T00:00:00+09:00' as const;

const coat = pricingOptions.find((row) => row.label === '抗菌コート');
if (!coat) {
  throw new Error('Missing exact pricing row: 抗菌コート');
}

export const ANTIMICROBIAL_COAT_LABEL = coat.label;
export const ANTIMICROBIAL_COAT_REGULAR_PRICE = coat.price;

export const OSAKA_ANTIMICROBIAL_DEADLINE_LABEL = '12月31日まで' as const;
export const OSAKA_ANTIMICROBIAL_FREE_LABEL = '無料' as const;
export const OSAKA_ANTIMICROBIAL_USUAL_LABEL =
  `（通常${ANTIMICROBIAL_COAT_REGULAR_PRICE}）` as const;

/** Banner line and the words after 「抗菌コート 」 in the CTA. */
export const OSAKA_ANTIMICROBIAL_CAMPAIGN_LINE =
  `${OSAKA_ANTIMICROBIAL_DEADLINE_LABEL}${OSAKA_ANTIMICROBIAL_FREE_LABEL}${OSAKA_ANTIMICROBIAL_USUAL_LABEL}` as const;

/** Visible offer and the banner / CTA accessible name. */
export const OSAKA_ANTIMICROBIAL_CAMPAIGN_OFFER =
  `${ANTIMICROBIAL_COAT_LABEL} ${OSAKA_ANTIMICROBIAL_CAMPAIGN_LINE}` as const;

/** Price-table cell while the offer is still active. */
export const OSAKA_ANTIMICROBIAL_CAMPAIGN_PRICE =
  `キャンペーン中（${OSAKA_ANTIMICROBIAL_DEADLINE_LABEL}）は${OSAKA_ANTIMICROBIAL_FREE_LABEL}${OSAKA_ANTIMICROBIAL_USUAL_LABEL}` as const;

/** Sentence inside `basePriceFaqAnswer()`, shared by every region FAQ. */
export const ANTIMICROBIAL_FAQ_REGULAR_CLAUSE =
  '抗菌コートや地域による出張費も料金表のとおり別途です。' as const;

/** FAQ / JSON-LD replacement while the offer is active. */
export const ANTIMICROBIAL_FAQ_CAMPAIGN_CLAUSE =
  `${ANTIMICROBIAL_COAT_LABEL}はキャンペーン中（${OSAKA_ANTIMICROBIAL_DEADLINE_LABEL}）${OSAKA_ANTIMICROBIAL_FREE_LABEL}です${OSAKA_ANTIMICROBIAL_USUAL_LABEL}。地域による出張費は料金表のとおり別途です。` as const;

if (!basePriceFaqAnswer().includes(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE)) {
  throw new Error('Osaka antimicrobial FAQ clause no longer matches basePriceFaqAnswer()');
}

export function isOsakaAntimicrobialCampaignOver(nowMs: number): boolean {
  return nowMs >= Date.parse(OSAKA_ANTIMICROBIAL_CAMPAIGN_ENDS_AT);
}

/** Swap the shared coat sentence. Answers that do not contain it are unchanged. */
export function withOsakaAntimicrobialCampaignFaq(answer: string): string {
  if (!answer.includes(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE)) return answer;
  return answer.replaceAll(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE, ANTIMICROBIAL_FAQ_CAMPAIGN_CLAUSE);
}

/** JSON-LD / crawler copy while the offer is still dated as active at build time. */
export function withOsakaAntimicrobialCampaignFaqs<T extends { a: string }>(faqs: T[]): T[] {
  return faqs.map((faq) => ({ ...faq, a: withOsakaAntimicrobialCampaignFaq(faq.a) }));
}
