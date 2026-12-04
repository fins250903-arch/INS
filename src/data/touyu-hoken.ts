/**
 * Kerosene pickup / vehicle-insurance landing pages.
 * One URL per prefecture except Hokkaido and Okinawa.
 * Copy is built from this table. Do not add yen amounts.
 */
import { REGION_COPY, type RegionCopy } from './touyu-hoken-copy';
import regionLpsExtra from './region-lp-extra.json';
import regionLpsMain from './region-lp.json';
import { regionLpLinks } from './region-lp-links';
import {
  BUSINESS_NAME,
  LINE_OFFICIAL_URL,
  SITE_PERSON_JOB_TITLE,
  TEL_DISPLAY,
  TEL_HREF
} from './site';

export const TOUYU_HOKEN_SLUG = 'touyu-hoken';
export const TOUYU_HOKEN_PUBLISHED = '2026-12-02';

export const TOUYU_HOKEN_PHONE_DISPLAY = TEL_DISPLAY;
export const TOUYU_HOKEN_PHONE_HREF = TEL_HREF;
export const TOUYU_HOKEN_LINE = LINE_OFFICIAL_URL;
export const TOUYU_HOKEN_BUSINESS = BUSINESS_NAME;
export const TOUYU_HOKEN_AUTHOR = '今井 雄策';
export const TOUYU_HOKEN_AUTHOR_ROLE = SITE_PERSON_JOB_TITLE;

export const CUSTODY_LINE = '車両保険を使って、代車と入替で、お車をお預かりし、工場で洗浄します。';

export const SERVICE_LINE = '車両保険を使う場合のサービスです。';

/** Shared reason. Shown once in the lead and once in the FAQ, not in every paragraph. */
export const INSURANCE_REQUIRED_LINE = '車両保険が使えない場合は、費用が高額になります。';

export const H1_INSURANCE_LINE = '車両保険をご利用で徹底洗浄';

export const GRADE_LINE =
  '可否や等級、免責は保険会社・代理店にご確認ください。承認は保証しません。補償対象になれば、1等級ダウン事故として扱われる場合があります（保険会社・ご契約内容により異なります）。';

/** Owner fact: kerosene work is done at our factory after we take the car. */
export const FACTORY_NOTE = `${CUSTODY_LINE}${SERVICE_LINE}`;

/** Prefectures where ferry islands are outside the service area. */
export const REMOTE_ISLAND_SLUGS = new Set([
  'tokyou',
  'niigata',
  'hyougo',
  'simane',
  'hiroshima',
  'kagawa',
  'ehime',
  'nagasaki',
  'kumamoto',
  'kagoshima'
]);

export const OSAKA_META_DESCRIPTION =
  '大阪府の車内・荷室の灯油こぼしは、車両保険を使ってお車をお預かりし、工場で洗浄します。車両保険を使う場合のサービスです。可否は保険会社・代理店にご確認ください。';

export const BENEFITS = [
  '車両保険を使って、代車と入替で、お車をお預かりし、工場で洗浄します。',
  '車両保険を使う場合のサービスです。可否は保険会社・代理店にご確認ください。',
  '承認は保証しません。等級や免責は、保険会社・ご契約内容により異なります。'
] as const;

export type Climate = 'snow' | 'seasonal' | 'mild';
export type Voice = 0 | 1 | 2 | 3;

export type TouyuHokenRegion = {
  slug: string;
  regionName: string;
  regionFull: string;
  cities: string[];
  climate: Climate;
  /** Neighbors use different voices so titles and FAQ questions do not match. */
  voice: Voice;
  /** One geographic sentence. No shop addresses, counts, or reviews. */
  localFocus: string;
};

export const TOUYU_HOKEN_REGIONS: TouyuHokenRegion[] = [
  {
    slug: 'aomori',
    regionName: '青森',
    regionFull: '青森県',
    cities: ['青森市', '八戸市', '弘前市'],
    climate: 'snow',
    voice: 0,
    localFocus: '津軽（弘前方面）と南部（八戸方面）では冬の道路状況が違うため、お預かり日を分けてご案内します。'
  },
  {
    slug: 'iwate',
    regionName: '岩手',
    regionFull: '岩手県',
    cities: ['盛岡市', '一関市', '宮古市', '奥州市'],
    climate: 'snow',
    voice: 1,
    localFocus: '県土が南北に長く、内陸の盛岡市と沿岸の宮古市では受け渡しの日を別にします。'
  },
  {
    slug: 'miyagi',
    regionName: '宮城',
    regionFull: '宮城県',
    cities: ['仙台市', '石巻市', '大崎市'],
    climate: 'snow',
    voice: 2,
    localFocus: '仙台市は平野の中心で、石巻市など沿岸は日程を相談してから伺います。'
  },
  {
    slug: 'akita',
    regionName: '秋田',
    regionFull: '秋田県',
    cities: ['秋田市', '横手市', '大仙市'],
    climate: 'snow',
    voice: 3,
    localFocus: '豪雪の日は、車を出せる日にお預かりします。'
  },
  {
    slug: 'yamagata',
    regionName: '山形',
    regionFull: '山形県',
    cities: ['山形市', '酒田市', '米沢市', '鶴岡市'],
    climate: 'snow',
    voice: 0,
    localFocus: '村山・庄内・置賜でお預かり日を分け、雪の日は幹線道路の状況を見て決めます。'
  },
  {
    slug: 'fukusima',
    regionName: '福島',
    regionFull: '福島県',
    cities: ['福島市', '郡山市', 'いわき市', '会津若松市'],
    climate: 'snow',
    voice: 1,
    localFocus: '浜通り・中通り・会津では移動距離が違うため、エリアごとに日を組みます。'
  },
  {
    slug: 'ibaraki',
    regionName: '茨城',
    regionFull: '茨城県',
    cities: ['水戸市', 'つくば市', '日立市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '県内の平地が中心です。山間の一部は写真と郵便番号で可否を確認します。'
  },
  {
    slug: 'totigi',
    regionName: '栃木',
    regionFull: '栃木県',
    cities: ['宇都宮市', '小山市', '那須塩原市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '宇都宮市・小山市は通年で相談しやすく、那須方面の積雪期は日程をずらすことがあります。'
  },
  {
    slug: 'gunnma',
    regionName: '群馬',
    regionFull: '群馬県',
    cities: ['前橋市', '高崎市', '太田市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '前橋市・高崎市・太田市は平地での受け渡しが中心で、県北部の山間は積雪期に相談します。'
  },
  {
    slug: 'saitama',
    regionName: '埼玉',
    regionFull: '埼玉県',
    cities: ['さいたま市', '川口市', '川越市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: 'さいたま市や川口市は市街が近く、日程を相談しやすい県です。'
  },
  {
    slug: 'tiba',
    regionName: '千葉',
    regionFull: '千葉県',
    cities: ['千葉市', '船橋市', '柏市', '木更津市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '湾岸と内房・外房で日を分けます。房総半島の端は海岸まで丘陵が近いです。'
  },
  {
    slug: 'tokyou',
    regionName: '東京',
    regionFull: '東京都',
    cities: ['23区', '八王子市', '町田市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '23区と多摩で日を分けることがあります。島しょ部は対応エリア外です。'
  },
  {
    slug: 'kanagawa',
    regionName: '神奈川',
    regionFull: '神奈川県',
    cities: ['横浜市', '川崎市', '相模原市', '藤沢市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '横浜市・川崎市は坂の多い市街で、受け取りの日は相談します。'
  },
  {
    slug: 'niigata',
    regionName: '新潟',
    regionFull: '新潟県',
    cities: ['新潟市', '長岡市', '上越市'],
    climate: 'snow',
    voice: 3,
    localFocus: '豪雪地帯は雪の様子を見てお預かりします。佐渡は対応エリア外です。'
  },
  {
    slug: 'toyama',
    regionName: '富山',
    regionFull: '富山県',
    cities: ['富山市', '高岡市', '魚津市'],
    climate: 'snow',
    voice: 0,
    localFocus: '冬の降雪日は、富山市と高岡市でも作業日を後ろにずらすことがあります。'
  },
  {
    slug: 'isikawa',
    regionName: '石川',
    regionFull: '石川県',
    cities: ['金沢市', '白山市', '小松市', '七尾市'],
    climate: 'snow',
    voice: 1,
    localFocus: '金沢市周辺と能登方面では道路状況が違うため、能登は日程を相談してから伺います。'
  },
  {
    slug: 'fukui',
    regionName: '福井',
    regionFull: '福井県',
    cities: ['福井市', '敦賀市', '越前市'],
    climate: 'snow',
    voice: 2,
    localFocus: '嶺北（福井市方面）と嶺南（敦賀市方面）で、お預かり日を分けます。'
  },
  {
    slug: 'yamanasi',
    regionName: '山梨',
    regionFull: '山梨県',
    cities: ['甲府市', '甲斐市', '富士吉田市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '甲府盆地は通年で相談しやすく、峡北や富士北麓の積雪期は日を調整します。'
  },
  {
    slug: 'nagano',
    regionName: '長野',
    regionFull: '長野県',
    cities: ['長野市', '松本市', '上田市', '飯田市'],
    climate: 'snow',
    voice: 2,
    localFocus: '北信・中信・南信で移動が長いため、エリアごとに日を組んでお預かりします。'
  },
  {
    slug: 'gifu',
    regionName: '岐阜',
    regionFull: '岐阜県',
    cities: ['岐阜市', '大垣市', '高山市', '多治見市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '岐阜市・大垣市は通年で相談しやすく、飛騨の山間は積雪期に日程を相談します。'
  },
  {
    slug: 'sizuoka',
    regionName: '静岡',
    regionFull: '静岡県',
    cities: ['静岡市', '浜松市', '沼津市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '静岡市・浜松市は通年で受け渡しやすく、伊豆の山間は日を相談します。'
  },
  {
    slug: 'aiti',
    regionName: '愛知',
    regionFull: '愛知県',
    cities: ['名古屋市', '豊田市', '岡崎市', '一宮市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '名古屋市内と豊田市・岡崎市では、日を分けることがあります。'
  },
  {
    slug: 'mie',
    regionName: '三重',
    regionFull: '三重県',
    cities: ['津市', '四日市市', '伊勢市', '松阪市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '北勢と伊勢方面で日を分けることがあり、東紀州の山間は要相談です。'
  },
  {
    slug: 'siga',
    regionName: '滋賀',
    regionFull: '滋賀県',
    cities: ['大津市', '草津市', '彦根市', '長浜市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '湖南（大津市・草津市）と湖北（長浜市）では、冬の路面を見て日を分けることがあります。'
  },
  {
    slug: 'kyouto',
    regionName: '京都',
    regionFull: '京都府',
    cities: ['京都市', '宇治市', '舞鶴市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '京都市・宇治市は盆地側で、府北部（舞鶴市方面）は日を分けて伺います。'
  },
  {
    slug: 'osaka',
    regionName: '大阪',
    regionFull: '大阪府',
    cities: ['大阪市', '堺市', '豊中市', '高槻市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '大阪市内と北摂・堺では距離があります。当日のご相談にも対応します。'
  },
  {
    slug: 'hyougo',
    regionName: '兵庫',
    regionFull: '兵庫県',
    cities: ['神戸市', '姫路市', '西宮市', '豊岡市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '阪神間と姫路市は通年で相談しやすく、但馬の積雪期は日を調整します。淡路は本州側との日程で伺います。'
  },
  {
    slug: 'nara',
    regionName: '奈良',
    regionFull: '奈良県',
    cities: ['奈良市', '橿原市', '生駒市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '奈良市・橿原市・生駒市は通年で受け渡しやすく、県南部の山間は要相談です。'
  },
  {
    slug: 'wakayama',
    regionName: '和歌山',
    regionFull: '和歌山県',
    cities: ['和歌山市', '田辺市', '橋本市'],
    climate: 'mild',
    voice: 0,
    localFocus: '和歌山市・橋本市と紀南（田辺市方面）では距離があるため、紀南は日をまとめて伺います。'
  },
  {
    slug: 'tottori',
    regionName: '鳥取',
    regionFull: '鳥取県',
    cities: ['鳥取市', '米子市', '倉吉市'],
    climate: 'snow',
    voice: 1,
    localFocus: '県東部と西部（米子市方面）で日を分け、降雪日は雪の様子を見てお預かりします。'
  },
  {
    slug: 'simane',
    regionName: '島根',
    regionFull: '島根県',
    cities: ['松江市', '出雲市', '浜田市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '松江市・出雲市が中心です。隠岐は対応エリア外です。'
  },
  {
    slug: 'okayama',
    regionName: '岡山',
    regionFull: '岡山県',
    cities: ['岡山市', '倉敷市', '津山市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '岡山市・倉敷市は通年で相談しやすく、県北（津山市方面）の積雪期は日を調整します。'
  },
  {
    slug: 'hiroshima',
    regionName: '広島',
    regionFull: '広島県',
    cities: ['広島市', '福山市', '呉市', '東広島市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '広島市と福山市で日を分けることがあります。離島は対応エリア外です。'
  },
  {
    slug: 'yamaguti',
    regionName: '山口',
    regionFull: '山口県',
    cities: ['山口市', '下関市', '宇部市', '周南市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '県の東部（周南市方面）と西部（下関市方面）で、お預かり日を分けます。'
  },
  {
    slug: 'tokushima',
    regionName: '徳島',
    regionFull: '徳島県',
    cities: ['徳島市', '阿南市', '鳴門市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '徳島市・鳴門市は通年で相談しやすく、県南部の山間は日を相談します。'
  },
  {
    slug: 'kagawa',
    regionName: '香川',
    regionFull: '香川県',
    cities: ['高松市', '丸亀市', '観音寺市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '高松市・丸亀市が中心です。小豆島は対応エリア外です。'
  },
  {
    slug: 'ehime',
    regionName: '愛媛',
    regionFull: '愛媛県',
    cities: ['松山市', '今治市', '新居浜市', '宇和島市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '松山市周辺と南予（宇和島市方面）では距離があるため、南予は日をまとめて伺います。'
  },
  {
    slug: 'kouti',
    regionName: '高知',
    regionFull: '高知県',
    cities: ['高知市', '南国市', '四万十市'],
    climate: 'mild',
    voice: 1,
    localFocus: '高知市周辺は通年で相談しやすく、県西部・東部の山間は日を相談します。'
  },
  {
    slug: 'fukuoka',
    regionName: '福岡',
    regionFull: '福岡県',
    cities: ['福岡市', '北九州市', '久留米市'],
    climate: 'mild',
    voice: 2,
    localFocus: '福岡市と北九州市で日を分けることがあります。筑後は内陸の平野です。'
  },
  {
    slug: 'saga',
    regionName: '佐賀',
    regionFull: '佐賀県',
    cities: ['佐賀市', '唐津市', '鳥栖市'],
    climate: 'mild',
    voice: 3,
    localFocus: '県内の移動が比較的短いため、佐賀市・唐津市・鳥栖市は同じ週にまとめて伺えることが多いです。'
  },
  {
    slug: 'nagasaki',
    regionName: '長崎',
    regionFull: '長崎県',
    cities: ['長崎市', '佐世保市', '諫早市'],
    climate: 'mild',
    voice: 0,
    localFocus: '長崎市と佐世保市で日を分けることがあります。五島や対馬は対応エリア外です。'
  },
  {
    slug: 'kumamoto',
    regionName: '熊本',
    regionFull: '熊本県',
    cities: ['熊本市', '八代市', '天草市'],
    climate: 'mild',
    voice: 1,
    localFocus: '熊本市・八代市は通年で相談しやすく、船が必要な天草の離島は対応エリア外です。'
  },
  {
    slug: 'ooit',
    regionName: '大分',
    regionFull: '大分県',
    cities: ['大分市', '別府市', '中津市'],
    climate: 'mild',
    voice: 0,
    localFocus: '大分市・別府市と中津市、県南で日を分けることがあり、山間は要相談です。'
  },
  {
    slug: 'miyazaki',
    regionName: '宮崎',
    regionFull: '宮崎県',
    cities: ['宮崎市', '都城市', '延岡市'],
    climate: 'mild',
    voice: 3,
    localFocus: '宮崎市と延岡市・都城市では移動があるため、県北と県南で日を分けます。'
  },
  {
    slug: 'kagoshima',
    regionName: '鹿児島',
    regionFull: '鹿児島県',
    cities: ['鹿児島市', '霧島市', '薩摩川内市'],
    climate: 'mild',
    voice: 0,
    localFocus: '鹿児島市・霧島市が中心です。奄美・屋久島・種子島は対応エリア外です。'
  }
];

const TOP_LP_SLUGS = new Set(
  [...regionLpsMain, ...regionLpsExtra].map((region) => region.slug)
);
const KOBOSI_SLUGS = new Set(regionLpLinks.map((region) => region.slug));

export function touyuHokenPath(slug: string): string {
  return `/${slug}/${TOUYU_HOKEN_SLUG}/`;
}

export function touyuHokenRegion(slug: string): TouyuHokenRegion | undefined {
  return TOUYU_HOKEN_REGIONS.find((region) => region.slug === slug);
}

export function hasRegionalTopLp(slug: string): boolean {
  return TOP_LP_SLUGS.has(slug);
}

/** Same-prefecture emergency page, only where that URL already exists. */
export function touyuKobosiHref(slug: string): string | null {
  if (slug === 'okinawa' || slug === 'hokkaidou' || slug === 'hokkaido') return null;
  if (!KOBOSI_SLUGS.has(slug)) return null;
  return `/${slug}/touyu-kobosi/`;
}

/** Nearby existing touyu-kobosi page when this prefecture has none. */
const NEARBY_KOBOSI: Record<string, string> = {
  aomori: 'miyagi',
  iwate: 'miyagi',
  akita: 'miyagi',
  yamagata: 'miyagi',
  fukusima: 'miyagi',
  totigi: 'gunnma',
  niigata: 'gunnma',
  toyama: 'fukui',
  isikawa: 'fukui',
  yamanasi: 'sizuoka',
  nagano: 'gifu',
  tottori: 'hyougo',
  simane: 'hyougo',
  okayama: 'hyougo',
  hiroshima: 'hyougo',
  yamaguti: 'hyougo',
  tokushima: 'wakayama',
  kagawa: 'hyougo',
  ehime: 'hyougo',
  kouti: 'wakayama',
  nagasaki: 'saga',
  ooit: 'fukuoka',
  miyazaki: 'kumamoto',
  kagoshima: 'kumamoto'
};

export function nearbyKobosiHref(slug: string): { href: string; label: string } | null {
  if (touyuKobosiHref(slug)) return null;
  const near = NEARBY_KOBOSI[slug];
  if (!near || !touyuKobosiHref(near)) return null;
  const region = TOUYU_HOKEN_REGIONS.find((item) => item.slug === near);
  const name = region?.regionFull ?? near;
  return {
    href: `/${near}/touyu-kobosi/`,
    label: `${name}の灯油こぼし解説（近くのページ）`
  };
}

export function regionCopy(slug: string): RegionCopy {
  const copy = REGION_COPY[slug];
  if (!copy) throw new Error(`missing touyu-hoken copy: ${slug}`);
  return copy;
}

export function localParagraph(slug: string): string {
  return regionCopy(slug).paragraph;
}

export type WorkPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const FV_IMAGE = {
  alt: 'カーペットを外した軽自動車の床。灯油が染みた内装を取り、鉄板まで出した状態',
  mobile: { src: '/lp/touyu-hoken/fv-800.webp', width: 800, height: 450 },
  desktop: { src: '/lp/touyu-hoken/fv-1600.webp', width: 1600, height: 900 }
} as const;

export type FlowStep = {
  title: string;
  text: string;
  image?: WorkPhoto;
};

export const FLOW_STEPS: FlowStep[] = [
  {
    title: 'お預かり',
    text: '車両保険を使う場合に、お車をお預かりします。灯油の染みの範囲と、鍵・貴重品の扱いを確認します。',
    image: {
      src: '/lp/touyu-hoken/stain.webp',
      width: 720,
      height: 725,
      alt: 'ベージュの荷室カーペットに残った灯油の染み。範囲を青い線で囲んである'
    }
  },
  {
    title: '内装・カーペット取り外し',
    text: 'シートや荷室のカーペット、床下の発泡スチロールを外し、灯油が染みた範囲を確認します。',
    image: {
      src: '/lp/touyu-hoken/peel.webp',
      width: 640,
      height: 853,
      alt: '車のカーペットの端を持ち上げ、下地から剥がしているところ'
    }
  },
  {
    title: '洗浄・脱臭',
    text: '外したカーペットやマット、床の鉄板側を洗浄し、残った油分と臭いを落とします。',
    image: {
      src: '/lp/touyu-hoken/mat.webp',
      width: 800,
      height: 600,
      alt: '灯油が付いたフロアマットを屋外のシートの上で洗浄しているところ'
    }
  },
  {
    title: '乾燥',
    text: '洗った部材と床を乾かします。乾く前に組むと、臭いが戻ることがあります。',
    image: {
      src: '/lp/touyu-hoken/bare.webp',
      width: 800,
      height: 1067,
      alt: '発泡スチロールを外したあとの運転席側の床鉄板。灯油が届いた範囲を乾かす前'
    }
  },
  {
    title: '組付け',
    text: '乾いたカーペットと内装を、外す前の位置に戻します。',
    image: {
      src: '/lp/touyu-hoken/done.webp',
      width: 800,
      height: 1067,
      alt: '洗浄後にカーペットを元の位置へ組み付けた軽自動車の車内'
    }
  },
  {
    title: 'ご返却',
    text: '仕上がりをご確認いただき、お車をお返しします。見積書・作業写真・報告書は、保険会社に提出できます。適用の判断は保険会社です。'
  }
];

export const GALLERY: { caption: string; image: WorkPhoto }[] = [
  {
    caption: '荷室カーペットに残った灯油の染み',
    image: {
      src: '/lp/touyu-hoken/stain.webp',
      width: 720,
      height: 725,
      alt: 'ベージュの荷室カーペットに残った灯油の染み。範囲を青い線で囲んである'
    }
  },
  {
    caption: '床下の発泡スチロールから染み出た灯油',
    image: {
      src: '/lp/touyu-hoken/puddle.webp',
      width: 800,
      height: 1067,
      alt: '床下から外した白い発泡スチロール。染み出た灯油が地面に広がっている'
    }
  },
  {
    caption: 'カーペットを外して鉄板まで出した床',
    image: {
      src: '/lp/touyu-hoken/cargo.webp',
      width: 800,
      height: 1067,
      alt: '後部座席を外し、荷室側のカーペットを取り外した床'
    }
  },
  {
    caption: 'カーペットを戻したあとの車内',
    image: {
      src: '/lp/touyu-hoken/done.webp',
      width: 800,
      height: 1067,
      alt: '洗浄後にカーペットを元の位置へ組み付けた軽自動車の車内'
    }
  }
];

export const EXTRA_PROCESS_PHOTO: WorkPhoto = {
  src: '/lp/touyu-hoken/foam.webp',
  width: 800,
  height: 1067,
  alt: '運転席の床からカーペットを外し、灯油が染み込みやすい白い発泡スチロールが見えている'
};

export type Faq = { q: string; a: string };

const TITLE_SHAPES: ((region: TouyuHokenRegion) => string)[] = [
  (region) => `【${region.regionFull}】車内の灯油は車両保険を使ってお預かり`,
  (region) => `${region.regionName}の車内灯油。車両保険を使ってお預かりし工場で洗浄`,
  (region) => `車内と荷室の灯油（${region.regionFull}）。車両保険を使う場合にお預かり`,
  (region) => `${region.regionFull}の灯油染みは、車両保険を使ってお預かり洗浄`,
  (region) => `灯油が荷室に染みた${region.regionName}の車。車両保険を使ってお預かり`,
  (region) => `${region.regionName}・${region.cities[0]}周辺の灯油。車両保険を使ってお預かり`,
  (region) => `${region.regionFull}｜灯油の臭いが残る車を、車両保険を使ってお預かり`,
  (region) => `${region.regionFull}の車内灯油は、車両保険を使う場合にお預かりします`,
  (region) => `${region.regionName}の車内・荷室の灯油。車両保険を使ってお預かり`,
  (region) => `荷室の灯油（${region.regionFull}）は、車両保険を使ってお預かり`,
  (region) => `${region.regionFull}で灯油をこぼしたら。車両保険を使ってお預かり`,
  (region) => `${region.regionFull}の灯油は、車両保険を使う場合にお車をお預かり`
];

const H1_SHAPES: ((region: TouyuHokenRegion) => string)[] = [
  (region) => `${region.regionFull}の車内・荷室の灯油\n車両保険を使ってお預かりします`,
  (region) => `${region.regionName}で灯油をこぼしたら\n車両保険を使ってお預かりし、工場で洗浄`,
  (region) => `荷室に染みた灯油（${region.regionFull}）\n車両保険を使う場合にお預かりします`,
  (region) => `${region.regionName}・${region.cities[0]}周辺の灯油こぼし\n車両保険を使ってお預かり`,
  (region) => `${region.regionFull}で灯油が臭う車\n車両保険を使ってお預かりします`,
  (region) => `灯油をこぼした${region.regionName}の車\n車両保険を使ってお預かりし、工場で洗浄`,
  (region) => `${region.regionFull}の車内の灯油\n車両保険を使う場合にお預かりします`,
  (region) => `車内・荷室の灯油、${region.regionName}\n車両保険を使ってお預かり`,
  (region) => `${region.regionFull}の灯油染み\n車両保険を使ってお預かり洗浄`,
  (region) => `${region.regionName}の荷室に灯油\n車両保険を使う場合にお預かりします`,
  (region) => `灯油が残る${region.regionFull}の車内\n車両保険を使ってお預かりします`,
  (region) => `${region.cities[1]}方面も含む${region.regionName}の灯油\n車両保険を使ってお預かり`
];

function shapeIndex(region: TouyuHokenRegion): number {
  const index = TOUYU_HOKEN_REGIONS.findIndex((item) => item.slug === region.slug);
  return index < 0 ? 0 : index;
}

export function pageTitle(region: TouyuHokenRegion): string {
  return TITLE_SHAPES[shapeIndex(region) % TITLE_SHAPES.length](region);
}

export function h1Text(region: TouyuHokenRegion): string {
  const shaped =
    region.slug === 'tokyou'
      ? '東京都の車内・荷室の灯油こぼし'
      : H1_SHAPES[(shapeIndex(region) + 5) % H1_SHAPES.length](region).split('\n')[0];
  return `${shaped}\n${H1_INSURANCE_LINE}`;
}

/** One or two whole sentences from the intro. Not used as the meta description. */
export function metaHook(paragraph: string): string {
  const sentences = paragraph.match(/[^。]+。/g);
  if (!sentences?.length) return paragraph;
  let hook = sentences[0];
  const second = sentences[1];
  if (second && hook.length + second.length <= 100) hook += second;
  return hook;
}

export function metaDescription(region: TouyuHokenRegion): string {
  if (region.slug === 'osaka') return OSAKA_META_DESCRIPTION;
  const index = shapeIndex(region);
  const openers = [
    `${region.regionFull}の車内・荷室の灯油こぼしは、車両保険を使ってお車をお預かりし、工場で洗浄します。`,
    `${region.regionFull}では、車内・荷室の灯油を、車両保険を使ってお預かりします。`,
    `${region.regionFull}の車内・荷室の灯油は、${region.cities[0]}周辺でも車両保険を使ってお預かりします。`,
    `車内・荷室の灯油こぼし（${region.regionFull}）は、車両保険を使ってお預かりし、工場で洗浄します。`,
    `${region.regionFull}の${region.cities[1]}方面でも、車内・荷室の灯油は車両保険を使ってお預かりします。`,
    `${region.regionFull}で灯油が車内・荷室に残った車は、車両保険を使ってお預かりします。`
  ];
  const middles = [
    '車両保険を使う場合のサービスです。',
    'お預かりは、車両保険を使う場合のサービスです。',
    'この洗浄は、車両保険を使う場合のサービスです。'
  ];
  const ends = [
    '可否は保険会社・代理店にご確認ください。',
    '等級や免責は保険会社・代理店にご確認ください。',
    '適用は保険会社・ご契約内容によります。'
  ];
  const island = REMOTE_ISLAND_SLUGS.has(region.slug) ? '離島は対応エリア外です。' : '';
  return `${openers[index % openers.length]}${island}${middles[index % middles.length]}${ends[(index + 1) % ends.length]}`;
}

export function introText(region: TouyuHokenRegion): string {
  return `${FACTORY_NOTE}${regionCopy(region.slug).paragraph}`;
}

export function directAnswer(region: TouyuHokenRegion): string {
  return `${region.regionFull}の車内・荷室の灯油こぼしは、${SERVICE_LINE}${INSURANCE_REQUIRED_LINE}${CUSTODY_LINE}可否は保険会社・代理店にご確認ください。${GRADE_LINE}`;
}

export function immediateLead(region: TouyuHokenRegion): string {
  return regionCopy(region.slug).immediate;
}

export function immediateDetail(region: TouyuHokenRegion): string {
  return `${immediateLead(region)}共通して、エンジンと暖房は止めたまま換気し、液体はこすらず吸い取ってください。水や熱湯はかけません。`;
}

export function smellLead(region: TouyuHokenRegion): string {
  return regionCopy(region.slug).smell;
}

export function smellDetail(region: TouyuHokenRegion): string {
  return `${smellLead(region)}内装を外して洗い、乾かしてから戻します。`;
}

export function diyLead(region: TouyuHokenRegion): string {
  return regionCopy(region.slug).diy;
}

export function diyDetail(region: TouyuHokenRegion): string {
  return `${diyLead(region)}灯油の臭いは、完全に除去できない場合があります。`;
}

export function decisionPoints(region: TouyuHokenRegion): string[] {
  return [
    regionCopy(region.slug).decision,
    '免責の有無も、等級が下がったあとの保険料も、保険会社・代理店だけが答えられます。',
    `${region.regionFull}で当社が出すのは、見積書・作業写真・報告書です。保険会社に提出できます。適用の判断は保険会社です。`
  ];
}

export function claimSteps(region: TouyuHokenRegion): string {
  return `お客様が保険会社または代理店に連絡します。${region.regionFull}では、見積書・作業写真・報告書を保険会社に提出できます。適用と等級の判断は保険会社です。${GRADE_LINE}`;
}

export function faqsFor(region: TouyuHokenRegion): Faq[] {
  return [
    {
      q: `${region.regionName}の灯油洗浄は、どのような場合のサービスですか？`,
      a: `結論：${SERVICE_LINE}${INSURANCE_REQUIRED_LINE}${CUSTODY_LINE}可否は保険会社・代理店にご確認ください。承認は保証しません。`
    },
    {
      q: `${region.regionName}では、車をどのように洗いますか？`,
      a: `結論：${CUSTODY_LINE}工場の住所や市区町村は掲載していません。`
    },
    {
      q: `${region.regionName}で保険を使うとき、書類は何を渡せますか？`,
      a: `結論：${region.regionFull}の作業では、見積書・作業写真・報告書を保険会社に提出できます。連絡先はお客様の保険会社です。当社は適用を判断しません。`
    },
    ...regionCopy(region.slug).faqs,
    {
      q: `${region.regionName}の灯油こぼしは、いくらかかりますか？`,
      a: `結論：${SERVICE_LINE}可否は保険会社・代理店にご確認ください。`
    }
  ];
}

export function publishedLabel(): string {
  const [year, month, day] = TOUYU_HOKEN_PUBLISHED.split('-');
  return `${year}年${Number(month)}月${Number(day)}日`;
}

export const KEROSENE_BLOG_LINKS: { href: string; label: string }[] = [
  { href: '/blog/siga/tt1/', label: '車内に灯油をこぼしたときの記録（滋賀）' },
  { href: '/blog/osaka/tt1/', label: '灯油こぼしの応急処置の記録' },
  { href: '/blog/fukuoka/boxytoyu/', label: '灯油の臭いを洗った作業の記録（福岡）' },
  { href: '/blog/saitama/1l5/', label: 'セレナの灯油こぼしの記録（埼玉）' },
  { href: '/aio/', label: '出張車内清掃の要約' }
];

const PRICE_LEAK = /[0-9０-９][0-9０-９,，]*円|￥|¥|priceRange|18,?000|30,?000|28,?000|22,?000|38,?000/;

function assertClean(label: string, text: string): void {
  if (PRICE_LEAK.test(text)) {
    throw new Error(`touyu-hoken price leak in ${label}`);
  }
}

function assertRegionCopy(region: TouyuHokenRegion): void {
  const chunks = [
    pageTitle(region),
    h1Text(region),
    metaDescription(region),
    introText(region),
    directAnswer(region),
    immediateLead(region),
    immediateDetail(region),
    smellLead(region),
    smellDetail(region),
    diyLead(region),
    diyDetail(region),
    ...decisionPoints(region),
    claimSteps(region),
    ...faqsFor(region).flatMap((faq) => [faq.q, faq.a]),
    ...FLOW_STEPS.flatMap((step) => [step.title, step.text])
  ];
  chunks.forEach((chunk, index) => assertClean(`${region.slug}#${index}`, chunk));
  if (!metaDescription(region).includes(region.regionFull) && !metaDescription(region).includes(region.regionName)) {
    throw new Error(`meta missing region: ${region.slug}`);
  }
  if (!pageTitle(region).includes(region.regionName) && !pageTitle(region).includes(region.regionFull)) {
    throw new Error(`title missing region: ${region.slug}`);
  }
  if (touyuHokenPath(region.slug) !== `/${region.slug}/touyu-hoken/`) {
    throw new Error(`path: ${region.slug}`);
  }
  const paragraph = regionCopy(region.slug).paragraph;
  // Fukui is 126 after the owner removed one travel sentence. Other intros stay longer.
  if (paragraph.length < 126 || paragraph.length > 250) {
    throw new Error(`paragraph length ${region.slug}: ${paragraph.length}`);
  }
  const hook = metaHook(paragraph);
  if (!hook.endsWith('。') || !paragraph.startsWith(hook)) {
    throw new Error(`intro cut mid-sentence: ${region.slug}`);
  }
  const description = metaDescription(region);
  if (
    !description.endsWith('。') ||
    description.includes('承認は保証しません') ||
    !description.includes('灯油') ||
    !description.includes('車内') ||
    !description.includes('荷室') ||
    !description.includes('お預かり') ||
    !description.includes('車両保険')
  ) {
    throw new Error(`meta description: ${region.slug}`);
  }
  if (REMOTE_ISLAND_SLUGS.has(region.slug) && !description.includes('離島は対応エリア外です。')) {
    throw new Error(`meta missing island line: ${region.slug}`);
  }
  const blob = [
    pageTitle(region),
    h1Text(region),
    description,
    introText(region),
    immediateLead(region),
    smellLead(region),
    diyLead(region),
    ...decisionPoints(region),
    ...faqsFor(region).flatMap((faq) => [faq.q, faq.a])
  ].join('\n');
  const h1Lines = h1Text(region).split('\n');
  if (h1Lines.length !== 2 || h1Lines[1] !== H1_INSURANCE_LINE) {
    throw new Error(`h1 insurance line ${region.slug}`);
  }
  if (blob.includes('車両保険を活用')) throw new Error(`definitive insurance wording ${region.slug}`);
  if (blob.includes('費用が高額になるためお預かりできません') || blob.includes('写真を送っていただければ無料でお見積りします')) {
    throw new Error(`old cost wording ${region.slug}`);
  }
  if (/使える場合|使えるかは|使うかどうか|自費|自社工場/.test(blob)) {
    throw new Error(`optional insurance or located factory wording ${region.slug}`);
  }
  if (/駐車場|機械式|立体駐車場|パレット|ご自宅か勤務先|同じ日にできる週/.test(blob)) {
    throw new Error(`parking or weekly wording left in ${region.slug}`);
  }
}

const seenSlug = new Set<string>();
const seenFocus = new Set<string>();
for (const region of TOUYU_HOKEN_REGIONS) {
  if (seenSlug.has(region.slug)) throw new Error(`duplicate slug ${region.slug}`);
  seenSlug.add(region.slug);
  if (seenFocus.has(region.localFocus)) throw new Error(`duplicate local focus ${region.slug}`);
  seenFocus.add(region.localFocus);
  if (region.cities.length < 3) throw new Error(`need 3 cities ${region.slug}`);
  assertRegionCopy(region);
}
if (TOUYU_HOKEN_REGIONS.length !== 45) {
  throw new Error(`expected 45 touyu-hoken regions, got ${TOUYU_HOKEN_REGIONS.length}`);
}
for (const banned of ['hokkaidou', 'hokkaido', 'okinawa']) {
  if (seenSlug.has(banned)) throw new Error(`banned region ${banned}`);
}

export const TOUYU_HOKEN_AUTHOR_NOTE = `監修: ${TOUYU_HOKEN_AUTHOR}（${TOUYU_HOKEN_AUTHOR_ROLE}）`;
