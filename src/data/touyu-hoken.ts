/**
 * Kerosene pickup / vehicle-insurance landing pages.
 * One URL per prefecture except Hokkaido and Okinawa.
 * Copy is built from this table. Do not add yen amounts.
 */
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

export const CUSTODY_LINE =
  'お車はお預かり。当社の施工部隊がお預かりして、きれいにしてお返しします。';

export const GRADE_LINE =
  '車両保険の補償対象になれば、1等級ダウン事故として扱われる場合があります（保険会社・ご契約内容により異なります）。';

export const ESTIMATE_LINE =
  '費用は状況により異なるため、写真を送っていただければ無料でお見積りします。';

export const BENEFITS = [
  'お車はお預かり。施工部隊が預かり、きれいにしてお返しします。',
  '車両保険の対象になれば、1等級ダウンとして扱われる場合があります。',
  '費用は状況により異なります。写真を送れば無料でお見積りします。'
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
    localFocus: '仙台市周辺は駐車場での受け渡しが中心で、石巻市など沿岸は日程を相談してから伺います。'
  },
  {
    slug: 'akita',
    regionName: '秋田',
    regionFull: '秋田県',
    cities: ['秋田市', '横手市', '大仙市'],
    climate: 'snow',
    voice: 3,
    localFocus: '豪雪の日は、除雪できる駐車場が確保できる日にお預かりします。'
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
    localFocus: 'さいたま市や川口市では、月極や戸建ての駐車場で鍵を受け渡すことが多いです。'
  },
  {
    slug: 'tiba',
    regionName: '千葉',
    regionFull: '千葉県',
    cities: ['千葉市', '船橋市', '柏市', '木更津市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '湾岸と内房・外房で日を分けます。離島は写真を見たうえで可否をご案内します。'
  },
  {
    slug: 'tokyou',
    regionName: '東京',
    regionFull: '東京都',
    cities: ['23区', '八王子市', '町田市'],
    climate: 'seasonal',
    voice: 3,
    localFocus: '23区は機械式駐車場だと作業できないため、平置きへ移してからお預かりします。島しょ部は対象外です。'
  },
  {
    slug: 'kanagawa',
    regionName: '神奈川',
    regionFull: '神奈川県',
    cities: ['横浜市', '川崎市', '相模原市', '藤沢市'],
    climate: 'seasonal',
    voice: 0,
    localFocus: '横浜市・川崎市のマンション駐車場は、高さ制限と搬入経路を確認してから受け取ります。'
  },
  {
    slug: 'niigata',
    regionName: '新潟',
    regionFull: '新潟県',
    cities: ['新潟市', '長岡市', '上越市'],
    climate: 'snow',
    voice: 3,
    localFocus: '豪雪地帯は除雪できる駐車場でお預かりします。佐渡は写真と郵便番号で可否を確認します。'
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
    localFocus: '名古屋市内の立体駐車場は高さ制限を確認し、平置きへ移してからお預かりします。'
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
    localFocus: '京都市・宇治市は駐車場の高さを確認し、府北部（舞鶴市方面）は日を分けて伺います。'
  },
  {
    slug: 'osaka',
    regionName: '大阪',
    regionFull: '大阪府',
    cities: ['大阪市', '堺市', '豊中市', '高槻市'],
    climate: 'seasonal',
    voice: 1,
    localFocus: '大阪市内の機械式駐車場では作業できないため、平置きの場所へ移してからお預かりします。'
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
    localFocus: '県東部と西部（米子市方面）で日を分け、降雪日は除雪後の駐車場でお預かりします。'
  },
  {
    slug: 'simane',
    regionName: '島根',
    regionFull: '島根県',
    cities: ['松江市', '出雲市', '浜田市'],
    climate: 'seasonal',
    voice: 2,
    localFocus: '松江市・出雲市が中心です。隠岐は写真と郵便番号を見たうえで可否をご案内します。'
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
    localFocus: '広島市と福山市で日を分けることがあります。県北部の積雪期と島しょ部は、写真を見て可否と日程をご案内します。'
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
    localFocus: '高松市・丸亀市が中心です。島しょ部は写真を見たうえで可否をご案内します。'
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
    localFocus: '福岡市と北九州市で日を分けることがあります。立体駐車場は平置きへ移してからお預かりします。'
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
    localFocus: '長崎市と佐世保市で日を分けることがあります。離島は写真と郵便番号で可否をご案内します。'
  },
  {
    slug: 'kumamoto',
    regionName: '熊本',
    regionFull: '熊本県',
    cities: ['熊本市', '八代市', '天草市'],
    climate: 'mild',
    voice: 1,
    localFocus: '熊本市・八代市は通年で相談しやすく、天草方面は日をまとめて伺います。'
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
    localFocus: '鹿児島市・霧島市が中心です。離島は写真と郵便番号を見たうえで可否をご案内します。'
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
    text: '施工部隊がご指定の場所でお車を受け取ります。灯油の染みの範囲と、鍵・貴重品の扱いをその場で確認します。',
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
    text: '仕上がりをご確認いただき、お車をお返しします。見積書・作業写真・報告書は、保険の請求に使えます。適用の判断は保険会社です。'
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

function areaWord(region: TouyuHokenRegion): string {
  if (region.regionFull.endsWith('都')) return '都内';
  if (region.regionFull.endsWith('府')) return '府内';
  return '県内';
}

function climateSentence(region: TouyuHokenRegion): string {
  const [first, second] = region.cities;
  const snow = [
    `${region.regionFull}は冬の暖房に灯油を使う家庭が多く、${first}周辺でもポリタンクを車に積んで帰る途中にこぼすことがあります。`,
    `${first}から${second}方面は、冬の灯油の買い出しで荷室や後部座席を汚しやすい時期があります。`,
    `積雪のある${region.regionFull}では、暖房用の灯油を車で運ぶ機会が冬に増えます。こぼした油はカーペットの下に残りやすいです。`,
    `${first}を含む${region.regionFull}では、冬に灯油ポリタンクを荷室へ載せる家庭が多く、転倒による染みが相談されます。`
  ];
  const seasonal = [
    `${region.regionFull}でも冬場は灯油ストーブ用にポリタンクを運ぶ機会があり、${first}周辺では荷室でこぼすことがあります。`,
    `${first}や${second}では、冬の灯油の買い出し帰りに後部座席や荷室を汚すことがあります。`,
    `${region.regionName}は一年中灯油を使う地域ではありませんが、冬の暖房用に車へ積む家庭はあります。`,
    `${first}を含む${region.regionFull}では、寒くなる時期に灯油タンクを車へ載せ、荷室へこぼすことがあります。`
  ];
  const mild = [
    `${region.regionFull}は冬が短い地域でも、灯油ファンヒーターを使う家庭はあり、${first}周辺の買い出し帰りに荷室へこぼすことがあります。`,
    `${first}から${second}方面でも、冬に灯油を車で運ぶ機会はあります。量が多いとカーペットの下まで届きます。`,
    `暖かい${region.regionFull}でも、灯油ストーブを使う家庭はあります。荷室に染みると、春先まで臭いが残ることがあります。`,
    `${first}を含む${region.regionFull}では、冬の短い期間に灯油をまとめ買いし、荷室でこぼすことがあります。`
  ];
  const table = { snow, seasonal, mild };
  return table[region.climate][region.voice];
}

const TITLE_BY_VOICE: ((region: TouyuHokenRegion) => string)[] = [
  (region) => `【${region.regionFull}】車内・荷室の灯油こぼし｜車両保険を活用したお預かり洗浄`,
  (region) => `${region.regionFull}で灯油をこぼした車をお預かり｜車両保険の相談と徹底洗浄`,
  (region) => `${region.regionName}の灯油こぼし（車内・荷室）｜お預かり洗浄と車両保険の確認`,
  (region) => `灯油が染みた車を預かる｜${region.regionFull}の車両保険活用・徹底洗浄`
];

const H1_BY_VOICE: ((region: TouyuHokenRegion) => string)[] = [
  (region) => `${region.regionFull}の車内・荷室にこぼした灯油\n車両保険を活用して徹底洗浄`,
  (region) => `${region.regionName}で灯油をこぼしたら\nお車はお預かり。車両保険の確認から`,
  (region) => `車内・荷室の灯油こぼし（${region.regionFull}）\n施工部隊が預かり、きれいにしてお返しします`,
  (region) => `${region.regionFull}の灯油汚れはお預かり洗浄\n車両保険が使える場合の手続きも案内`
];

export function pageTitle(region: TouyuHokenRegion): string {
  return TITLE_BY_VOICE[region.voice](region);
}

export function h1Text(region: TouyuHokenRegion): string {
  return H1_BY_VOICE[(region.voice + 1) % 4](region);
}

export function metaDescription(region: TouyuHokenRegion): string {
  const [first, second] = region.cities;
  const descriptions = [
    `${region.regionFull}（${first}など）の車内・荷室の灯油こぼしは、お車をお預かりして洗浄・脱臭します。契約内容によっては車両保険の対象になる場合があります。等級や免責は保険会社へご確認ください。写真で無料見積もり。`,
    `${first}を含む${region.regionFull}で灯油をこぼした車を、施工部隊が預かって洗浄してお返しします。保険の適用と1等級ダウンは「場合があります」。費用は写真を見て無料でお見積りします。`,
    `${region.regionFull}の灯油こぼし洗浄。${first}・${second}など${areaWord(region)}でお預かりします。車両保険は契約により対象になる場合があり、等級の扱いは保険会社・代理店にご確認ください。`,
    `灯油がシートや荷室に染みた${region.regionFull}の車を預かり、内装を外して洗います。${first}周辺からご相談を。費用は写真送付で無料見積もり。保険の可否は保険会社の確認が先です。`
  ];
  return descriptions[region.voice];
}

export function introText(region: TouyuHokenRegion): string {
  const cities = region.cities.slice(0, 3).join('、');
  return `${region.regionFull}（${cities}など）で車内や荷室に灯油をこぼしたときは、施工部隊がお車をお預かりし、内装を外して洗浄・脱臭してからお返しします。${climateSentence(region)}${region.localFocus}${ESTIMATE_LINE}`;
}

export function directAnswer(region: TouyuHokenRegion): string {
  return `${region.regionFull}の車内や荷室に灯油をこぼした場合、契約内容によっては車両保険の対象になる場合があります。等級や免責は保険会社・代理店にご確認ください。補償対象になれば、1等級ダウン事故として扱われる場合があります（保険会社・ご契約内容により異なります）。当社が補償の承認や費用ゼロを保証することはありません。`;
}

export function immediateLead(region: TouyuHokenRegion): string {
  return `${region.regionFull}では、火気を近づけず換気し、灯油をこすらず吸い取るのが先です。`;
}

export function immediateDetail(region: TouyuHokenRegion): string {
  return `${region.regionName}でこぼした直後は、エンジンと暖房とエアコンを止めたまま、全ドアを開けて換気します。液体は新聞紙や布で押さえ、こすらず吸い取ります。水や洗剤はかけ流しません。表面だけ、薄めた中性洗剤で軽く拭く程度にします。強い洗剤や熱湯は使いません。シートや荷室の下まで染みたら、自分で広げず写真を送ってください。${ESTIMATE_LINE}`;
}

export function smellLead(region: TouyuHokenRegion): string {
  return `${region.regionName}で臭いが戻るのは、シートのウレタンと荷室カーペットの下、床の発泡スチロールに油分が残り、揮発が遅いためです。`;
}

export function smellDetail(region: TouyuHokenRegion): string {
  return `表面を拭いても、${region.regionFull}の車で芯に残った灯油は、ドアを閉めたあとに戻ります。布のカーペットほど染み込みやすく、マットの下の発泡スチロールまで届くと、家庭の掃除機や市販スプレーでは届きません。内装を外して洗い、乾かしてから戻します。`;
}

export function diyLead(region: TouyuHokenRegion): string {
  return `${region.regionFull}では、表面の軽い量だけ吸い取りまでが自分でできる範囲です。臭いが残る、荷室の下まで染みた、量が多い、というときはお預かり洗浄です。`;
}

export function diyDetail(region: TouyuHokenRegion): string {
  return `こぼした直後に表面だけ吸い取れた軽い量は、換気して様子を見てください。翌日も臭いがする、頭痛がする、カーペットを持ち上げると濡れている、という場合は業者の目安です。${region.cities[0]}を含む${areaWord(region)}では、写真を見てお預かりの可否と日程をご案内します。${ESTIMATE_LINE}灯油の臭いは、完全に除去できない場合があります。`;
}

export function decisionPoints(region: TouyuHokenRegion): string[] {
  return [
    '洗浄にかかる費用と、等級が下がったあとに保険料がどれだけ増えるかを比べます。増える幅は契約ごとに違います。',
    '免責がある契約もあります。免責の有無と金額は、保険会社・代理店だけが答えられます。',
    `${region.regionFull}で当社ができるのは、見積書・作業写真・報告書をお渡しすることです。保険を使うかどうかは決めません。`,
    ESTIMATE_LINE
  ];
}

export function claimSteps(region: TouyuHokenRegion): string {
  return `お客様が、ご自身の保険会社または代理店に連絡します。${region.regionFull}の作業では、当社が見積書・作業写真・報告書をお渡しします。適用可否、免責、等級の扱いは保険会社が判断します。${GRADE_LINE}${ESTIMATE_LINE}`;
}

export function faqsFor(region: TouyuHokenRegion): Faq[] {
  const [first, second, third] = region.cities;
  const pickupQuestions = [
    `${region.regionFull}のどこまで、車を預かりに来ますか？`,
    `${first}で灯油をこぼした車は、預けられますか？`,
    `${region.regionName}で、お預かりの受け渡しはどこでしますか？`,
    `${first}・${second}から、施工部隊は車を受け取れますか？`
  ];
  const climateQuestions = [
    `${region.regionFull}では、灯油こぼしは冬に多いですか？`,
    `${first}で灯油タンクを運ぶ季節は、いつですか？`,
    `暖房用の灯油を${region.regionName}の車に積むとき、何に注意しますか？`,
    `${region.regionFull}の荷室に灯油が染みるのは、どんな場面ですか？`
  ];
  const scheduleQuestions = [
    `${first}と${second}で、お預かりの日程は同じですか？`,
    `${region.regionFull}の端まで、同じ週に預かれますか？`,
    `雪や山間、離島で、${region.regionName}のお預かりが遅れることはありますか？`,
    `${third ?? second}方面の車も、預かってもらえますか？`
  ];
  return [
    {
      q: `${region.regionFull}で車内や荷室に灯油をこぼしたら、車両保険は使えますか？`,
      a: directAnswer(region)
    },
    {
      q: '保険を使う手順は？見積書は出ますか？',
      a: `結論：${claimSteps(region)}`
    },
    {
      q: '保険を使うか迷うときは、何を比べればよいですか？',
      a: `結論：洗浄費用と、等級が下がった場合の今後の保険料を比べ、保険会社・代理店に聞いてから決めてください。当社は等級の計算も、補償の承認もしません。${ESTIMATE_LINE}`
    },
    {
      q: pickupQuestions[region.voice],
      a: `結論：${region.cities.join('、')}を中心に、${region.regionFull}でお車をお預かりします。${region.localFocus}離島や一部の山間部は、写真と郵便番号を見たうえで可否をご案内します。`
    },
    {
      q: climateQuestions[region.voice],
      a: `結論：${climateSentence(region)}こぼしたあとに強くこすると、カーペットの下まで広がりやすいです。`
    },
    {
      q: scheduleQuestions[region.voice],
      a: `結論：${region.localFocus}日程が合わない場合は、写真を送っていただければ別日をご提案します。`
    },
    {
      q: `${region.regionName}で灯油をこぼした直後、自分でやってよいことは？`,
      a: `結論：${immediateDetail(region)}`
    },
    {
      q: '費用はいくらですか？',
      a: `結論：${ESTIMATE_LINE}保険がおりるかどうかで金額が決まる、とはお伝えできません。適用の可否は保険会社・代理店にご確認ください。`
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
