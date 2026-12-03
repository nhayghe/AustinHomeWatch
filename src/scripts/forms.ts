/**
 * Progressive enhancement for lead forms (FormShell). Without JS the form
 * posts natively and the endpoint 303-redirects to the thank-you page.
 *
 * With JS:
 * - validates inline; each error names the problem and the fix; a summary
 *   at the top links to each field
 * - posts JSON with fetch (the webhook must allow CORS from the site origin)
 * - shows the designed success state in place, or a designed error state
 * - if fetch cannot reach the endpoint at all (network or CORS), falls back
 *   to a native submit so the lead is never lost
 * - fires GA4 events through track(); no-ops when GA4 is off
 *
 * mailto: forms (no webhook, BUSINESS_EMAIL set) and unconnected forms are
 * never enhanced (FormShell omits data-enhance).
 */
import { track, type TrackEvent } from './track';

const SUBMIT_EVENT: Record<string, TrackEvent> = {
  consult: 'consult_form_submit',
  checklist: 'checklist_submit',
  partner: 'partner_form_submit',
  provider: 'provider_form_submit',
};

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function phoneDigits(v: string): string {
  const d = v.replace(/\D+/g, '');
  return d.length === 11 && d.startsWith('1') ? d.slice(1) : d;
}

function validate(control: Control): string {
  const value = control.value.trim();
  const missing = control.dataset.errorMissing || 'Fill in this field.';
  const invalid = control.dataset.errorInvalid || missing;
  if (control instanceof HTMLInputElement && control.type === 'radio') {
    const form = control.form;
    if (!form) return '';
    const group = form.querySelectorAll<HTMLInputElement>(`input[type=radio][name="${control.name}"]`);
    const required = [...group].some((r) => r.required);
    return required && ![...group].some((r) => r.checked) ? missing : '';
  }
  if (control instanceof HTMLInputElement && control.type === 'checkbox') {
    return control.required && !control.checked ? missing : '';
  }
  if (control.required && value === '') return missing;
  if (value === '') return '';
  if (control instanceof HTMLInputElement && control.type === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? '' : invalid;
  }
  if (control instanceof HTMLInputElement && control.type === 'tel') {
    return phoneDigits(value).length === 10 ? '' : invalid;
  }
  return '';
}

function fieldOf(control: Control): HTMLElement | null {
  return control.closest('.field');
}

function setError(control: Control, message: string): void {
  const field = fieldOf(control);
  const error = field?.querySelector<HTMLElement>('.field__error');
  const targets =
    control instanceof HTMLInputElement && control.type === 'radio'
      ? [...(field?.querySelectorAll<HTMLInputElement>('input[type=radio]') ?? [])]
      : [control];
  targets.forEach((t) => (message ? t.setAttribute('aria-invalid', 'true') : t.removeAttribute('aria-invalid')));
  field?.classList.toggle('has-error', Boolean(message));
  if (error) {
    error.textContent = message;
    error.hidden = !message;
  }
}

function labelText(control: Control): string {
  const field = fieldOf(control);
  const label = field?.querySelector('.field__label, .choice--check span');
  return (label?.childNodes[0]?.textContent ?? control.name).trim();
}

function enhance(form: HTMLFormElement): void {
  if (form.dataset.enhanced) return;
  form.dataset.enhanced = 'true';
  form.noValidate = true;

  const type = form.dataset.formType ?? '';
  const wrapper = form.closest<HTMLElement>('.lead-form');
  const success = wrapper?.querySelector<HTMLElement>('.form__success');
  const summary = form.querySelector<HTMLElement>('.form__summary');
  const errorBox = form.querySelector<HTMLElement>('.form__error');
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]');
  const controls = () =>
    [...form.querySelectorAll<Control>('input:not([type=hidden]), select, textarea')].filter(
      (c) => !c.closest('.form__trap') && c.name !== 'cf-turnstile-response',
    );

  // ?plan=weekly on the consult page fills the hidden plan field.
  const planField = form.querySelector<HTMLInputElement>('[data-plan-field]');
  const plan = new URLSearchParams(location.search).get('plan');
  if (planField && plan && /^[a-z-]{2,30}$/.test(plan)) planField.value = plan;

  let started = false;
  form.addEventListener('input', () => {
    if (!started && type === 'consult') {
      started = true;
      track('consult_form_start');
    }
  });

  // Re-validate a field once it has shown an error, as the user fixes it.
  form.addEventListener('change', (e) => {
    const c = e.target as Control;
    if (fieldOf(c)?.classList.contains('has-error')) setError(c, validate(c));
  });
  form.addEventListener('focusout', (e) => {
    const c = e.target as Control;
    if (fieldOf(c)?.classList.contains('has-error')) setError(c, validate(c));
  });

  const setBusy = (busy: boolean) => {
    if (!button) return;
    button.disabled = busy;
    button.querySelector<HTMLElement>('.form__submit-label')!.hidden = busy;
    button.querySelector<HTMLElement>('.form__submit-busy')!.hidden = !busy;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (errorBox) errorBox.hidden = true;

    const seen = new Set<string>();
    const problems: { control: Control; message: string }[] = [];
    for (const c of controls()) {
      if (seen.has(c.name)) continue;
      seen.add(c.name);
      const message = validate(c);
      setError(c, message);
      if (message) problems.push({ control: c, message });
    }

    if (summary) {
      const list = summary.querySelector('ul')!;
      list.innerHTML = '';
      for (const p of problems) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${p.control.id || fieldOf(p.control)?.querySelector('input')?.id || ''}`;
        a.textContent = `${labelText(p.control)}: ${p.message}`;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          p.control.focus();
        });
        li.append(a);
        list.append(li);
      }
      summary.hidden = problems.length === 0;
    }
    if (problems.length) {
      summary?.focus();
      return;
    }

    const data = new FormData(form);
    // Honeypot filled: act as if it worked, send nothing.
    if (String(data.get('website') ?? '') !== '') {
      form.hidden = true;
      if (success) success.hidden = false;
      return;
    }

    const payload: Record<string, string> = {};
    data.forEach((value, key) => {
      if (typeof value === 'string') payload[key] = value.trim();
    });
    payload.submitted_at = new Date().toISOString();
    payload.page_url = location.href;

    setBusy(true);
    const eventName = SUBMIT_EVENT[type];
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { http: true });
      if (eventName) track(eventName, { form_type: type, plan: payload.plan || undefined });
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    } catch (err) {
      setBusy(false);
      if ((err as { http?: boolean }).http) {
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.focus();
        }
        return;
      }
      // Could not reach the endpoint from JS (offline check aside, usually
      // CORS): post natively so the endpoint can redirect to the thank-you page.
      if (eventName) track(eventName, { form_type: type, transport: 'native' });
      HTMLFormElement.prototype.submit.call(form);
    }
  });
}

export function enhanceForms(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-enhance]').forEach(enhance);
}
