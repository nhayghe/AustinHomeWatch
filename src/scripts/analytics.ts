/**
 * Site-wide analytics listeners, loaded once by BaseLayout. Everything here
 * is delegated and passive; with GA4 off, track() no-ops.
 *
 * - call_click:          any tel: link. Params: page, city (body[data-city]
 *                        or the link's data-city), placement (data-placement).
 * - pricing_plan_click:  any element with data-plan. Params: plan.
 * - report_sample_view:  first time a [data-report-sample] element is 20% visible.
 */
import { track } from './track';

document.addEventListener('click', (event) => {
  const el = (event.target as Element | null)?.closest<HTMLElement>('a, button');
  if (!el) return;
  const hrefAttr = el.getAttribute('href') ?? '';
  if (hrefAttr.startsWith('tel:')) {
    track('call_click', {
      city: el.dataset.city ?? document.body.dataset.city ?? '',
      placement: el.dataset.placement ?? '',
    });
  }
  const plan = el.dataset.plan;
  if (plan) track('pricing_plan_click', { plan });
});

const samples = document.querySelectorAll<HTMLElement>('[data-report-sample]');
if (samples.length && 'IntersectionObserver' in window) {
  let sent = false;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !sent) {
          sent = true;
          track('report_sample_view', { variant: (entry.target as HTMLElement).dataset.reportSample ?? '' });
          io.disconnect();
        }
      }
    },
    { threshold: 0.2 },
  );
  samples.forEach((s) => io.observe(s));
}
