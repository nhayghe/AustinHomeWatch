/**
 * The one analytics helper. No-ops when GA4 is not loaded (PUBLIC_GA4_ID
 * empty), so calling it is always safe. Event names are fixed (PLAN 9.3):
 * consult_form_start, consult_form_submit, checklist_submit,
 * partner_form_submit, call_click, pricing_plan_click, report_sample_view.
 * (Provider applications fire `provider_form_submit`.)
 */
export type TrackEvent =
  | 'consult_form_start'
  | 'consult_form_submit'
  | 'checklist_submit'
  | 'partner_form_submit'
  | 'provider_form_submit'
  | 'call_click'
  | 'pricing_plan_click'
  | 'report_sample_view';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(name: TrackEvent, params: Record<string, string | number | undefined> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, { page_path: location.pathname, ...params });
}
