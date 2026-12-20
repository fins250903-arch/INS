/**
 * Turn CMS meta descriptions into one or two natural sentences.
 * Bullet lists and hard line breaks must not appear in meta description or JSON-LD.
 */

const BULLET_PREFIX =
  /^(?:[-*+・●○▪︎]|[0-9０-９]+[.)、．]|[①-⑳]|[（(][0-9０-９]+[)）])\s*/;

function collapseWhitespace(value: string): string {
  return value.replace(/[\s\u3000]+/g, ' ').trim();
}

function stripBulletPrefix(line: string): string {
  return line.replace(BULLET_PREFIX, '').trim();
}

function stripTrailingPunctuation(value: string): string {
  return value.replace(/[。．.！!？?]+$/u, '').trim();
}

function looksLikeBulletBlock(lines: string[]): boolean {
  if (lines.length < 2) return false;
  const bulletLines = lines.filter((line) => BULLET_PREFIX.test(line)).length;
  if (bulletLines >= 2) return true;
  const shortLines = lines.filter((line) => line.length <= 42 && !/[。！？]/.test(line)).length;
  return shortLines === lines.length;
}

function joinAsSentences(items: string[]): string {
  const cleaned = items.map(stripTrailingPunctuation).filter(Boolean);
  if (cleaned.length === 0) return '';
  if (cleaned.length === 1) return `${cleaned[0]}。`;
  if (cleaned.length === 2) return `${cleaned[0]}。${cleaned[1]}。`;
  return `要点は、${cleaned.slice(0, -1).join('、')}、そして${cleaned[cleaned.length - 1]}です。`;
}

/** Normalize a blog description for HTML meta tags and JSON-LD. */
export function formatBlogMetaDescription(raw: string | null | undefined): string {
  const text = String(raw ?? '')
    .replace(/\r\n/g, '\n')
    .trim();
  if (!text) return '';

  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return collapseWhitespace(stripBulletPrefix(lines[0] ?? text));
  }

  if (looksLikeBulletBlock(lines) || lines.some((line) => BULLET_PREFIX.test(line))) {
    return joinAsSentences(lines.map(stripBulletPrefix));
  }

  return collapseWhitespace(lines.join(''));
}
