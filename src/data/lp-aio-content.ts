/** AIO・情報型検索向けの共通・地域別コンテンツ（LP表示とFAQで共有） */

import {
  pricingKei,
  pricingLarge,
  pricingOptionByLabel,
  pricingPartial,
  pricingStandard
} from './lp-pricing';

const partialSeat = pricingPartial[0];
const partialSeatPrice = partialSeat.price;
const generatorBringInPrice = pricingOptionByLabel('発電機').price;
const keroseneSeatPrice = pricingOptionByLabel('灯油').price;

/**
 * First-view entry price for one seat. Digits come from 座席シート単体（1脚）.
 * Wording is the owner-confirmed line: 部分清掃 1シート18,000円から.
 */
export const LP_FV_PARTIAL_ENTRY_LINE = `部分清掃 1シート${partialSeatPrice}から`;

/** In-page jumps from the regional LP first view. Prices stay inside the rate card. */
export const problemAnchors = [
  { href: '#heading-emergency-vomit', label: '車内の嘔吐' },
  { href: '#heading-emergency-kerosene', label: '灯油こぼし' },
  { href: '#heading-emergency-pet', label: 'ペット粗相' }
] as const;

/** One full-width line under the jump buttons. Kerosene is not the 18,000 yen seat price. */
export const problemAnchorCaption = `嘔吐・ペットの部分清掃は1シート${partialSeatPrice}から。灯油専用洗浄は1席${keroseneSeatPrice}。`;

/** Shown on the vomit card. Partial entry plus the existing 普通車セット example. */
export const vomitPriceNote = `部分清掃は1シート${partialSeatPrice}から。座席と床面まで汚れた普通車のセット合計は${pricingStandard.total}（税込・料金表の例）です。`;

/** Shown on the kerosene card. Matches 灯油専用洗浄（1席あたり）. */
export const kerosenePriceNote = `灯油専用洗浄は1席${keroseneSeatPrice}（税込）です。`;

/** Shown on the pet card. Deodorize set is the same row as the one-seat partial. */
export const petPriceNote = `シート1脚の部分清掃は${partialSeatPrice}から。消臭・脱臭を足すと${partialSeat.deodorizeSet}（税込）です。`;

export type InsuranceMatrixRow = {
  situation: string;
  insurance: string;
  support: string;
};

export const insuranceMatrixRows: InsuranceMatrixRow[] = [
  {
    situation: '自分の車を家族が汚した',
    insurance: '車両保険（一般型）・車内清掃費用特約',
    support: '見積書・領収書発行可'
  },
  {
    situation: '他人の子どもが自分の車で嘔吐',
    insurance: '相手の個人賠償責任保険',
    support: '清掃前の写真保存を推奨'
  },
  {
    situation: '知人の車を自分が汚した',
    insurance: '自分の個人賠償責任保険',
    support: '保険会社確認後に施工'
  },
  {
    situation: '免責金額（5〜10万円）未満の軽微な汚れ',
    insurance: '自己負担が一般的',
    support: `部分洗浄${partialSeatPrice}〜で対応可`
  }
];

export const insuranceMatrixNote =
  '※保険の適用可否は契約内容により異なります。清掃前に写真撮影→保険会社確認→見積取得の順を推奨します。';

/** Fukuoka and Okinawa: the customer does not need to supply power or water. */
const POWER_SELF_CONTAINED_SLUGS = new Set(['fukuoka', 'okinawa']);

export function getPowerWaterAnswer(regionSlug?: string): string {
  if (regionSlug && POWER_SELF_CONTAINED_SLUGS.has(regionSlug)) {
    return `電源・水道がなくても対応します（発電機持込オプション${generatorBringInPrice}）。立体駐車場・機械式駐車場では搬入経路と作業スペースの事前確認が必要です。まずお電話（070-8428-0866）で駐車場の状況をお知らせください。`;
  }
  return `多くの地域では発電機・給水タンクを持参し、電源・水道なしでも作業可能です（発電機持込オプション${generatorBringInPrice}）。立体駐車場・機械式駐車場では搬入経路と作業スペースの事前確認が必要です。まずお電話（070-8428-0866）で駐車場の状況をお知らせください。`;
}

/** Price line shown in every LP first view. Amounts come from the 車内清掃 column. */
export const LP_FV_BASE_PRICE_LINE = `基本料金は軽自動車${pricingKei.interiorCleaning}・普通車${pricingStandard.interiorCleaning}・大型車${pricingLarge.interiorCleaning}（税込）`;

const LEGACY_FV_PRICE_LINES = [
  '基本料金は軽自動車22,000円〜・普通車28,000円〜（税込）',
  `基本料金は軽自動車${pricingKei.interiorCleaning}〜（税込）`
] as const;

/**
 * One sentence under the base-price line. Wording stays inside the insurance matrix:
 * coverage can apply, and it depends on the contract. No zero-deductible promise.
 */
export const FV_INSURANCE_NOTICE =
  '保険が使える場合があります。適用は契約内容により異なります。';

/** Every region lead states the same first-view base price, once. */
export function withUnifiedFvPriceLine(text: string): string {
  let replaced = text;
  for (const legacy of LEGACY_FV_PRICE_LINES) {
    replaced = replaced.split(legacy).join(LP_FV_BASE_PRICE_LINE);
  }
  if (replaced.includes(LP_FV_BASE_PRICE_LINE)) return replaced;
  const body = replaced.trimEnd();
  const separator = body.endsWith('。') ? '' : '。';
  return `${body}${separator}${LP_FV_BASE_PRICE_LINE}。`;
}

/** 地域別の結論ファースト文（AIO引用・テンプレ脱却用） */
const REGION_INTRO: Record<string, string> = {
  tokyou:
    `東京都の出張車内清掃とは、23区・多摩・島しょ部の一部まで、ご自宅・職場の駐車場へ専門スタッフが駆けつけ、嘔吐・灯油・ペット粗相などの緊急汚れをその場で洗浄・消臭するサービスです。立体駐車場・月極駐車場でも、搬入経路と作業スペースを事前確認のうえ対応します。${LP_FV_BASE_PRICE_LINE}で、365日24時間受付・立会不要です。`,
  kanagawa:
    '神奈川県の出張車内清掃とは、横浜市・川崎市・相模原市・藤沢市など県内全域へ出張し、送迎・通勤・ペット同乗で起きやすい嘔吐・生活臭・獣臭を駐車場で完結させるサービスです。湘南・県央のマンション駐車場でも、作業音と搬入経路を事前確認のうえ対応します。365日24時間受付・立会不要です。',
  saitama:
    '埼玉県の出張車内清掃とは、さいたま市・川口市・川越市・所沢市など県内市町村へ出張し、送迎や買い物帰りの嘔吐・飲みこぼしを自宅・勤務先の駐車場で洗浄するサービスです。代車不要・預け期間なしで、365日24時間受付・立会不要です。',
  ibaraki:
    `茨城県の出張車内清掃とは、水戸市・つくば市・日立市・土浦市など県内全域へ出張し、高速道路や送迎中の嘔吐・灯油こぼしなどの緊急トラブルを駐車場で処理するサービスです。${LP_FV_BASE_PRICE_LINE}で、365日24時間受付です。`,
  tiba:
    '千葉県の出張車内清掃とは、千葉市・船橋市・柏市・浦安市など県内全域へ出張し、レジャー帰りの嘔吐・魚臭・飲みこぼしを駐車場で完結させるサービスです。湾岸・内房・外房のご自宅・職場駐車場に対応し、365日24時間受付・立会不要です。',
  aiti:
    '愛知県の出張車内清掃とは、名古屋市16区・豊田市・岡崎市・一宮市など県内全域へ出張し、高温多湿で臭いが固定化しやすい嘔吐・尿・魚臭・ペット臭を温水吸引で処理するサービスです。車両保険・個人賠償責任保険の適用相談にも対応し、見積書の発行が可能です。',
  mie:
    '三重県の出張車内清掃とは、津市・四日市市・伊勢市・松阪市・鈴鹿市など県内全域へ出張し、送迎・観光ドライブ中の嘔吐・生活臭・灯油こぼしを駐車場で洗浄・消臭するサービスです。伊勢志摩・東海エリアからの緊急相談に365日24時間対応します。',
  gifu:
    '岐阜県の出張車内清掃とは、岐阜市・大垣市・各務原市・多治見市など県内市町村へ出張し、通勤・送迎中の嘔吐・灯油こぼし・ペット粗相を駐車場で完結させるサービスです。山間部・一部地域は郵便番号で可否をご案内します。365日24時間受付です。',
  sizuoka:
    '静岡県の出張車内清掃とは、静岡市・浜松市・沼津市・富士市など県内全域へ出張し、雨天時の湿気で臭いが戻りやすい嘔吐・生活臭・カビ臭を温水吸引で処理するサービスです。駿河・遠州・富士・伊豆エリアに365日24時間対応します。',
  kyouto:
    '京都府の出張車内清掃とは、京都市11区・宇治市・長岡京市・亀岡市など府内全域へ出張し、観光・送迎中の嘔吐・生活臭・中古車の匂いを駐車場で洗浄するサービスです。マンション駐車場でも搬入経路を事前確認のうえ対応し、365日24時間受付です。',
  hyougo:
    '兵庫県の出張車内清掃とは、神戸市・姫路市・西宮市・尼崎市・明石市など県内全域へ出張し、瀬戸内側の湿気で出やすいカビ臭・生活臭や嘔吐・灯油こぼしを駐車場で処理するサービスです。車両保険の適用相談にも対応します。',
  nara:
    '奈良県の出張車内清掃とは、奈良市・橿原市・生駒市・大和郡山市など県内全域へ出張し、送迎・観光ドライブ中の嘔吐・ペット粗相・生活臭を駐車場で洗浄するサービスです。365日24時間受付・立会不要で、見積書の発行に対応します。',
  siga:
    '滋賀県の出張車内清掃とは、大津市・草津市・彦根市・長浜市など県内全域へ出張し、琵琶湖周辺の送迎・通勤で起きやすい嘔吐・生活臭を駐車場で完結させるサービスです。365日24時間受付・立会不要です。',
  fukuoka:
    '福岡県の出張車内清掃とは、福岡市・北九州市・久留米市など県内全域へ出張し、黄砂・PM2.5による生活臭や、嘔吐・灯油こぼしなどの緊急トラブルを駐車場で完結させるサービスです。車両保険・個人賠償責任保険の適用相談にも対応し、見積書の発行が可能です。',
  saga:
    '佐賀県の出張車内清掃とは、佐賀市・唐津市・鳥栖市・伊万里市など県内全域へ出張し、送迎・日常使いでの嘔吐・生活臭・ペット臭を駐車場で洗浄するサービスです。365日24時間受付・立会不要です。',
  okinawa:
    '沖縄本島の出張車内清掃とは、那覇市・浦添市・宜野湾市など本島内の駐車場へ出張し、高温多湿特有のカビ臭・ペット臭・嘔吐汚れを温水吸引で処理するサービスです。離島（石垣・宮古等）は対応外のため、郵便番号で事前に可否をご案内します。',
  osaka:
    `大阪府の出張車内清掃とは、大阪市24区・堺市・北摂・泉州など府内全域へ出張し、嘔吐・灯油こぼし・ペット粗相などの緊急トラブルを駐車場で完結させるサービスです。${LP_FV_BASE_PRICE_LINE}で、365日24時間受付・立会不要です。`
};

export function getRegionalIntro(
  regionSlug: string | undefined,
  regionName: string,
  regionFull: string
): string {
  const intro =
    regionSlug && REGION_INTRO[regionSlug]
      ? REGION_INTRO[regionSlug]
      : `${regionFull}の出張車内清掃とは、${regionName}（${regionFull}）内のご自宅・勤務先の駐車場へ専門スタッフが駆けつけ、嘔吐・灯油・ペット粗相などの緊急汚れをその場で洗浄・消臭するサービスです。${LP_FV_BASE_PRICE_LINE}で、365日24時間受付・立会不要です。`;
  return withUnifiedFvPriceLine(intro);
}

export const emergencyIntro =
  '結論：市販の消臭スプレーや強い摩擦は避け、水分と汚れを「広げない」ことが最優先です。応急処置後、24時間以内のプロ依頼が臭い固定化を防ぎます。';

export const emergencyVomitSteps = [
  'ゴム手袋を着用し、キッチンペーパー等で固形分を「こすらず」吸い取る',
  '市販の消臭スプレーは使わない（ウレタン内部で臭いが固定化する恐れあり）',
  '4日以内に温水吸引によるプロ洗浄を受ける（4日を超えるとシート内部への臭い固定リスクが急上昇）'
];

export const emergencyKeroseneSteps = [
  '火気厳禁。直ちに全ドアを開けて換気する',
  '新聞紙・布で液体を吸い取る（こすらない）',
  `中性洗剤を薄めた液で表面を拭き、数日臭いが残る場合は専門洗浄へ（灯油専用洗浄 1席${keroseneSeatPrice}）`
];

/** Existing on-page limit. Do not rephrase the amount or this sentence. */
export const KEROSENE_REMOVAL_LIMIT =
  '※灯油、ネコのおしっこニオイは、完全に除去できない場合があります。';

/** Customer benefit repeated on the Osaka kerosene page (first view, mid-page, footer). */
export const keroseneBenefitLine =
  '見積無料・立会不要。365日24時間、駐車場で灯油の洗浄まで完結します。';

/** One visible line under the existing immediate steps. */
export const keroseneImmediateExtra =
  'エンジンと暖房は止めたまま。水や洗剤はかけ流さない。';

export const keroseneSmellConclusion =
  '臭いが残るのは、シートのウレタンとフロアマットの下に染み、揮発が遅いためです。';

export const keroseneDiyConclusion =
  '表面の軽い量は吸い取りまで。臭いが残る、または範囲が広いときは業者です。';

/**
 * Osaka kerosene answers. Visible FAQ, <details>, and FAQPage JSON-LD share these strings.
 * Prices are the existing 灯油専用洗浄 line and the 車内清掃 base line only.
 */
export function osakaKeroseneFaqs(): { q: string; a: string }[] {
  return [
    {
      q: '車内に灯油をこぼした直後にやることは？',
      a: `結論：火気を近づけず、全ドアを開けて換気し、液体はこすらず吸い取ってください。エンジンはかけず、暖房もエアコンも入れません。水や洗剤はかけ流さず、表面だけ中性洗剤を薄めた液で軽く拭きます。強い洗剤や熱湯は使いません。数日臭いが残る場合は専門洗浄へ（灯油専用洗浄 1席${keroseneSeatPrice}）。`
    },
    {
      q: '灯油の臭いが車内に残る理由は？',
      a: '結論：シートのウレタンとフロアマットの下に油分が染み、揮発が遅いためです。表面を拭いても芯に残ると、ドアを閉めたあとに臭いが戻ります。布シートほど染み込みやすく、マットの下まで届くと自分での除去は難しくなります。'
    },
    {
      q: '灯油こぼしは自分で落とせますか？業者に頼む目安は？',
      a: `結論：こぼした直後に表面だけ吸い取れた軽い量は、換気して様子を見てください。臭いが翌日以降も残る、シートやマットの下まで染みた、量が多い、頭痛がする、という場合は業者の目安です。${kerosenePriceNote}${LP_FV_BASE_PRICE_LINE}。保険の見積書発行に対応します。${KEROSENE_REMOVAL_LIMIT}`
    }
  ];
}

export const emergencyPetSteps = [
  '固形分を除去後、尿はタオルで吸い取る',
  '塩素系漂白剤は使用しない（シート劣化・臭い固定化の原因）',
  '酵素系洗浄＋リンサー吸引が必要な段階では、放置せず早めにご相談ください'
];
