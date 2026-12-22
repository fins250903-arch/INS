/** Phone-side label on the mobile sticky bar. */
export const FLOATING_CTA_VOMIT_LABEL = '嘔吐の緊急' as const;
export const FLOATING_CTA_KEROSENE_LABEL = '灯油の緊急' as const;
export const FLOATING_CTA_DEFAULT_LABEL = 'お急ぎの方はこちら' as const;

function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/**
 * Resolve the sticky-bar phone label from the request path.
 * Region hubs, blogs, contact, and non-vomit / non-kerosene keyword LPs
 * share the generic label so the bar stays usable for every problem.
 */
export function floatingCtaPhoneLabel(pathname: string): string {
  const path = normalizePath(pathname);
  if (path.includes('/shanai-outo/')) return FLOATING_CTA_VOMIT_LABEL;
  if (path.includes('/touyu-kobosi/') || path.includes('/touyu-hoken/')) {
    return FLOATING_CTA_KEROSENE_LABEL;
  }
  return FLOATING_CTA_DEFAULT_LABEL;
}
