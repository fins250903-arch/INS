import assert from 'node:assert/strict';
import fs from 'node:fs';
import regionLpsExtra from '../src/data/region-lp-extra.json';
import regionLpsMain from '../src/data/region-lp.json';
import { BLOG_TOPIC_FAQ_QUESTIONS, detectTopicId, getBlogTopic } from '../src/data/blog-topics.ts';
import { buildRegionFaqs } from '../src/data/lp-faqs.ts';
import { buildAnswerFirstMarkdown, buildTopicFaqs, hasAnswerFirstBlock, rewriteInternalBlogHrefs, upsertAnswerFirstBlock } from '../src/lib/blog-aio-text.ts';
import { canonicalUrl, sameOriginPath } from '../src/lib/canonical-url.ts';
import { selectPostsForRegionLp } from '../src/lib/blog-lp-feed.ts';
import { aioConclusion, aioFaqs, aioHeadOfficeNote, renderLlmsFullTxt } from '../src/data/aio-summary.ts';
import { SITE_CONTENT_UPDATED, SITE_PERSON_NAME } from '../src/data/site.ts';
import { includeInSitemap, sitemapLastmod } from './sitemap-policy.ts';

assert.equal(detectTopicId('outo1'), 'vomit');
assert.equal(detectTopicId('outo3-2'), 'insurance');
assert.equal(detectTopicId('ranking-osaka-carclean'), 'ranking');
assert.equal(detectTopicId('sakananioi3'), 'fish');
assert.equal(detectTopicId('boxytoyu1'), 'kerosene');
assert.equal(detectTopicId('unknown-slug', '灯油をこぼした'), 'kerosene');
assert.equal(detectTopicId('childseat-yogore'), 'childseat');
assert.equal(detectTopicId('unknown-slug', 'チャイルドシートの下の汚れ'), 'childseat');
assert.equal(detectTopicId('unknown-slug', 'チャイルドシートに嘔吐'), 'vomit');
assert.equal(detectTopicId('ketsueki-shimi'), 'blood');
assert.equal(detectTopicId('unknown-slug', '車内シートの血液のシミ'), 'blood');
assert.equal(detectTopicId('unknown-slug', '嘔吐と血液'), 'vomit');
assert.equal(detectTopicId('gamu-betatsuki'), 'gum');
assert.equal(detectTopicId('unknown-slug', '大阪で車のシートにガムがついた'), 'gum');
assert.equal(detectTopicId('unknown-slug', 'チャイルドシートの下のベタつき'), 'childseat');
assert.equal(detectTopicId('j1', '山崎家族の相棒'), 'diy');
assert.equal(detectTopicId('amamori-mizunure'), 'rain');
assert.equal(detectTopicId('unknown-slug', '大阪で車内が雨漏りした'), 'rain');
assert.equal(detectTopicId('pet-kenuke'), 'pethair');
assert.equal(detectTopicId('unknown-slug', '大阪で車内のペットの毛が取れない'), 'pethair');
assert.equal(detectTopicId('unknown-slug', '車の犬の毛が取れない'), 'pethair');
assert.equal(detectTopicId('beer-kobosi'), 'beer');
assert.equal(detectTopicId('unknown-slug', '大阪で車内にビールをこぼした'), 'beer');
assert.equal(detectTopicId('unknown-slug', '車のシートにお酒をこぼして臭い'), 'beer');
assert.equal(detectTopicId('kousui-kobosi'), 'perfume');
assert.equal(detectTopicId('unknown-slug', '大阪で車内に香水をこぼした'), 'perfume');
assert.equal(detectTopicId('unknown-slug', '車 芳香剤 こぼした 臭い 取れない'), 'perfume');
assert.equal(detectTopicId('sheet-wajimi'), 'wajimi');
assert.equal(detectTopicId('unknown-slug', '大阪で車のシートに輪ジミが出た'), 'wajimi');
assert.equal(detectTopicId('unknown-slug', '車 シート 水拭き 輪ジミ 落とし方'), 'wajimi');
assert.equal(detectTopicId('sheet-ink'), 'ink');
assert.equal(detectTopicId('unknown-slug', '大阪で車のシートにボールペンのインクがついた'), 'ink');
assert.equal(detectTopicId('unknown-slug', '車内 油性ペン 汚れ'), 'ink');
assert.equal(detectTopicId('100kinnkohi'), 'coffee');
assert.equal(detectTopicId('sakaimilk'), 'milk');
assert.equal(detectTopicId('nioi1'), 'smell');
assert.equal(detectTopicId('siko'), 'pet');
assert.equal(detectTopicId('unknown-slug', 'ペットが車で粗相したら'), 'pet');
assert.equal(detectTopicId('ozon1'), 'ozone');
assert.equal(detectTopicId('yuka'), 'floor');
assert.equal(detectTopicId('kb1'), 'mold');

const topic = getBlogTopic('outo1');
assert.ok(topic.answer.includes('{regionFull}'));
assert.ok(topic.lpHeadings.some((item) => item.id === 'heading-emergency-first-aid'));

const block = buildAnswerFirstMarkdown({
  slug: 'outo1',
  title: '車内で嘔吐',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(block.includes('<!-- aio-answer-first -->'));
assert.ok(block.includes('## 結論（先に読む）'));
assert.ok(block.includes('大阪府'));
assert.ok(block.includes('/osaka/#heading-emergency-first-aid'));
assert.ok(block.includes('tel:070-8428-0866'));
assert.ok(block.includes('LINEでお問い合わせ'));
assert.ok(block.includes('https://lin.ee/Xs8Orp2'));
assert.ok(block.includes('/contact/'));
assert.ok(block.includes('#heading-pricing'));

const withRelated = buildAnswerFirstMarkdown({
  slug: 'outo1',
  title: '車内で嘔吐',
  regionFull: '大阪府',
  regionSlug: 'osaka',
  relatedPosts: [{ href: '/blog/osaka/outo2/', label: 'やってはいけない嘔吐処理' }]
});
assert.ok(withRelated.includes('/blog/osaka/outo2/'));
assert.ok(withRelated.includes('今すぐ大阪府で依頼する'));

const rewritten = rewriteInternalBlogHrefs('/blog/fukuoka/outo3-2/', (slug, preferred) => {
  if (slug !== 'outo3-2') return null;
  if (preferred === 'fukuoka') return { region: 'osaka', slug: 'outo3-2' };
  return { region: 'osaka', slug: 'outo3-2' };
});
assert.equal(rewritten, '/blog/osaka/outo3-2/');

const keepDistinct = rewriteInternalBlogHrefs('/blog/fukuoka/outo3/', (slug) => {
  if (slug === 'outo3') return { region: 'fukuoka', slug: 'outo3' };
  if (slug === 'outo3-2') return { region: 'osaka', slug: 'outo3-2' };
  return null;
});
assert.equal(keepDistinct, '/blog/fukuoka/outo3/');

assert.equal(canonicalUrl('/osaka/#heading-pricing'), 'https://insbs.net/osaka/#heading-pricing');
assert.equal(canonicalUrl('/blog/osaka/outo1/'), 'https://insbs.net/blog/osaka/outo1/');

const once = upsertAnswerFirstBlock('本文のはじまり', block);
const twice = upsertAnswerFirstBlock(once, block);
assert.equal((twice.match(/## 結論（先に読む）/g) || []).length, 1);
assert.ok(hasAnswerFirstBlock(twice));
assert.ok(twice.includes('本文のはじまり'));

const fakePosts = [
  {
    id: 'osaka/new-post',
    data: {
      title: '新しい大阪記事',
      date: new Date('2026-09-01'),
      region: 'osaka',
      regionFull: '大阪府',
      draft: false,
      categories: []
    }
  },
  {
    id: 'fukuoka/outo1',
    data: {
      title: '福岡の嘔吐記事',
      date: new Date('2026-01-01'),
      region: 'fukuoka',
      regionFull: '福岡県',
      draft: false,
      categories: []
    }
  },
  {
    id: 'osaka/nara-case',
    data: {
      title: '奈良向け記事',
      date: new Date('2026-08-01'),
      region: 'osaka',
      regionFull: '奈良県',
      draft: false,
      categories: ['nara']
    }
  }
] ;

const osakaFeed = selectPostsForRegionLp(fakePosts, {
  regionSlug: 'osaka',
  regionName: '大阪',
  regionFull: '大阪府',
  limit: 8
});
assert.equal(osakaFeed[0].post.data.title, '新しい大阪記事');
assert.equal(osakaFeed[0].href, '/blog/osaka/new-post/');
assert.ok(osakaFeed.every((item) => item.href.startsWith('/blog/')));
assert.ok(!osakaFeed[0].href.includes('.md'));

const naraFeed = selectPostsForRegionLp(fakePosts, {
  regionSlug: 'nara',
  regionName: '奈良',
  regionFull: '奈良県',
  limit: 8
});
assert.equal(naraFeed[0].post.data.title, '奈良向け記事');
assert.equal(naraFeed[0].reason, 'regionFull');

const vomitFaqs = buildTopicFaqs({ slug: 'outo1', regionFull: '大阪府' });
assert.equal(vomitFaqs[0].q, '車で子どもが吐いたら最初に何をすればいい？');
assert.equal(vomitFaqs[0].a.includes('大阪府'), true);

const dontFaqs = buildTopicFaqs({ slug: 'outo2', regionFull: '滋賀県' });
assert.equal(dontFaqs[0].q, '車の嘔吐物処理でやってはいけないことは？');
assert.equal(dontFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS['vomit-dont']);

const hairFaqs = buildTopicFaqs({ slug: 'pet-kenuke', regionFull: '大阪府' });
assert.equal(hairFaqs.length, 7);
assert.equal(hairFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS.pethair);
for (const label of ['何を', 'なぜ', '誰が', 'いつ', 'どこで', 'どのように', 'いくら']) {
  assert.equal(hairFaqs.some((faq) => faq.q.includes(label)), true, label);
}
const hairPrice = hairFaqs.find((faq) => faq.q.includes('いくら'));
assert.ok(hairPrice);
assert.match(hairPrice.a, /24,000円/);
assert.match(hairPrice.a, /18,000円/);
assert.match(hairPrice.a, /5,000円/);
assert.match(hairPrice.a, /嘔吐、うんち/);
assert.equal(hairPrice.a.includes('E-E-A-T'), false);
const hairWhere = hairFaqs.find((faq) => faq.q.includes('どこで'));
assert.ok(hairWhere);
assert.match(hairWhere.a, /大阪府/);
const hairWho = hairFaqs.find((faq) => faq.q.includes('誰が'));
assert.ok(hairWho);
assert.match(hairWho.a, /今井雄策/);
assert.match(hairWho.a, /070-8428-0866/);
assert.match(hairWho.a, /岡山県岡山市南区西市５９１/);

const hairBlock = buildAnswerFirstMarkdown({
  slug: 'pet-kenuke',
  title: '大阪で車内のペットの毛が取れないとき',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(hairBlock.includes('<!-- aio-answer-first -->'));
assert.ok(hairBlock.includes('## 結論（先に読む）'));
assert.ok(hairBlock.includes('/osaka/#heading-pricing'));
assert.ok(hairBlock.includes('/osaka/#heading-areas'));
assert.ok(hairBlock.includes('/osaka/#heading-compare-outreach'));
assert.ok(hairBlock.includes('/osaka/pet-ke/'));
assert.equal(hairBlock.includes('毛の除去だけでは終わりません'), false);

const hairArticle = fs.readFileSync(new URL('../src/content/blog/osaka/pet-kenuke.md', import.meta.url), 'utf8');
assert.match(hairArticle, /^---[\s\S]*\ndraft: false\n/);
assert.equal(hairArticle.includes('*'), false);
assert.equal(hairArticle.includes('いかがでしたか'), false);
const hairBody = hairArticle.replace(/^---[\s\S]*?---\r?\n/, '');
const hairChars = hairBody
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/^#+\s*/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[\s\u3000]+/g, '').length;
assert.equal(hairChars, 980);

const beerFaqs = buildTopicFaqs({ slug: 'beer-kobosi', regionFull: '大阪府' });
assert.equal(beerFaqs.length, 7);
assert.equal(beerFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS.beer);
for (const label of ['何を', 'なぜ', '誰が', 'いつ', 'どこで', 'どのように', 'いくら']) {
  assert.equal(beerFaqs.some((faq) => faq.q.includes(label)), true, label);
}
const beerPrice = beerFaqs.find((faq) => faq.q.includes('いくら'));
assert.ok(beerPrice);
assert.match(beerPrice.a, /24,000円/);
assert.match(beerPrice.a, /18,000円/);
assert.match(beerPrice.a, /嘔吐、うんち/);
assert.equal(beerPrice.a.includes('E-E-A-T'), false);
assert.equal(beerPrice.a.includes('熱湯'), false);
assert.equal(beerPrice.a.includes('塩素'), false);
const beerWho = beerFaqs.find((faq) => faq.q.includes('誰が'));
assert.ok(beerWho);
assert.match(beerWho.a, /今井雄策/);
assert.match(beerWho.a, /070-8428-0866/);
assert.match(beerWho.a, /岡山県岡山市南区西市５９１/);

const beerBlock = buildAnswerFirstMarkdown({
  slug: 'beer-kobosi',
  title: '大阪で車内にビールやお酒をこぼしたとき',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(beerBlock.includes('<!-- aio-answer-first -->'));
assert.ok(beerBlock.includes('## 結論（先に読む）'));
assert.ok(beerBlock.includes('/osaka/#heading-pricing'));
assert.ok(beerBlock.includes('/osaka/#heading-areas'));
assert.ok(beerBlock.includes('/osaka/#heading-compare-outreach'));
assert.equal(beerBlock.includes('/osaka/pet-ke/'), false);

const beerArticle = fs.readFileSync(new URL('../src/content/blog/osaka/beer-kobosi.md', import.meta.url), 'utf8');
assert.match(beerArticle, /^---[\s\S]*\ndraft: false\n/);
assert.equal(beerArticle.includes('*'), false);
assert.equal(beerArticle.includes('いかがでしたか'), false);
assert.equal(beerArticle.includes('熱湯'), false);
assert.equal(beerArticle.includes('塩素'), false);
assert.equal(beerArticle.includes('ベタ'), false);
const beerBody = beerArticle.replace(/^---[\s\S]*?---\r?\n/, '');
const beerChars = beerBody
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/^#+\s*/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[\s\u3000]+/g, '').length;
assert.equal(beerChars, 980);
assert.equal(includeInSitemap('https://insbs.net/blog/osaka/beer-kobosi/'), true);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/beer-kobosi/'), '2026-12-10');

const perfumeFaqs = buildTopicFaqs({ slug: 'kousui-kobosi', regionFull: '大阪府' });
assert.equal(perfumeFaqs.length, 7);
assert.equal(perfumeFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS.perfume);
for (const label of ['何を', 'なぜ', '誰が', 'いつ', 'どこで', 'どのように', 'いくら']) {
  assert.equal(perfumeFaqs.some((faq) => faq.q.includes(label)), true, label);
}
const perfumePrice = perfumeFaqs.find((faq) => faq.q.includes('いくら'));
assert.ok(perfumePrice);
assert.match(perfumePrice.a, /24,000円/);
assert.match(perfumePrice.a, /18,000円/);
assert.match(perfumePrice.a, /嘔吐、うんち/);
assert.equal(perfumePrice.a.includes('E-E-A-T'), false);
assert.equal(perfumePrice.a.includes('ベタ'), false);
const perfumeWho = perfumeFaqs.find((faq) => faq.q.includes('誰が'));
assert.ok(perfumeWho);
assert.match(perfumeWho.a, /今井雄策/);
assert.match(perfumeWho.a, /070-8428-0866/);
assert.match(perfumeWho.a, /岡山県岡山市南区西市５９１/);

const perfumeBlock = buildAnswerFirstMarkdown({
  slug: 'kousui-kobosi',
  title: '大阪で車内に香水や液体の芳香剤をこぼしたとき',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(perfumeBlock.includes('<!-- aio-answer-first -->'));
assert.ok(perfumeBlock.includes('## 結論（先に読む）'));
assert.ok(perfumeBlock.includes('LINEでお問い合わせ'));
assert.ok(perfumeBlock.includes('/osaka/#heading-pricing'));
assert.ok(perfumeBlock.includes('/osaka/#heading-areas'));
assert.equal(perfumeBlock.includes('写真'), false);

const perfumeArticle = fs.readFileSync(new URL('../src/content/blog/osaka/kousui-kobosi.md', import.meta.url), 'utf8');
assert.match(perfumeArticle, /^---[\s\S]*\ndraft: false\n/);
assert.equal(perfumeArticle.includes('*'), false);
assert.equal(perfumeArticle.includes('いかがでしたか'), false);
assert.equal(perfumeArticle.includes('ベタ'), false);
assert.equal(perfumeArticle.includes('E-E-A-T'), false);
const perfumeBody = perfumeArticle.replace(/^---[\s\S]*?---\r?\n/, '');
const perfumeChars = perfumeBody
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/^#+\s*/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[\s\u3000]+/g, '').length;
assert.equal(perfumeChars, 980);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/kousui-kobosi/'), '2026-12-17');

const wajimiFaqs = buildTopicFaqs({ slug: 'sheet-wajimi', regionFull: '大阪府' });
assert.equal(wajimiFaqs.length, 7);
assert.equal(wajimiFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS.wajimi);
for (const label of ['何を', 'なぜ', '誰が', 'いつ', 'どこで', 'どのように', 'いくら']) {
  assert.equal(wajimiFaqs.some((faq) => faq.q.includes(label)), true, label);
}
const wajimiPrice = wajimiFaqs.find((faq) => faq.q.includes('いくら'));
assert.ok(wajimiPrice);
assert.match(wajimiPrice.a, /24,000円/);
assert.match(wajimiPrice.a, /18,000円/);
assert.match(wajimiPrice.a, /嘔吐、うんち/);
assert.equal(wajimiPrice.a.includes('E-E-A-T'), false);
const wajimiWho = wajimiFaqs.find((faq) => faq.q.includes('誰が'));
assert.ok(wajimiWho);
assert.match(wajimiWho.a, /今井雄策/);
assert.match(wajimiWho.a, /070-8428-0866/);
assert.match(wajimiWho.a, /岡山県岡山市南区西市５９１/);

const wajimiBlock = buildAnswerFirstMarkdown({
  slug: 'sheet-wajimi',
  title: '大阪で車のシートに輪ジミが出たとき',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(wajimiBlock.includes('<!-- aio-answer-first -->'));
assert.ok(wajimiBlock.includes('## 結論（先に読む）'));
assert.ok(wajimiBlock.includes('/osaka/#heading-pricing'));
assert.ok(wajimiBlock.includes('/osaka/#heading-areas'));
assert.ok(wajimiBlock.includes('輪ジミ'));

const wajimiArticle = fs.readFileSync(new URL('../src/content/blog/osaka/sheet-wajimi.md', import.meta.url), 'utf8');
assert.match(wajimiArticle, /^---[\s\S]*\ndraft: true\n/);
assert.equal(wajimiArticle.includes('*'), false);
assert.equal(wajimiArticle.includes('いかがでしたか'), false);
assert.equal(wajimiArticle.includes('E-E-A-T'), false);
const wajimiBody = wajimiArticle.replace(/^---[\s\S]*?---\r?\n/, '');
const wajimiChars = wajimiBody
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/^#+\s*/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[\s\u3000]+/g, '').length;
assert.equal(wajimiChars >= 930 && wajimiChars <= 1030, true);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/sheet-wajimi/'), undefined);

function articleSentences(markdown: string): string[] {
  const body = markdown.replace(/^---[\s\S]*?---\r?\n/, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return body
    .split(/\n/)
    .map((line) => line.replace(/^#+\s*/, '').trim())
    .filter(Boolean)
    .flatMap((line) => line.split(/(?<=[。！？])/).map((part) => part.trim()).filter(Boolean));
}
const beerSentences = new Set(articleSentences(beerArticle));
const sharedSentences = articleSentences(perfumeArticle).filter((sentence) => beerSentences.has(sentence));
assert.deepEqual(sharedSentences, []);
const wajimiShared = articleSentences(wajimiArticle).filter(
  (sentence) => beerSentences.has(sentence) || articleSentences(perfumeArticle).includes(sentence)
);
assert.deepEqual(wajimiShared, []);

const inkFaqs = buildTopicFaqs({ slug: 'sheet-ink', regionFull: '大阪府' });
assert.equal(inkFaqs.length, 7);
assert.equal(inkFaqs[0].q, BLOG_TOPIC_FAQ_QUESTIONS.ink);
for (const label of ['何を', 'なぜ', '誰が', 'いつ', 'どこで', 'どのように', 'いくら']) {
  assert.equal(inkFaqs.some((faq) => faq.q.includes(label)), true, label);
}
const inkPrice = inkFaqs.find((faq) => faq.q.includes('いくら'));
assert.ok(inkPrice);
assert.match(inkPrice.a, /24,000円/);
assert.match(inkPrice.a, /18,000円/);
assert.match(inkPrice.a, /嘔吐、うんち/);
assert.equal(inkPrice.a.includes('E-E-A-T'), false);
const inkWho = inkFaqs.find((faq) => faq.q.includes('誰が'));
assert.ok(inkWho);
assert.match(inkWho.a, /今井雄策/);
assert.match(inkWho.a, /070-8428-0866/);
assert.match(inkWho.a, /岡山県岡山市南区西市５９１/);

const inkBlock = buildAnswerFirstMarkdown({
  slug: 'sheet-ink',
  title: '大阪で車のシートにボールペンのインクがついたとき',
  regionFull: '大阪府',
  regionSlug: 'osaka'
});
assert.ok(inkBlock.includes('<!-- aio-answer-first -->'));
assert.ok(inkBlock.includes('## 結論（先に読む）'));
assert.ok(inkBlock.includes('/osaka/#heading-pricing'));
assert.ok(inkBlock.includes('/osaka/#heading-areas'));
assert.ok(inkBlock.includes('インク'));

const inkArticle = fs.readFileSync(new URL('../src/content/blog/osaka/sheet-ink.md', import.meta.url), 'utf8');
assert.match(inkArticle, /^---[\s\S]*\ndraft: true\n/);
assert.equal(inkArticle.includes('*'), false);
assert.equal(inkArticle.includes('いかがでしたか'), false);
assert.equal(inkArticle.includes('E-E-A-T'), false);
const inkBody = inkArticle.replace(/^---[\s\S]*?---\r?\n/, '');
const inkChars = inkBody
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/^#+\s*/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[\s\u3000]+/g, '').length;
assert.equal(inkChars >= 930 && inkChars <= 1030, true);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/sheet-ink/'), undefined);
const inkShared = articleSentences(inkArticle).filter(
  (sentence) =>
    beerSentences.has(sentence) ||
    articleSentences(perfumeArticle).includes(sentence) ||
    articleSentences(wajimiArticle).includes(sentence) ||
    articleSentences(hairArticle).includes(sentence)
);
assert.deepEqual(inkShared, []);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/childseat-yogore/'), undefined);

for (const question of Object.values(BLOG_TOPIC_FAQ_QUESTIONS)) {
  assert.equal(question.includes('はどうすればいいですか'), false);
}

assert.equal(sameOriginPath('https://insbs.net/blog/fukuoka/outo2/'), '/blog/fukuoka/outo2/');
assert.equal(sameOriginPath('https://insbs.net/blog/fukuoka/outo2'), '/blog/fukuoka/outo2/');

assert.equal(includeInSitemap('https://insbs.net/blog/siga/outo2/'), false);
assert.equal(includeInSitemap('https://insbs.net/blog/fukuoka/outo2/'), true);
assert.equal(includeInSitemap('https://insbs.net/blog/osaka/outo1/'), true);
assert.equal(includeInSitemap('https://insbs.net/aio/'), true);
assert.equal(sitemapLastmod('https://insbs.net/aio/'), SITE_CONTENT_UPDATED);
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/amamori-mizunure/'), '2026-11-26');
assert.equal(sitemapLastmod('https://insbs.net/blog/osaka/outo3-2/'), '2026-11-24');

assert.match(aioConclusion(), /24,000円/);
assert.match(aioConclusion(), /29,000円/);
assert.match(aioConclusion(), /38,000円/);
assert.match(aioConclusion(), /18,000円/);
assert.match(aioConclusion(), /18000-38000/);
assert.match(aioConclusion(), /070-8428-0866/);
assert.equal(aioConclusion().includes('080-'), false);
assert.equal(SITE_PERSON_NAME, '今井雄策');
assert.match(aioHeadOfficeNote(), /岡山県岡山市南区西市５９１/);
const howMuch = aioFaqs().find((faq) => faq.question.includes('いくら'));
assert.ok(howMuch);
assert.match(howMuch.answer, /18000-38000/);
assert.match(howMuch.answer, /18,000円/);
const fullText = renderLlmsFullTxt();
assert.match(fullText, /24,000円/);
assert.match(fullText, /29,000円/);
assert.match(fullText, /38,000円/);
assert.match(fullText, /18,000円/);
assert.match(fullText, /18000-38000/);
assert.match(fullText, /\/aio\//);
assert.match(fullText, /070-8428-0866/);

const regions = [...regionLpsMain, ...regionLpsExtra] as Array<{
  slug: string;
  regionName: string;
  regionFull: string;
}>;
for (const region of regions) {
  const faqs = buildRegionFaqs(region.regionName, region.regionFull, region.slug);
  const questions = faqs.map((faq) => faq.q);
  assert.equal(new Set(questions).size, questions.length, `${region.slug} duplicate question text`);
  assert.equal(questions.filter((question) => question.includes('料金')).length, 1, region.slug);
  assert.equal(questions.filter((question) => question.includes('保険')).length, 1, region.slug);
}

const osakaFaqs = buildRegionFaqs('大阪', '大阪府', 'osaka');
assert.equal(
  osakaFaqs.filter((faq) => faq.q.includes('料金')).map((faq) => faq.q).join(' / '),
  '大阪府内の出張車内清掃の料金目安は？'
);
const osakaPrice = osakaFaqs.find((faq) => faq.q.includes('料金'));
assert.ok(osakaPrice);
assert.match(osakaPrice.a, /24,000円/);
assert.match(osakaPrice.a, /29,000円/);
assert.match(osakaPrice.a, /38,000円/);
assert.match(osakaPrice.a, /26,000円/);
assert.match(osakaPrice.a, /32,000円/);
assert.match(osakaPrice.a, /42,000円/);
const osakaInsurance = osakaFaqs.find((faq) => faq.q.includes('保険'));
assert.ok(osakaInsurance);
assert.equal(osakaInsurance.q, '車内に灯油をこぼした場合、保険は使えますか？申請の流れは？');
assert.match(osakaInsurance.a, /個人賠償/);
assert.match(osakaInsurance.a, /車内清掃費用特約/);
assert.match(osakaInsurance.a, /30,000円/);
assert.match(osakaInsurance.a, /領収書/);
assert.equal((osakaInsurance.a.match(/車両保険（一般型）/g) || []).length, 1);
assert.equal((osakaInsurance.a.match(/個人賠償/g) || []).length, 1);

console.log('blog aio unit checks passed');
