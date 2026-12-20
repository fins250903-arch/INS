/** Display names for WordPress-era blog category slugs. URL slugs stay unchanged. */
export const BLOG_CATEGORY_LABELS: Record<string, string> = {
  aiti: '愛知',
  blog: 'ブログ',
  fukuokasagyou: '福岡の作業',
  gunnma: '群馬',
  hirosima: '広島',
  hyougo: '兵庫',
  ibaraki: '茨城',
  kumamoto: '熊本',
  kyouto: '京都',
  miyagi: '宮城',
  okinawa: '沖縄',
  oosaka: '大阪',
  outo1: '嘔吐',
  saitama: '埼玉の作業',
  seisou: '清掃',
  siga: '滋賀',
  sizuoka: '静岡',
  souji: '掃除',
  tiba: '千葉',
  tokio: '東京',
  埼玉: '埼玉'
};

export function blogCategoryLabel(category: string): string {
  const trimmed = category.trim();
  return BLOG_CATEGORY_LABELS[trimmed] || trimmed;
}
