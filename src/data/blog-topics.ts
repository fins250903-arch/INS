/**
 * AIO (Answer Engine Optimization) topic map for blog posts.
 * Used for Answer-First openings, related-article linking, and LP heading deep-links.
 */

import {
  additionalNotes,
  keiInteriorPriceClause,
  pricingKei,
  pricingLabel,
  pricingOptionByLabel,
  pricingPartial
} from './lp-pricing';
import {
  BUSINESS_NAME,
  HQ_ADDRESS_LINE,
  SITE_PERSON_JOB_TITLE,
  SITE_PERSON_NAME,
  TEL_DISPLAY
} from './site';

const keroseneSeatPrice = pricingOptionByLabel('灯油').price;

function additionalNote(part: string): string {
  const note = additionalNotes.find((item) => item.includes(part));
  if (!note) throw new Error(`Unknown additional note: ${part}`);
  return note;
}

const petHairNote = additionalNote('ペット毛取り');
const seatOnlyPrice = pricingPartial[0].price;

export type LpHeadingId =
  | 'heading-what-is'
  | 'heading-emergency-first-aid'
  | 'heading-emergency-vomit'
  | 'heading-emergency-kerosene'
  | 'heading-emergency-pet'
  | 'heading-insurance-matrix'
  | 'heading-compare-outreach'
  | 'heading-regional-cases'
  | 'heading-areas'
  | 'heading-faq'
  | 'heading-flow'
  | 'heading-pricing'
  | 'heading-blog-list'
  | 'heading-voices'
  | 'heading-worries';

export type BlogTopicId =
  | 'vomit'
  | 'vomit-dont'
  | 'insurance'
  | 'smell'
  | 'urine'
  | 'pet'
  | 'tobacco'
  | 'ozone'
  | 'fish'
  | 'coffee'
  | 'kerosene'
  | 'mice'
  | 'ranking'
  | 'diy'
  | 'seatbelt'
  | 'floor'
  | 'feces'
  | 'cupmen'
  | 'mold'
  | 'leather'
  | 'window'
  | 'carwash'
  | 'outreach'
  | 'milk'
  | 'oil'
  | 'childseat'
  | 'blood'
  | 'gum'
  | 'rain'
  | 'pethair'
  | 'beer'
  | 'perfume'
  | 'wajimi'
  | 'ink'
  | 'general';

export type LpHeadingLink = {
  id: LpHeadingId;
  label: string;
};

export type BlogTopic = {
  id: BlogTopicId;
  label: string;
  /** Answer-first paragraph. `{regionFull}` is replaced at render time. */
  answer: string;
  bullets: string[];
  lpHeadings: LpHeadingLink[];
  relatedSlugs: string[];
  keywords: string[];
  /** 5W2H answers for FAQPage. Omitted topics keep the shared five questions. */
  faqs?: { q: string; a: string }[];
};

export const LP_HEADING_CATALOG: Record<LpHeadingId, string> = {
  'heading-what-is': '出張車内清掃とは',
  'heading-emergency-first-aid': '嘔吐・灯油・ペット粗相の応急処置',
  'heading-emergency-vomit': '嘔吐が起きた直後にやること',
  'heading-emergency-kerosene': '灯油こぼしの直後にやること',
  'heading-emergency-pet': 'ペット粗相の直後にやること',
  'heading-insurance-matrix': '車内清掃費用と保険の判断目安',
  'heading-compare-outreach': '出張・店舗持込・自分で掃除の比較',
  'heading-regional-cases': '地域の施工・解説記事',
  'heading-areas': '出張対応エリア',
  'heading-faq': 'よくある質問',
  'heading-flow': 'ご依頼までの流れ',
  'heading-pricing': '出張車内清掃の料金表',
  'heading-blog-list': '投稿ブログ一覧',
  'heading-voices': 'お客様の声',
  'heading-worries': 'よくあるお悩み'
};

const H = (id: LpHeadingId): LpHeadingLink => ({
  id,
  label: LP_HEADING_CATALOG[id]
});

export const BLOG_TOPICS: Record<BlogTopicId, BlogTopic> = {
  vomit: {
    id: 'vomit',
    label: '車内嘔吐',
    answer:
      `車内嘔吐は、こすらず固形分を取り除き、市販の消臭スプレーは使わず、4日以内に温水吸引でシート内部まで洗浄するのが最短です。{regionFull}では駐車場完結の出張清掃（${keiInteriorPriceClause()}）で対応できます。`,
    bullets: [
      'ゴム手袋＋ペーパーで「広げず」吸い取る',
      '芳香剤・塩素系は臭いの固定化につながる',
      '4日を超えるとウレタン内部への染み込みリスクが急上昇する'
    ],
    lpHeadings: [H('heading-emergency-first-aid'), H('heading-emergency-vomit'), H('heading-pricing')],
    relatedSlugs: ['outo1', 'outo2', 'outo3-2', 'seatbeltwash', 'ky1'],
    keywords: ['車内嘔吐', 'ゲロ掃除', '乗り物酔い', '出張車内清掃']
  },
  'vomit-dont': {
    id: 'vomit-dont',
    label: '嘔吐物処理の注意',
    answer:
      '嘔吐物処理でやってはいけないのは、強い摩擦・熱湯・塩素系漂白・消臭スプレーの上塗りです。感染症リスクを下げつつ汚れを広げないことが先で、取れない臭いとシミは{regionFull}の出張洗浄へ回すのが安全側です。',
    bullets: [
      'こすると繊維の奥へ押し込む',
      'ノロ等が疑われる場合は使い捨ての手袋と袋を使う',
      '表面がきれいに見えても内部の臭いが残ることが多い'
    ],
    lpHeadings: [H('heading-emergency-first-aid'), H('heading-compare-outreach'), H('heading-pricing')],
    relatedSlugs: ['outo2', 'outo1', 'outo3-2', 'seatbeltwash'],
    keywords: ['嘔吐物処理', 'やってはいけない', 'ノロウイルス']
  },
  insurance: {
    id: 'insurance',
    label: '個人賠償・車両保険',
    answer:
      '他人の車を汚した場合は相手または自分の個人賠償責任保険、自分の車なら車両保険（一般型）や車内清掃費用特約が使えることがあります。清掃前の写真保存と保険会社確認が先で、{regionFull}では見積書・領収書の発行に対応します。',
    bullets: [
      '撮影→保険会社へ連絡→見積、の順がトラブルになりにくい',
      '免責金額未満は自己負担になりやすい',
      '他人の子どもが嘔吐したケースは個人賠償の相談が多い'
    ],
    lpHeadings: [H('heading-insurance-matrix'), H('heading-pricing'), H('heading-faq')],
    relatedSlugs: ['outo3-2', 'outo3', 'funabasi-baisyou', 'sienta-baisyou-0en', 'un', 'outo1'],
    keywords: ['個人賠償責任保険', '車両保険', '車内清掃費用']
  },
  smell: {
    id: 'smell',
    label: '車内の臭い',
    answer:
      '拭いても戻る車内臭の正体は、シート内部のタンパク質汚れと雑菌です。芳香剤は混ざり臭を作るだけで、原因を温水吸引で吸い出す必要があります。{regionFull}の出張清掃では天井〜フロアまで発生源から処理します。',
    bullets: [
      '表面拭きだけでは菌の温床が残る',
      '水分の取り残しは生乾き臭・カビの原因になる',
      'エアコン臭はエバポレーター側の確認も必要'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-what-is')],
    relatedSlugs: ['no1', 'nioi1', 'jd1', 'ozon1', 'diy3'],
    keywords: ['車内消臭', '生活臭', '食べこぼし臭']
  },
  urine: {
    id: 'urine',
    label: 'おしっこ・尿臭',
    answer:
      '車内のおしっこは、表面を拭いただけではアンモニア臭が戻りやすいです。塩素系は使わず、吸い取り→中和→内部吸引が基本です。{regionFull}では座席・フロアの染み込みに出張洗浄で対応します。',
    bullets: [
      'タオルで吸い取り、こすらない',
      '塩素系漂白剤はシート劣化と臭い固定の原因',
      'レザー・ファブリックで手順が変わる'
    ],
    lpHeadings: [H('heading-emergency-pet'), H('heading-insurance-matrix'), H('heading-pricing')],
    relatedSlugs: ['nyou', 'siko', 'dgog2', 'un', 'outo1'],
    keywords: ['車内おしっこ', '尿臭', 'おもらし']
  },
  pet: {
    id: 'pet',
    label: 'ペット粗相・獣臭',
    answer:
      'ペットの嘔吐・尿・獣臭は、毛の除去だけでは終わりません。酵素洗浄と吸引、必要ならオゾンを組み合わせます。{regionFull}では立会不要の駐車場施工が可能です。',
    bullets: [
      '固形分を先に除去し、尿は吸い取る',
      '市販スプレーの重ねがけは獣臭を閉じ込める',
      '大型犬の尿はシート奥まで体重をかけて吸引する'
    ],
    lpHeadings: [H('heading-emergency-pet'), H('heading-emergency-first-aid'), H('heading-pricing')],
    relatedSlugs: ['siko', 'dgog2', 'gorudendog1', 'pettoouto2', 'ozon1'],
    keywords: ['ペット粗相', '犬臭', 'ペット嘔吐']
  },
  tobacco: {
    id: 'tobacco',
    label: 'タバコ・ヤニ',
    answer:
      'タバコ臭と天井のヤニは、芳香剤では消えません。天井・内張り・エアコン経路まで油膜を分解して拭き取る必要があります。{regionFull}の出張施工では売却前のヤニ取り相談も多いです。',
    bullets: [
      '天井の黄ばみは油膜なので水拭きだけでは落ちにくい',
      'シートと天井を同時に処理しないと臭いが戻る',
      '査定前の清掃は「ドアを開けた瞬間の空気」が残りやすい'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-voices')],
    relatedSlugs: ['taba1', 'tabccoyani', 'tabccoyani2', 'tabccoyani3', 'no1'],
    keywords: ['タバコ臭', 'ヤニ取り', '天井ヤニ']
  },
  ozone: {
    id: 'ozone',
    label: 'オゾン脱臭',
    answer:
      'オゾン脱臭は分子レベルの臭い分解に有効ですが、汚れの塊が残ったままでは効果が落ちます。先に洗浄・吸引し、仕上げにオゾンを使うのが順です。{regionFull}ではペット臭・タバコ臭の併用施工が中心です。',
    bullets: [
      '家庭用と業務用では発生量と施工時間が違う',
      '汚れを残したオゾンは再発しやすい',
      '施工後の換気が必要'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-faq')],
    relatedSlugs: ['ozon1', 'no1', 'siko', 'taba1'],
    keywords: ['オゾン脱臭', '業務用オゾン', 'ペット臭']
  },
  fish: {
    id: 'fish',
    label: '魚臭・海鮮汁',
    answer:
      '魚の汁やオキアミの臭いはアルカリと酸の中和が先で、芳香剤は逆効果です。フロアマット下まで届いている場合は家庭では取り切れません。{regionFull}では買い物帰り・釣りの帰りの相談に出張対応します。',
    bullets: [
      'こぼしたらすぐ吸い取り、こすらない',
      'お酢や重曹は初動向き、奥染みは吸引が必要',
      '夏場の湿気で生臭さが戻りやすい'
    ],
    lpHeadings: [H('heading-emergency-first-aid'), H('heading-pricing'), H('heading-compare-outreach')],
    relatedSlugs: ['sakananioi1', 'sakananioi3', 'okiami', 'ksc', 'kanisiru1'],
    keywords: ['魚臭', '生臭さ', 'オキアミ']
  },
  coffee: {
    id: 'coffee',
    label: 'コーヒー・飲みこぼし',
    answer:
      'コーヒー染みは酸性の色素汚れです。熱湯は定着を早め、ゴシゴシは繊維の奥へ押し込みます。ぬるま湯と中和、早めの吸引が基本です。{regionFull}では通勤中のこぼしを駐車場で処理できます。',
    bullets: [
      '熱を加えない',
      'アルカリ（セスキ等）で中和してから吸い取る',
      'シートレールまで流れたら家庭では限界'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-worries')],
    relatedSlugs: ['cof1', '100kinnkohi', '100kincoffee', 'passocoffee', 'j1'],
    keywords: ['コーヒー染み', '飲みこぼし', '100均']
  },
  kerosene: {
    id: 'kerosene',
    label: '灯油こぼし',
    answer:
      `車内の灯油は火気厳禁です。全ドア開放で換気し、液体をこすらず吸い取り、残臭は専門の灯油洗浄が必要です。{regionFull}では1席あたり${keroseneSeatPrice}（税込）の灯油専用洗浄に対応します。`,
    bullets: [
      '火気厳禁・すぐに換気する',
      '新聞紙や布で吸い取り、こすらない',
      'フロア下・断熱材まで達すると家庭では取れない'
    ],
    lpHeadings: [H('heading-emergency-kerosene'), H('heading-emergency-first-aid'), H('heading-pricing')],
    relatedSlugs: ['tt1', 'boxytoyu', 'boxytoyu1', '1l5', 'saitamaseren'],
    keywords: ['灯油こぼし', '灯油臭', 'ポリタンク']
  },
  mice: {
    id: 'mice',
    label: 'ネズミ被害',
    answer:
      '車内のネズミ臭・死骸臭は、原因物の除去と汚染箇所の洗浄が先で、消臭剤だけでは戻りません。配線噛みも点検対象です。{regionFull}では放置車両や駐車場の侵入相談に対応します。',
    bullets: [
      '臭いの発生源を特定してから消臭する',
      '侵入経路の封鎖が再発防止になる',
      '死骸が断熱材側だと分解が必要'
    ],
    lpHeadings: [H('heading-faq'), H('heading-pricing'), H('heading-compare-outreach')],
    relatedSlugs: ['nezumi', 'nezumi2', 'sinnnyuubousi', 'nezuumi'],
    keywords: ['ネズミ臭', '車内ネズミ', '侵入防止']
  },
  ranking: {
    id: 'ranking',
    label: '車内清掃の選び方',
    answer:
      '車内清掃店は「実績・料金の見え方・トラブル汚れへの対応力」で分けると選びやすいです。緊急の嘔吐・尿・灯油は出張専門、見た目の仕上げは店舗型、軽い定期ケアは給油所系が向きやすいです。{regionFull}の料金と事例は店舗ページで確認できます。',
    bullets: [
      '目的（緊急／仕上げ／定期）で正解が変わる',
      '最安だけだと奥染みは再発しやすい',
      '完全除去が難しい汚れ（灯油・猫尿）は先に説明がある店が安心'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-regional-cases')],
    relatedSlugs: ['ranking-osaka-carclean', 'ranking-hyougo-carclean', 'ranking-saitama-carclean', 'syuttyou22'],
    keywords: ['車内清掃ランキング', '業者の選び方', '出張 vs 店舗']
  },
  diy: {
    id: 'diy',
    label: '自分で車内掃除',
    answer:
      '自分で掃除できるのは軽い食べこぼしと初期の水分コントロールまでです。熱・塩素・強い摩擦はシートを傷め、臭いを固定します。深部の嘔吐・尿・カビ臭は{regionFull}のプロ吸引が安全側です。',
    bullets: [
      'バキューム→分解→叩いて移す→乾燥、の順',
      'ゴシゴシは禁物',
      'DIYで悪化したら早めに専門へ'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-emergency-first-aid'), H('heading-pricing')],
    relatedSlugs: ['diy3', 'j1', 'no1', 'outo2'],
    keywords: ['車内掃除 DIY', '自分で掃除', 'プロに頼る目安']
  },
  seatbelt: {
    id: 'seatbelt',
    label: 'シートベルト洗浄',
    answer:
      'シートベルトの酸っぱい臭いは、織り込み内部に嘔吐や汗が残っているサインです。水洗いしすぎると巻き取り不良の原因になるため、専用洗浄が安全です。{regionFull}では座席洗浄とセットで相談できます。',
    bullets: [
      '家庭の洗濯機は機構を傷めやすい',
      '臭いの元はベルト本体より根本側に残ることが多い',
      '座席と同時処理しないと再付着する'
    ],
    lpHeadings: [H('heading-emergency-vomit'), H('heading-pricing'), H('heading-faq')],
    relatedSlugs: ['seatbeltwash', 'outo1', 'outo2', 'no1'],
    keywords: ['シートベルト洗浄', 'シートベルトの臭い']
  },
  floor: {
    id: 'floor',
    label: 'フロア・床下',
    answer:
      'フロアの汚れはホースで丸洗いすると電気系と防錆を傷めます。マットを外し、水分を管理しながら吸引するのが基本です。{regionFull}では床下・レール周りの出張洗浄に対応します。',
    bullets: [
      '高圧ホースは車内に使わない',
      'マット下の湿気がカビと臭いの温床',
      'レールに液体が流れたら分解清掃が必要になる'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-faq')],
    relatedSlugs: ['yuka', 'yukasita', 'yuka1', 'era', 'noabetabeta'],
    keywords: ['車内フロア洗浄', '床下', 'ホース洗い禁止']
  },
  feces: {
    id: 'feces',
    label: 'うんち・排泄物',
    answer:
      'シートの排泄物は、つまみ取り→ぬるま湯で叩き出し→消臭、の順です。こすると定着します。感染症が気になる段階では{regionFull}のプロ洗浄を優先してください。',
    bullets: [
      '固形分を先に除去する',
      '熱湯・塩素は素材を傷める',
      '保険が使えるケースは写真撮影が先'
    ],
    lpHeadings: [H('heading-emergency-pet'), H('heading-insurance-matrix'), H('heading-pricing')],
    relatedSlugs: ['un', 'untt1', 'untt3', 'siko', 'outo3-2'],
    keywords: ['車内うんち', '排泄物', 'シート汚れ']
  },
  cupmen: {
    id: 'cupmen',
    label: 'カップ麺・スープ',
    answer:
      'カップ麺のスープは油分と塩分がシートに残り、乾くと臭いとベタつきが固定されます。熱いうちに広げず吸い取り、油分を分解して吸引します。{regionFull}ではファミリーカーの食べこぼし相談が多いです。',
    bullets: [
      '熱いままこすらない',
      '油分は中性〜アルカリで分解する',
      'フロアまでこぼれたらマット下も見る'
    ],
    lpHeadings: [H('heading-worries'), H('heading-pricing'), H('heading-compare-outreach')],
    relatedSlugs: ['cupmen1', 'cupmen2', 'cof1', 'no1'],
    keywords: ['カップ麺', 'スープ汚れ', '食べこぼし']
  },
  mold: {
    id: 'mold',
    label: '車内カビ',
    answer:
      '車内カビは湿気と汚れがセットで起きます。表面の黒点だけ拭いても胞子と臭いが残るため、洗浄・乾燥・必要ならオゾンが順です。{regionFull}の雨天・梅雨時期の相談に出張対応します。',
    bullets: [
      '塩素系は内装を傷めやすい',
      'エアコン内部のカビは送風乾燥の習慣も有効',
      '濡れたマットの放置が再発源'
    ],
    lpHeadings: [H('heading-faq'), H('heading-pricing'), H('heading-compare-outreach')],
    relatedSlugs: ['kb1', 'no1', 'ozon1', 'diy3'],
    keywords: ['車内カビ', 'カビ臭', '湿気']
  },
  leather: {
    id: 'leather',
    label: 'レザー・内装ケア',
    answer:
      '白レザーや本革は、強い洗剤と擦過で黒ずみ・ひび割れが出ます。汚れの種類を見て、pHと水分量を抑えて手入れします。{regionFull}では乗用車・輸入車の内装相談に対応します。',
    bullets: [
      '研磨剤・キッチン洗剤は避ける',
      '水分の入れすぎがシミの原因',
      '色落ちが出たら専門へ'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-faq')],
    relatedSlugs: ['s1', 'k1', 'koubebentzc', 'diy3'],
    keywords: ['レザーケア', '白レザー', '内装']
  },
  window: {
    id: 'window',
    label: '内窓の曇り',
    answer:
      '内側の窓曇りは、ヤニ・皮脂・シリコンの膜が原因です。外側だけ洗っても消えません。内窓専用の脱脂と仕上げが必要です。{regionFull}では車内清掃と同時施工できます。',
    bullets: [
      '内側を専用クロスで脱脂する',
      'エアコンの吹き出し汚れも曇りの原因',
      '夜間の対向車ライトでムラが見えやすい'
    ],
    lpHeadings: [H('heading-faq'), H('heading-pricing'), H('heading-compare-outreach')],
    relatedSlugs: ['kurumamadofuki1', 'taba1', 'tabccoyani'],
    keywords: ['内窓', '窓拭き', '曇り']
  },
  carwash: {
    id: 'carwash',
    label: '洗車・水垢',
    answer:
      '炎天下の洗車はウォータースポットの原因です。水温・日陰・拭き上げの順が先で、内装の臭いとは別問題です。車内の汚れが主なら{regionFull}の出張内装洗浄を選んでください。',
    bullets: [
      '直射日光下で石鹸分を乾かさない',
      '水垢とヤニは別の汚れ',
      '内装は高圧洗浄しない'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-what-is')],
    relatedSlugs: ['carwash1', 'carwash3', 'yuka', 'kurumamadofuki1'],
    keywords: ['洗車', 'ウォータースポット', '水垢']
  },
  outreach: {
    id: 'outreach',
    label: '出張車内清掃',
    answer:
      '出張車内清掃は、店舗へ預けず自宅・職場の駐車場で洗浄・消臭が完結するサービスです。代車不要・立会不要で、嘔吐や生活臭の緊急に向きます。{regionFull}は365日24時間受付です。',
    bullets: [
      '移動と預け期間がない',
      '深部汚れは家庭機材より業務用吸引が向く',
      `料金は現地見積が基本（${pricingLabel(pricingKei.label)} ${pricingKei.interiorCleaning}〜）`
    ],
    lpHeadings: [H('heading-what-is'), H('heading-compare-outreach'), H('heading-flow'), H('heading-pricing')],
    relatedSlugs: ['syuttyou22', 'syuttyou33', 'syuttyou55', 'sennjyou2', 'ranking-osaka-carclean'],
    keywords: ['出張車内清掃', '訪問クリーニング', '立会不要']
  },
  milk: {
    id: 'milk',
    label: '牛乳・乳製品',
    answer:
      '牛乳パックの破損はタンパク質汚れで、放置すると酸敗臭になります。酵素洗浄と吸引が有効です。{regionFull}の買い物帰り事例ではシートレールまで染みたケースがあります。',
    bullets: [
      '早めに吸い取り、熱は加えない',
      'レール内部は分解しないと残りやすい',
      'オゾンは仕上げ、洗浄が先'
    ],
    lpHeadings: [H('heading-regional-cases'), H('heading-pricing'), H('heading-emergency-first-aid')],
    relatedSlugs: ['sakaimilk', 'cof1', 'no1', 'outo1'],
    keywords: ['牛乳', '乳製品', '酸敗臭']
  },
  oil: {
    id: 'oil',
    label: 'オイル汚れ',
    answer:
      '作業着から移ったエンジンオイルは水拭きでは広がり、専用の油分分解が必要です。{regionFull}では座席の部分洗浄から対応します。',
    bullets: [
      '水で薄めて広げない',
      '油分用洗剤で浮かせてから吸引する',
      '布シートは奥まで浸透しやすい'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-compare-outreach'), H('heading-faq')],
    relatedSlugs: ['oilwash', 'oilwash1', 'tt1', 'diy3'],
    keywords: ['オイル汚れ', '作業着', '油分']
  },
  childseat: {
    id: 'childseat',
    label: 'チャイルドシート下の汚れ',
    answer:
      `チャイルドシートの下は、食べかす・砂・甘い飲み物が座面に残りやすい場所です。固形分はこすらず吸い取り、熱湯・塩素・消臭スプレーは使わないでください。座面の奥まで染みたベタつきは{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で吸引できます。`,
    bullets: [
      'シートを外す前に、周囲のカスと砂を掃除機で吸う',
      '甘い飲み物の糖分は、ゴシゴシすると繊維を傷めやすい',
      'チャイルドシート本体はメーカーの手入れ案内に従い、車のシート側は別に洗浄する'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-worries')],
    relatedSlugs: ['j1', 'diy3', 'yuka', 'sakaimilk', 'kusumi'],
    keywords: ['チャイルドシート汚れ', 'チャイルドシート下', '食べこぼし', '後部座席']
  },
  blood: {
    id: 'blood',
    label: 'シートの血液シミ',
    answer:
      `車内シートの血液（鼻血・けが・生理など）は、こすらず乾いた布で吸い取り、熱湯・塩素系・消臭スプレーは使わないでください。色が残ったシミは{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で、料金表の「加算」欄を目安に見積もります。`,
    bullets: [
      '乾いた布を押し当てて吸い、こすらない',
      '熱湯・塩素系・消臭スプレーはシミと臭いを固定しやすい',
      '人の手当は医療機関へ。シートの汚れについて病状は断定しない'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-flow'), H('heading-areas')],
    relatedSlugs: ['nyou', 'sakaimilk', 'outo2', 's1', 'diy3'],
    keywords: ['車内 血液', '鼻血 シミ', 'シート 血']
  },
  gum: {
    id: 'gum',
    label: 'シートのガム・溶けたチョコ',
    answer:
      `車のシートにガムや溶けたチョコ、アイスがついたときは、爪でこそがず、乾いた布へ移してください。熱や水で押し込むと繊維の奥へ広がります。ベタつきが残る場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で吸引できます。`,
    bullets: [
      '固まりを爪でこそがない',
      '乾いた布を押し当てて、浮いている分だけ移す',
      'ホースで床へ流さない'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-areas')],
    relatedSlugs: ['yuka', 'j1', 'diy3', 'oilwash1'],
    keywords: ['車内 ガム', 'シート ガム', '溶けたチョコ', 'シート ベタベタ']
  },
  rain: {
    id: 'rain',
    label: '車内の雨漏り・水濡れ',
    answer:
      `車内の雨漏りでシートやマットが水濡れしたときは、こすらず吸い取り、ホースで流さないでください。湿ったまま閉め切ると臭いが戻りやすいです。床まで染みた場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で吸引できます。`,
    bullets: [
      'マットを外し、乾いた布を押し当てて吸う',
      '車内をホースで洗わない',
      '乾いたつもりで窓を閉め切らない'
    ],
    lpHeadings: [H('heading-compare-outreach'), H('heading-pricing'), H('heading-areas')],
    relatedSlugs: ['yuka', 'kb1', 'diy3', 'no1'],
    keywords: ['車内雨漏り', 'シート水濡れ', '雨漏り臭い']
  },
  pethair: {
    id: 'pethair',
    label: 'ペットの毛',
    answer:
      `犬や猫の毛がシート、フロアマット、トランクの織り目に絡んだときは、粘着ローラーで押し込まず、浮いている分だけつまんでください。家庭の掃除機で奥が残る場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で扱います。セットの内容にペットの毛取りは含まれず、別途は「${petHairNote}」です。`,
    bullets: [
      '浮いている毛だけをつまみ、織り目へ押し込まない',
      'セットの掃除機に、ペットの毛取りは含まれない',
      '尿や嘔吐の臭いは、毛とは別に見る'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-areas'), H('heading-compare-outreach')],
    relatedSlugs: ['ozon1', 'siko', 'gorudendog1', 'pettoouto2'],
    keywords: ['車内 ペットの毛', '犬の毛 取れない', '車内清掃 ペット 毛'],
    faqs: [
      {
        q: '何を（What）：車に絡んだペットの毛は、何を取る仕事ですか？',
        a: 'シート、フロアマット、トランクに絡んだ犬や猫の毛を、駐車場で取る出張の車内清掃です。セットの掃除機とは別に、ペットの毛取りがあります。尿や嘔吐の処理とは別のテーマです。'
      },
      {
        q: 'なぜ（Why）：車の犬の毛は、なぜ家庭の掃除機で残りやすいのですか？',
        a: '当店のペットの毛のページでは、シートやフロアマットの織り目に細い毛が絡まり、家庭用掃除機では吸い取れない、粘着ローラーを何枚使ってもキリがない、という悩みを掲げています。指でつまんでもキリがない毛は、専用ツールで取り除く、とも案内しています。'
      },
      {
        q: '誰が（Who）：誰が車内のペットの毛を取りますか？',
        a: `${BUSINESS_NAME}の${SITE_PERSON_JOB_TITLE}（${SITE_PERSON_NAME}）のサービスです。ご自宅や勤務先の駐車場へ専門スタッフが出ます。本社は${HQ_ADDRESS_LINE}です。電話は${TEL_DISPLAY}です。`
      },
      {
        q: 'いつ（When）：いつ依頼できて、作業はどれくらいですか？',
        a: '受付は365日24時間です。案内では、作業時間は2時間程で、汚れがひどい場合は4時間くらいかけて洗浄する、とあります。見積は無料で、清掃中の立会は不要です。'
      },
      {
        q: 'どこで（Where）：どこで作業し、どの地域へ出張しますか？',
        a: '{regionFull}では、ご自宅や勤務先の駐車場で作業します。対応市区は地区ページの出張対応エリアに掲載しています。指定エリア外（主に島しょ部）は出張費が加算されます。コインパーキングを使う場合、その料金は別です。'
      },
      {
        q: 'どのように（How）：どのように依頼しますか？',
        a: `電話 ${TEL_DISPLAY}、または問い合わせフォームです。訪問後に現車を確認して見積もり、了承のあとで作業を始めます。支払い方法は現金、または銀行振込（先入金のみ）です。`
      },
      {
        q: 'いくら（How much）：ペットの毛の車内清掃はいくらですか？',
        a: `${keiInteriorPriceClause()}。座席シート単体は${seatOnlyPrice}からです。セットの内容にペットの毛取りは含まれません。別途の記載は「${petHairNote}」です。加算欄の項目名は「嘔吐、うんち」で、毛そのものにこの加算が付くとは料金表に書いてありません。お見積り後の追加請求はありません。訪問後に現車を確認して見積もります。`
      }
    ]
  },
  beer: {
    id: 'beer',
    label: 'ビール・お酒のこぼし',
    answer:
      `車のシートやフロアマットにビールやお酒をこぼしたときは、こすらず、乾いた布で浮いている分だけ吸い取ってください。表面が乾いても発酵臭が戻る場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で吸引できます。`,
    bullets: [
      'こすらず、乾いた布を押し当てて吸う',
      'ホースで床へ流さない',
      '翌日も臭いが戻るときは、縫い目やマットの下を疑う'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-areas'), H('heading-compare-outreach')],
    relatedSlugs: ['yuka', '100kinnkohi', 'sakaimilk', 'gamu-betatsuki'],
    keywords: ['車内 ビール こぼした', 'シート お酒 臭い', 'ビール 臭い 取れない'],
    faqs: [
      {
        q: '何を（What）：車内にこぼしたビールやお酒は、何を扱う仕事ですか？',
        a: 'シートやフロアマットにこぼしたビールやお酒を、駐車場で吸い上げる出張の車内清掃です。コーヒーの染み、牛乳、嘔吐の処理とは別のテーマです。'
      },
      {
        q: 'なぜ（Why）：車内のビールの臭いは、なぜ翌日に戻ることがあるのですか？',
        a: '表面が乾いても、シートの縫い目やフロアマットの下に液が残ると、ドアを開けたときに臭いが戻ることがあります。こすって押し込むと、液は繊維の奥へ広がりやすいです。'
      },
      {
        q: '誰が（Who）：誰が車内のビールやお酒の汚れを洗いますか？',
        a: `${BUSINESS_NAME}の${SITE_PERSON_JOB_TITLE}（${SITE_PERSON_NAME}）のサービスです。ご自宅や勤務先の駐車場へ専門スタッフが出ます。本社は${HQ_ADDRESS_LINE}です。電話は${TEL_DISPLAY}です。`
      },
      {
        q: 'いつ（When）：いつ依頼できて、作業はどれくらいですか？',
        a: '受付は365日24時間です。案内では、作業時間は2時間程で、汚れがひどい場合は4時間くらいかけて洗浄する、とあります。見積は無料で、清掃中の立会は不要です。'
      },
      {
        q: 'どこで（Where）：どこで作業し、どの地域へ出張しますか？',
        a: '{regionFull}では、ご自宅や勤務先の駐車場で作業します。対応市区は地区ページの出張対応エリアに掲載しています。指定エリア外（主に島しょ部）は出張費が加算されます。コインパーキングを使う場合、その料金は別です。'
      },
      {
        q: 'どのように（How）：どのように依頼しますか？',
        a: `電話 ${TEL_DISPLAY}、または問い合わせフォームです。訪問後に現車を確認して見積もり、了承のあとで作業を始めます。支払い方法は現金、または銀行振込（先入金のみ）です。`
      },
      {
        q: 'いくら（How much）：ビールやお酒をこぼした車内清掃はいくらですか？',
        a: `${keiInteriorPriceClause()}。座席シート単体は${seatOnlyPrice}からです。加算欄の項目名は「嘔吐、うんち」で、ビールやお酒にこの加算が付くとは料金表に書いてありません。お見積り後の追加請求はありません。訪問後に現車を確認して見積もります。`
      }
    ]
  },
  perfume: {
    id: 'perfume',
    label: '香水・芳香剤のこぼし',
    answer:
      `窓を閉めた車内に香水や液体の芳香剤がこもるときは、濡れた布で円を描かず、浮いている分だけ乾いた布へ移してください。別の芳香剤を上から足しても香りは抜けず、頭が痛くなることがあります。残る場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で吸引できます。`,
    bullets: [
      '閉めた窓の内側に、香料はこもりやすい',
      '浮いた分だけ布へ移し、床へ流さない',
      '別の芳香剤を足すと、甘い膜が重なる'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-areas'), H('heading-compare-outreach')],
    relatedSlugs: ['beer-kobosi', 'yuka', 'no1', 'tt1'],
    keywords: ['車内 香水 こぼした', '芳香剤 こぼした 臭い 取れない', '車内 香水 臭い'],
    faqs: [
      {
        q: '何を（What）：窓を閉めた車に残る香水や芳香剤は、何を吸い上げる仕事ですか？',
        a: 'シートやフロアマットに染みた香水と、液体の芳香剤を、駐車場で吸い上げる出張の車内清掃です。窓を閉めたあとに香りがこもり、頭が痛くなる相談を扱います。麦の発酵や嘔吐の処理とは、別の仕事です。'
      },
      {
        q: 'なぜ（Why）：香水をこぼした車は、なぜ窓を閉めると頭が痛くなるのですか？',
        a: '香料は、開いた窓より閉めた車室の内側に残りやすいです。表面が乾いても縫い目やマットの下にいると、翌朝また甘く立ちます。別の芳香剤を上から足すと香りが重なり、抜けにくくなります。濡れた布で円を描くと、織り目の奥へ逃げることもあります。'
      },
      {
        q: '誰が（Who）：強い香りの車を、誰が洗いますか？',
        a: `${BUSINESS_NAME}です。${SITE_PERSON_JOB_TITLE}の${SITE_PERSON_NAME}が担う出張で、専門スタッフがご自宅や勤務先の駐車場へ向かいます。本社の所在は${HQ_ADDRESS_LINE}。連絡の電話は${TEL_DISPLAY}です。`
      },
      {
        q: 'いつ（When）：香りがこもった車は、いつ頼めますか？',
        a: '電話の受付は365日、24時間です。見積は無料で、清掃のあいだに立ち会う必要はありません。案内では作業は2時間程、汚れがひどい場合は4時間くらいかけて洗浄する、とあります。'
      },
      {
        q: 'どこで（Where）：香水の染みた車は、どこで洗いますか？',
        a: '{regionFull}では、ご自宅か勤務先の駐車場が作業場所です。出す市区は、地区ページの出張対応エリアに並んでいます。指定エリアの外、主に島しょ部では出張費が加算されます。コインパーキングを使うとき、その料金は別にかかります。'
      },
      {
        q: 'どのように（How）：芳香剤をこぼした車は、どのように頼みますか？',
        a: `電話 ${TEL_DISPLAY} か、問い合わせフォームから知らせてください。スタッフが訪問し、現車を見て見積もります。了承のあとで洗い始めます。代金は、現金か銀行振込（先入金のみ）です。`
      },
      {
        q: 'いくら（How much）：香水や芳香剤をこぼした車内清掃は、いくらですか？',
        a: `基本は${keiInteriorPriceClause()}です。一脚だけの座席シートは${seatOnlyPrice}からです。料金表の加算欄は「嘔吐、うんち」という名前で、香水や芳香剤へこの加算が付くとは書かれていません。見積もったあとから、追加で請求することはありません。金額は、訪問して現車を見てから出します。`
      }
    ]
  },
  wajimi: {
    id: 'wajimi',
    label: 'シートの輪ジミ',
    answer:
      `車のシートに輪ジミが出たら、輪の内側をまた濡らさないこと。水分を足すほど、輪は外へ広がります。布の奥の皮脂やホコリが乾くときに縁へ寄り、輪だけが残ります。縁が消えない場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で座面ごと見ます。`,
    bullets: [
      '輪の内側を、また濡らさない',
      '乾くときに汚れは縁へ寄る',
      '洗剤が残ると、あとから輪が出ることがある'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-areas'), H('heading-compare-outreach')],
    relatedSlugs: ['100kinnkohi', 'diy3', 'amamori-mizunure', 'j1'],
    keywords: ['大阪 車 シート 輪ジミ', '車 シート 水拭き 輪ジミ', 'シート 輪ジミ 落とし方'],
    faqs: [
      {
        q: '何を（What）：水拭きのあとに残るシートの輪ジミは、何を見る仕事ですか？',
        a: '布シートに残った輪っか状のシミを、駐車場で座面ごと見る出張の車内清掃です。水拭き、汗、飲み物のあとに縁だけ濃くなる相談を扱います。コーヒーの茶色い染みや、雨漏りの床濡れとは別のテーマです。'
      },
      {
        q: 'なぜ（Why）：水で拭いたシートは、なぜ乾くと輪ジミになるのですか？',
        a: '布シートの奥には皮脂と細かいホコリが溜まっています。水分が入ると、それらは水と一緒に動き、乾くときに外側へ寄ります。残るのが輪です。輪の内側をまた濡らすと、水分がもう一段外へ走ります。洗剤が残っても、あとから輪が出ることがあります。'
      },
      {
        q: '誰が（Who）：シートの輪ジミは、誰が見に来ますか？',
        a: `${BUSINESS_NAME}の仕事です。${SITE_PERSON_JOB_TITLE}は${SITE_PERSON_NAME}で、専門スタッフがご自宅や勤務先の駐車場へ出ます。本社は${HQ_ADDRESS_LINE}。電話は${TEL_DISPLAY}です。`
      },
      {
        q: 'いつ（When）：輪ジミが残ったシートは、いつ頼めますか？',
        a: '受付は365日24時間です。見積は無料で、清掃のあいだに立ち会う必要はありません。案内では、作業時間は2時間程で、汚れがひどい場合は4時間くらいかけて洗浄する、とあります。'
      },
      {
        q: 'どこで（Where）：輪ジミの残った車は、どこで洗いますか？',
        a: '{regionFull}では、ご自宅か勤務先の駐車場が作業場所です。対応する市区は、地区ページの出張対応エリアに載っています。指定エリアの外、主に島しょ部では出張費が加算されます。コインパーキングを使う場合、その料金は別です。'
      },
      {
        q: 'どのように（How）：シートの輪ジミは、どのように頼みますか？',
        a: `電話 ${TEL_DISPLAY}、または問い合わせフォームです。訪問して現車を確認し、見積もります。了承のあとで作業を始めます。支払いは現金、または銀行振込（先入金のみ）です。`
      },
      {
        q: 'いくら（How much）：シートの輪ジミの車内清掃は、いくらですか？',
        a: `${keiInteriorPriceClause()}。座席シート単体は${seatOnlyPrice}からです。料金表の加算欄は「嘔吐、うんち」で、輪ジミにこの加算が付くとは書いてありません。革張りは「${additionalNote('革張り')}」です。お見積り後の追加請求はありません。金額は、訪問して現車を見てから出します。`
      }
    ]
  },
  ink: {
    id: 'ink',
    label: 'シートのインク・油性ペン',
    answer:
      `車のシートにボールペンや油性ペンのインクがついたときは、こすって線を太くしないでください。除光液やアルコールの多用は素材を傷めることがあるので、先に布か革かを見て、目立たない場所で試します。色が残る場合は{regionFull}の出張車内清掃（${keiInteriorPriceClause()}）で座面ごと見ます。`,
    bullets: [
      'こすらず、線を太くしない',
      '除光液やアルコールを、いきなり重ねない',
      '布か革かを見て、目立たない場所で試す'
    ],
    lpHeadings: [H('heading-pricing'), H('heading-areas'), H('heading-compare-outreach')],
    relatedSlugs: ['100kinnkohi', 'diy3', 'ketsueki-shimi', 'oilwash1'],
    keywords: ['大阪 車 シート インク', '車 シート ボールペン 落とし方', '車内 油性ペン 汚れ'],
    faqs: [
      {
        q: '何を（What）：シートについたボールペンや油性ペンのインクは、何を見る仕事ですか？',
        a: '布や革のシートに残ったボールペン、油性ペンの色を、駐車場で座面ごと見る出張の車内清掃です。子どもの落書きや、キャップの外れたペンの相談を扱います。コーヒーの茶色い染みや、血液の赤いシミとは別のテーマです。'
      },
      {
        q: 'なぜ（Why）：車のシートのインクは、なぜこすると線が太くなるのですか？',
        a: '油性のインクは水に溶けにくく、布の糸のすきまに残りやすいです。ティッシュや指でこすると、色が横へにじみ、線が太く見えます。除光液やアルコールを何度も重ねると、生地の色が抜けたり表面が荒れたりすることがあります。先に素材を見て、目立たない場所で試す、というのが慎重な扱いです。'
      },
      {
        q: '誰が（Who）：シートのインク汚れは、誰が見に来ますか？',
        a: `${BUSINESS_NAME}の仕事です。${SITE_PERSON_JOB_TITLE}は${SITE_PERSON_NAME}で、専門スタッフがご自宅や勤務先の駐車場へ出ます。本社は${HQ_ADDRESS_LINE}。電話は${TEL_DISPLAY}です。`
      },
      {
        q: 'いつ（When）：インクが残ったシートは、いつ頼めますか？',
        a: '受付は365日24時間です。見積は無料で、清掃のあいだに立ち会う必要はありません。案内では、作業時間は2時間程で、汚れがひどい場合は4時間くらいかけて洗浄する、とあります。'
      },
      {
        q: 'どこで（Where）：インクの残った車は、どこで洗いますか？',
        a: '{regionFull}では、ご自宅か勤務先の駐車場が作業場所です。対応する市区は、地区ページの出張対応エリアに載っています。指定エリアの外、主に島しょ部では出張費が加算されます。コインパーキングを使う場合、その料金は別です。'
      },
      {
        q: 'どのように（How）：シートのインク汚れは、どのように頼みますか？',
        a: `電話 ${TEL_DISPLAY}、または問い合わせフォームです。訪問して現車を確認し、見積もります。了承のあとで作業を始めます。支払いは現金、または銀行振込（先入金のみ）です。`
      },
      {
        q: 'いくら（How much）：シートのインクの車内清掃は、いくらですか？',
        a: `${keiInteriorPriceClause()}。座席シート単体は${seatOnlyPrice}からです。料金表の加算欄は「嘔吐、うんち」で、インクにこの加算が付くとは書いてありません。革張りは「${additionalNote('革張り')}」です。お見積り後の追加請求はありません。金額は、訪問して現車を見てから出します。`
      }
    ]
  },
  general: {
    id: 'general',
    label: '車内清掃（総合）',
    answer:
      '車内のシミと臭いは、表面をきれいにしても内部に原因が残ると戻ります。応急処置のあとは、{regionFull}の出張車内清掃（駐車場完結・365日受付）で発生源から洗浄するのが確実です。',
    bullets: [
      'まずは広げない・こすらない',
      '芳香剤は原因の除去ではない',
      '料金・応急処置・保険は地区LPで確認できる'
    ],
    lpHeadings: [H('heading-what-is'), H('heading-pricing'), H('heading-blog-list')],
    relatedSlugs: ['no1', 'outo1', 'syuttyou22', 'diy3'],
    keywords: ['車内清掃', '車内クリーニング', '出張']
  }
};

/**
 * Natural search questions for the first blog FAQ.
 * Keyed by topic so the visible FAQ and FAQPage JSON-LD stay off the
 * mechanical `${label}はどうすればいいですか？` template.
 */
export const BLOG_TOPIC_FAQ_QUESTIONS: Record<BlogTopicId, string> = {
  vomit: '車で子どもが吐いたら最初に何をすればいい？',
  'vomit-dont': '車の嘔吐物処理でやってはいけないことは？',
  insurance: '車内を汚したとき、保険は使えますか？',
  smell: '車の臭いが消えないときはどうすればいい？',
  urine: '車のシートにおしっこが染みたらどうすればいい？',
  pet: 'ペットが車で粗相したらどうすればいい？',
  tobacco: '車のタバコ臭やヤニは自分で取れますか？',
  ozone: '車のオゾン脱臭はどんなときに効果がありますか？',
  fish: '車に魚の汁がこぼれて臭いが残ったらどうする？',
  coffee: '車のシートにコーヒーをこぼしたらどうすればいい？',
  kerosene: '車内に灯油をこぼしたら最初に何をすればいい？',
  mice: '車にネズミの臭いがついたらどうすればいい？',
  ranking: '車内清掃の業者はどう選べばいい？',
  diy: '車内の汚れはどこまで自分で掃除できますか？',
  seatbelt: 'シートベルトが酸っぱい臭いのときはどうすればいい？',
  floor: '車のフロアを水で丸洗いしてもいいですか？',
  feces: '車のシートにうんちがついたらどうすればいい？',
  cupmen: '車にカップ麺のスープをこぼしたらどうする？',
  mold: '車内にカビが生えたらどうすればいい？',
  leather: '革シートの汚れは自分で落としてもいいですか？',
  window: '車の内側の窓が曇るのはなぜですか？',
  carwash: '炎天下に洗車すると水垢はつきますか？',
  outreach: '出張の車内清掃はどんなときに頼めますか？',
  milk: '車に牛乳をこぼして臭くなったらどうすればいい？',
  oil: '作業着のオイルがシートについたらどう落とせますか？',
  childseat: 'チャイルドシートの下の食べかすやベタつきはどうすればいい？',
  blood: '車のシートに血液のシミがついたらどうすればいい？',
  gum: '車のシートにガムがついたらどうすればいい？',
  rain: '車内が雨漏りしてシートが水濡れしたらどうすればいい？',
  pethair: '何を（What）：車に絡んだペットの毛は、何を取る仕事ですか？',
  beer: '何を（What）：車内にこぼしたビールやお酒は、何を扱う仕事ですか？',
  perfume: '何を（What）：窓を閉めた車に残る香水や芳香剤は、何を吸い上げる仕事ですか？',
  wajimi: '何を（What）：水拭きのあとに残るシートの輪ジミは、何を見る仕事ですか？',
  ink: '何を（What）：シートについたボールペンや油性ペンのインクは、何を見る仕事ですか？',
  general: '車のシミや臭いが戻るときはどうすればいい？'
};

/** Exact filename slug → topic. Keep in sync with src/content/blog. */
export const SLUG_TO_TOPIC: Record<string, BlogTopicId> = {
  '100kincoffee': 'coffee',
  '100kinnkohi': 'coffee',
  '100kinnsennsya': 'vomit',
  '100kinnsennsya2': 'vomit',
  '100kinnsennsya3': 'vomit',
  '100kinnsennsya5': 'vomit',
  '1043': 'general',
  '10kinkohi': 'coffee',
  '1l5': 'kerosene',
  '53-3': 'general',
  boxytoyu: 'kerosene',
  boxytoyu1: 'kerosene',
  boxytoyu2: 'kerosene',
  carwash1: 'carwash',
  carwash2: 'carwash',
  carwash3: 'carwash',
  carwash4: 'carwash',
  cof1: 'coffee',
  cupmen1: 'cupmen',
  cupmen2: 'cupmen',
  cupmen3: 'cupmen',
  cupmen5: 'cupmen',
  dgog2: 'pet',
  diy3: 'diy',
  era: 'floor',
  fss: 'smell',
  fukuokalancru: 'general',
  'funabasi-baisyou': 'insurance',
  funabasidelica: 'general',
  gorudendog1: 'pet',
  haria5sen: 'smell',
  j1: 'diy',
  jd1: 'smell',
  k1: 'leather',
  kanisiru1: 'fish',
  kb1: 'mold',
  koubebentzc: 'leather',
  ksc: 'fish',
  kurumamadofuki1: 'window',
  kusumi: 'general',
  ky1: 'vomit',
  nezumi: 'mice',
  nezumi2: 'mice',
  nezumi22: 'mice',
  nezuumi: 'mice',
  nioi1: 'smell',
  nioi111: 'smell',
  no1: 'smell',
  noabetabeta: 'floor',
  noteauranioi: 'smell',
  nyou: 'urine',
  oilwash: 'oil',
  oilwash1: 'oil',
  okiami: 'fish',
  okinawalanglari: 'general',
  okinawasuna: 'general',
  outo1: 'vomit',
  outo2: 'vomit-dont',
  outo3: 'insurance',
  'outo3-2': 'insurance',
  ozon1: 'ozone',
  passocoffee: 'coffee',
  pettoouto2: 'pet',
  'post-1783086904242': 'coffee',
  puriusnioi: 'smell',
  'ranking-hyougo-carclean': 'ranking',
  'ranking-osaka-carclean': 'ranking',
  'ranking-saitama-carclean': 'ranking',
  s1: 'leather',
  sa: 'fish',
  saitamaseren: 'kerosene',
  sakaimilk: 'milk',
  sakananioi1: 'fish',
  sakananioi2: 'fish',
  sakananioi3: 'fish',
  sakananioi4: 'fish',
  seatbeltwash: 'seatbelt',
  sennjyou2: 'outreach',
  setagayasienta: 'vomit',
  'sienta-baisyou-0en': 'insurance',
  siko: 'pet',
  sinnnyuubousi: 'mice',
  sk1: 'fish',
  syuttyou22: 'outreach',
  syuttyou33: 'outreach',
  syuttyou55: 'outreach',
  taba1: 'tobacco',
  tabccoyani: 'tobacco',
  tabccoyani2: 'tobacco',
  tabccoyani3: 'tobacco',
  tabccoyani4: 'tobacco',
  toyotavoxy: 'general',
  tt1: 'kerosene',
  un: 'feces',
  untt1: 'feces',
  untt2: 'feces',
  untt3: 'feces',
  untt4: 'feces',
  vezelmiyagi: 'general',
  vezelsmell: 'smell',
  voxtpika: 'general',
  yuka: 'floor',
  yuka1: 'floor',
  yukasita: 'floor',
  'childseat-yogore': 'childseat',
  'ketsueki-shimi': 'blood',
  'gamu-betatsuki': 'gum',
  'amamori-mizunure': 'rain',
  'pet-kenuke': 'pethair',
  'beer-kobosi': 'beer',
  'kousui-kobosi': 'perfume',
  'sheet-wajimi': 'wajimi',
  'sheet-ink': 'ink',
  '他人の車に嘔吐　個人賠償責任保険で解決できる': 'insurance',
  '車の魚臭さ撃退': 'fish'
};

const SLUG_PREFIX_RULES: { test: (slug: string) => boolean; topic: BlogTopicId }[] = [
  { test: (s) => s.startsWith('ranking-'), topic: 'ranking' },
  { test: (s) => s.startsWith('outo'), topic: 'vomit' },
  { test: (s) => s.startsWith('sakananioi') || s.includes('fish'), topic: 'fish' },
  { test: (s) => s.startsWith('tabccoyani') || s.startsWith('taba'), topic: 'tobacco' },
  { test: (s) => s.startsWith('nezumi') || s.includes('nezuumi'), topic: 'mice' },
  { test: (s) => s.startsWith('cupmen'), topic: 'cupmen' },
  { test: (s) => s.startsWith('carwash'), topic: 'carwash' },
  { test: (s) => s.startsWith('syuttyou'), topic: 'outreach' },
  { test: (s) => s.startsWith('untt') || s === 'un', topic: 'feces' },
  { test: (s) => s.includes('kohi') || s.includes('coffee') || s.startsWith('cof'), topic: 'coffee' },
  { test: (s) => s.startsWith('boxytoyu') || s === 'tt1', topic: 'kerosene' },
  { test: (s) => s.startsWith('nioi') || s === 'no1', topic: 'smell' }
];

export function detectTopicId(
  slug: string,
  title = '',
  categories: string[] = []
): BlogTopicId {
  const normalized = slug.replace(/\.md$/, '').trim();
  if (normalized && SLUG_TO_TOPIC[normalized]) return SLUG_TO_TOPIC[normalized];

  for (const rule of SLUG_PREFIX_RULES) {
    if (rule.test(normalized)) return rule.topic;
  }

  const haystack = `${title} ${categories.join(' ')}`;
  if (/チャイルドシート/.test(haystack) && !/嘔吐|ゲロ|尿|おしっこ|灯油|ペット|犬|猫/.test(haystack)) {
    return 'childseat';
  }
  if (/保険|賠償/.test(haystack)) return 'insurance';
  if (/嘔吐|ゲロ|酔い/.test(haystack)) return 'vomit';
  if (/血液|鼻血|血のシミ/.test(haystack)) return 'blood';
  if (/ガム|溶けたチョコ|チョコレート|飴/.test(haystack)) return 'gum';
  if (/灯油/.test(haystack)) return 'kerosene';
  if (/毛/.test(haystack) && /ペット|犬|猫/.test(haystack)) return 'pethair';
  if (/ペット|犬|猫/.test(haystack)) return 'pet';
  if (/タバコ|ヤニ/.test(haystack)) return 'tobacco';
  if (/輪ジミ|輪じみ|輪染み/.test(haystack)) return 'wajimi';
  if (/インク|ボールペン|油性ペン/.test(haystack)) return 'ink';
  if (/雨漏り|水濡れ/.test(haystack)) return 'rain';
  if (/魚|海鮮/.test(haystack)) return 'fish';
  if (/ビール|お酒|日本酒|焼酎|ワイン|麦酒/.test(haystack)) return 'beer';
  if (/香水|芳香剤/.test(haystack)) return 'perfume';
  if (/ニオイ|臭い|消臭/.test(haystack)) return 'smell';
  if (/ランキング|比較/.test(haystack)) return 'ranking';

  return 'general';
}

export function getBlogTopic(
  slug: string,
  title = '',
  categories: string[] = []
): BlogTopic {
  return BLOG_TOPICS[detectTopicId(slug, title, categories)];
}

export const AIO_ANSWER_START = '<!-- aio-answer-first -->';
export const AIO_ANSWER_END = '<!-- /aio-answer-first -->';

export const FEATURED_LP_SLUGS = ['outo1', 'outo2', 'no1', 'outo3-2', 'tt1', 'ozon1'] as const;
