import { basePriceFaqAnswer, pricingOptions } from './lp-pricing';

/**
 * Owner-editable antimicrobial campaign.
 * Change the name and inclusive end date below before merging a new offer. Every banner,
 * CTA, FAQ, JSON-LD clause, llms line, and the expiry script reads from here.
 *
 * Inclusive last calendar day in Japan Standard Time. The offer stays visible
 * through that date and hides from the next JST midnight.
 */
export const ANTIMICROBIAL_CAMPAIGN_NAME = '新春特別対応' as const;
export const ANTIMICROBIAL_CAMPAIGN_END_DATE = '2027-01-31' as const;

function parseIsoDate(isoDate: string): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    throw new Error(`Invalid antimicrobial campaign end date: ${isoDate}`);
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3])
  };
}

function nextIsoDate(isoDate: string): string {
  const { year, month, day } = parseIsoDate(isoDate);
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  const nextYear = next.getUTCFullYear();
  const nextMonth = String(next.getUTCMonth() + 1).padStart(2, '0');
  const nextDay = String(next.getUTCDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

const campaignEnd = parseIsoDate(ANTIMICROBIAL_CAMPAIGN_END_DATE);

/**
 * First instant the offer is over: 00:00:00+09:00 on the day after
 * `ANTIMICROBIAL_CAMPAIGN_END_DATE`. `Date.parse` of this offset does not
 * depend on the visitor's local timezone.
 */
export const ANTIMICROBIAL_CAMPAIGN_ENDS_AT =
  `${nextIsoDate(ANTIMICROBIAL_CAMPAIGN_END_DATE)}T00:00:00+09:00`;

const coat = pricingOptions.find((row) => row.label === '抗菌コート');
if (!coat) {
  throw new Error('Missing exact pricing row: 抗菌コート');
}

export const ANTIMICROBIAL_COAT_LABEL = coat.label;
export const ANTIMICROBIAL_COAT_REGULAR_PRICE = coat.price;

export const ANTIMICROBIAL_DEADLINE_LABEL = `${campaignEnd.month}月${campaignEnd.day}日まで`;
export const ANTIMICROBIAL_DEADLINE_SHORT_LABEL = `${campaignEnd.month}/${campaignEnd.day}まで`;
export const ANTIMICROBIAL_FREE_LABEL = '無料' as const;
export const ANTIMICROBIAL_USUAL_LABEL = `（通常${ANTIMICROBIAL_COAT_REGULAR_PRICE}）`;
export const ANTIMICROBIAL_USUAL_WITH_SHORT_DEADLINE =
  `（通常${ANTIMICROBIAL_COAT_REGULAR_PRICE}・${ANTIMICROBIAL_DEADLINE_SHORT_LABEL}）`;

/** Full heading used in llms.txt, /aio/, and longer copy. */
export const ANTIMICROBIAL_CAMPAIGN_HEADING =
  `${ANTIMICROBIAL_CAMPAIGN_NAME}：${ANTIMICROBIAL_COAT_LABEL}${ANTIMICROBIAL_FREE_LABEL}（通常${ANTIMICROBIAL_COAT_REGULAR_PRICE}・${ANTIMICROBIAL_DEADLINE_LABEL}）`;

/** Banner line next to the 「抗菌コート」 label. */
export const ANTIMICROBIAL_CAMPAIGN_LINE =
  `${ANTIMICROBIAL_CAMPAIGN_NAME}：${ANTIMICROBIAL_FREE_LABEL}（通常${ANTIMICROBIAL_COAT_REGULAR_PRICE}・${ANTIMICROBIAL_DEADLINE_LABEL}）`;

/** Compact CTA badge. Fits the existing benefit row. */
export const ANTIMICROBIAL_CTA_LEAD = `${ANTIMICROBIAL_CAMPAIGN_NAME}で`;
export const ANTIMICROBIAL_CAMPAIGN_OFFER =
  `${ANTIMICROBIAL_COAT_LABEL} ${ANTIMICROBIAL_CTA_LEAD}${ANTIMICROBIAL_FREE_LABEL}${ANTIMICROBIAL_USUAL_WITH_SHORT_DEADLINE}`;

/** Price-table cell while the offer is still active. Regular price stays visible. */
export const ANTIMICROBIAL_CAMPAIGN_PRICE =
  `${ANTIMICROBIAL_CAMPAIGN_NAME}（${ANTIMICROBIAL_DEADLINE_LABEL}）は${ANTIMICROBIAL_FREE_LABEL}${ANTIMICROBIAL_USUAL_LABEL}`;

/** Sentence inside `basePriceFaqAnswer()`, shared by every region FAQ. */
export const ANTIMICROBIAL_FAQ_REGULAR_CLAUSE =
  '抗菌コートや地域による出張費も料金表のとおり別途です。' as const;

/** FAQ / JSON-LD replacement while the offer is active. */
export const ANTIMICROBIAL_FAQ_CAMPAIGN_CLAUSE =
  `${ANTIMICROBIAL_COAT_LABEL}は${ANTIMICROBIAL_CAMPAIGN_NAME}中（${ANTIMICROBIAL_DEADLINE_LABEL}）${ANTIMICROBIAL_FREE_LABEL}です${ANTIMICROBIAL_USUAL_LABEL}。地域による出張費は料金表のとおり別途です。`;

if (!basePriceFaqAnswer().includes(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE)) {
  throw new Error('Antimicrobial FAQ clause no longer matches basePriceFaqAnswer()');
}

if (!ANTIMICROBIAL_CAMPAIGN_HEADING.includes('通常2,000円')) {
  throw new Error('Antimicrobial campaign heading must keep the regular 2,000円 price');
}

export function isAntimicrobialCampaignOver(nowMs: number): boolean {
  return nowMs >= Date.parse(ANTIMICROBIAL_CAMPAIGN_ENDS_AT);
}

/** Swap the shared coat sentence. Answers that do not contain it are unchanged. */
export function withAntimicrobialCampaignFaq(answer: string): string {
  if (!answer.includes(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE)) return answer;
  return answer.replaceAll(ANTIMICROBIAL_FAQ_REGULAR_CLAUSE, ANTIMICROBIAL_FAQ_CAMPAIGN_CLAUSE);
}

/** Option-row text for llms.txt and /aio/. Regular price stays in the same line. */
export function antimicrobialOptionListPrice(label: string, regularPrice: string): string {
  if (label !== ANTIMICROBIAL_COAT_LABEL) return regularPrice;
  return `${regularPrice}（${ANTIMICROBIAL_CAMPAIGN_HEADING}）`;
}
