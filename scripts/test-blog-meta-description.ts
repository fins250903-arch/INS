import assert from 'node:assert/strict';
import { formatBlogMetaDescription } from '../src/lib/blog-meta-description.ts';
import { includeInSitemap } from './sitemap-policy.ts';
import { blogCategoryLabel } from '../src/data/blog-category-labels.ts';
import { additionalNotes, pricingOptions, pricingPartial } from '../src/data/lp-pricing.ts';
import {
  ANTIMICROBIAL_CAMPAIGN_END_DATE,
  ANTIMICROBIAL_CAMPAIGN_ENDS_AT,
  ANTIMICROBIAL_CAMPAIGN_HEADING,
  ANTIMICROBIAL_CAMPAIGN_LINE,
  ANTIMICROBIAL_CAMPAIGN_OFFER,
  isAntimicrobialCampaignOver
} from '../src/data/antimicrobial-campaign.ts';
import { ANTIMICROBIAL_CAMPAIGN_LINE as SITE_ANTIMICROBIAL_CAMPAIGN_LINE, SITE_CONTENT_UPDATED } from '../src/data/site.ts';
import { renderLlmsFullTxt, renderLlmsTxt } from '../src/data/aio-summary.ts';

const keroseneBullets = `火気厳禁・すぐに換気する
新聞紙や布で吸い取り、こすらない
フロア下・断熱材まで達すると家庭では取れない`;

const leatherBullets = `- 研磨剤・キッチン洗剤は避ける
- 水分の入れすぎがシミの原因
- 色落ちが出たら専門へ`;

assert.equal(
  formatBlogMetaDescription(keroseneBullets),
  '要点は、火気厳禁・すぐに換気する、新聞紙や布で吸い取り、こすらない、そしてフロア下・断熱材まで達すると家庭では取れないです。'
);
assert.equal(
  formatBlogMetaDescription(leatherBullets),
  '要点は、研磨剤・キッチン洗剤は避ける、水分の入れすぎがシミの原因、そして色落ちが出たら専門へです。'
);
assert.equal(
  formatBlogMetaDescription('大阪府でシートのコーヒー染みを落とす手順です。'),
  '大阪府でシートのコーヒー染みを落とす手順です。'
);
assert.equal(formatBlogMetaDescription('  一行だけの説明文です。\n'), '一行だけの説明文です。');
assert.equal(formatBlogMetaDescription(''), '');
assert.equal(formatBlogMetaDescription('一文目です。\n二文目です。'), '一文目です。二文目です。');

const formatted = formatBlogMetaDescription(keroseneBullets);
assert.equal(formatted.includes('\n'), false);
assert.equal(formatted.startsWith('-'), false);
assert.match(formatted, /火気厳禁/);
assert.match(formatted, /。$/);

assert.equal(includeInSitemap('https://insbs.net/blog/fukuoka/outo3/'), false);
assert.equal(includeInSitemap('https://insbs.net/blog/hyougo/kanisiru1/'), false);
assert.equal(includeInSitemap('https://insbs.net/blog/fukuoka/outo1/'), true);
assert.equal(includeInSitemap('https://insbs.net/blog/chiiki/hokkaidou/'), false);
assert.equal(includeInSitemap('https://insbs.net/blog/chiiki/fukuoka/'), false);
assert.equal(includeInSitemap('https://insbs.net/blog/chiiki/saitama/'), true);
assert.equal(includeInSitemap('https://insbs.net/touyuo/'), false);
assert.equal(includeInSitemap('https://insbs.net/osakatouyu/'), false);
assert.equal(includeInSitemap('https://insbs.net/coffeeo/'), false);

assert.equal(blogCategoryLabel('gunnma'), '群馬');
assert.equal(blogCategoryLabel('seisou'), '清掃');
assert.equal(blogCategoryLabel('outo1'), '嘔吐');

assert.equal(
  additionalNotes.some((note) => note.includes('エアコン内部洗浄')),
  false
);
assert.equal(
  pricingPartial.some((row) => row.label === '後部座席シートのみ' && row.price === '22,000円'),
  true
);
assert.equal(
  pricingOptions.some((row) => row.label === '発電機等 電源持込' && row.price === '5,000円'),
  true
);
assert.equal(SITE_ANTIMICROBIAL_CAMPAIGN_LINE, ANTIMICROBIAL_CAMPAIGN_LINE);
assert.equal(ANTIMICROBIAL_CAMPAIGN_END_DATE, '2027-01-31');
assert.equal(ANTIMICROBIAL_CAMPAIGN_ENDS_AT, '2027-02-01T00:00:00+09:00');
assert.match(ANTIMICROBIAL_CAMPAIGN_HEADING, /新春特別対応：抗菌コート無料（通常2,000円・1月31日まで）/);
assert.match(ANTIMICROBIAL_CAMPAIGN_LINE, /新春特別対応/);
assert.match(ANTIMICROBIAL_CAMPAIGN_LINE, /通常2,000円/);
assert.match(ANTIMICROBIAL_CAMPAIGN_OFFER, /新春特別対応で無料/);
assert.equal(ANTIMICROBIAL_CAMPAIGN_LINE.includes('12月31日'), false);
assert.equal(isAntimicrobialCampaignOver(Date.parse('2027-01-01T00:00:00+09:00')), false);
assert.equal(isAntimicrobialCampaignOver(Date.parse('2027-01-31T23:59:59+09:00')), false);
assert.equal(isAntimicrobialCampaignOver(Date.parse('2027-02-01T00:00:00+09:00')), true);
assert.equal(SITE_CONTENT_UPDATED, '2026-12-25');

const llms = renderLlmsTxt();
const llmsFull = renderLlmsFullTxt();
assert.equal(llms.includes('src/data/lp-pricing.ts'), false);
assert.equal(llmsFull.includes('src/data/lp-pricing.ts'), false);
assert.equal(llms.includes('エアコン内部洗浄'), false);
assert.equal(llmsFull.includes('エアコン内部洗浄'), false);
assert.match(llms, /beer-kobosi/);
assert.match(llms, /kousui-kobosi/);
assert.match(llmsFull, /2026-12-25/);
assert.match(llms, /2026-12-25/);
assert.match(llms, /新春特別対応：抗菌コート無料（通常2,000円・1月31日まで）/);
assert.match(llmsFull, /新春特別対応：抗菌コート無料（通常2,000円・1月31日まで）/);
assert.equal(llms.includes('12月31日まで'), false);
assert.equal(llmsFull.includes('12月31日まで'), false);
assert.match(llms, /大阪で車内にビールやお酒をこぼしたとき/);
assert.match(llms, /大阪で車内に香水や液体の芳香剤をこぼしたとき/);

console.log('blog meta description checks passed');
