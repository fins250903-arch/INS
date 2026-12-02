/**
 * Every touyu-hoken meta description must end a sentence before the insurance line.
 * Run: npx tsx scripts/check-touyu-hoken-meta.ts
 */
import { TOUYU_HOKEN_REGIONS, metaDescription, metaHook, localParagraph } from '../src/data/touyu-hoken.ts';

let failed = 0;
for (const region of TOUYU_HOKEN_REGIONS) {
  const paragraph = localParagraph(region.slug);
  const hook = metaHook(paragraph);
  const description = metaDescription(region);
  const sentences = paragraph.match(/[^。]+。/g) ?? [];
  const complete = sentences[0] + (sentences[1] && sentences[0].length + sentences[1].length <= 100 ? sentences[1] : '');
  const ok =
    hook.endsWith('。') &&
    hook === complete &&
    paragraph.startsWith(hook) &&
    description.startsWith(hook) &&
    description.length > hook.length;
  if (!ok) {
    failed += 1;
    console.error(`CUT ${region.slug}\n  hook: ${hook}\n  meta: ${description}`);
  }
}
if (failed) {
  console.error(`${failed} meta descriptions are cut mid-sentence`);
  process.exit(1);
}
console.log(`ok ${TOUYU_HOKEN_REGIONS.length} meta descriptions end on a sentence`);
