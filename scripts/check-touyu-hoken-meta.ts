/**
 * Every touyu-hoken meta description is complete sentences about custody.
 * Run: npx tsx scripts/check-touyu-hoken-meta.ts
 */
import {
  OSAKA_META_DESCRIPTION,
  REMOTE_ISLAND_SLUGS,
  TOUYU_HOKEN_REGIONS,
  metaDescription
} from '../src/data/touyu-hoken.ts';

let failed = 0;
const seen = new Set<string>();
for (const region of TOUYU_HOKEN_REGIONS) {
  const description = metaDescription(region);
  const ok =
    description.endsWith('。') &&
    !description.includes('承認は保証しません') &&
    description.includes('灯油') &&
    description.includes('車内') &&
    description.includes('荷室') &&
    description.includes('お預かり') &&
    description.includes('車両保険') &&
    !description.includes('使える場合') &&
    !description.includes('自社工場') &&
    (region.slug !== 'osaka' || description === OSAKA_META_DESCRIPTION) &&
    (!REMOTE_ISLAND_SLUGS.has(region.slug) || description.includes('離島は対応エリア外です。')) &&
    !seen.has(description);
  seen.add(description);
  if (!ok) {
    failed += 1;
    console.error(`META ${region.slug}\n  ${description}`);
  }
}
if (failed) {
  console.error(`${failed} meta descriptions failed`);
  process.exit(1);
}
console.log(`ok ${TOUYU_HOKEN_REGIONS.length} meta descriptions`);
