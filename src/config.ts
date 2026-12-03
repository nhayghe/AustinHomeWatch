/**
 * Build-time configuration. Every value may be empty; UI that depends on a
 * value renders nothing when it is empty. Never read import.meta.env directly
 * in components: import from here.
 */

const env = import.meta.env as Record<string, string | boolean | undefined>;

function read(name: string): string {
  const fromVite = env[name];
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  const value = fromVite ?? fromProcess ?? '';
  return typeof value === 'string' ? value.trim() : String(value).trim();
}

function digits(value: string): string {
  return value.replace(/\D+/g, '');
}

const phoneRaw = read('BUSINESS_PHONE');
const phoneDigits = digits(phoneRaw);
/** Ten-digit US number, or empty. Anything else is treated as not set. */
const phone10 = phoneDigits.length === 11 && phoneDigits.startsWith('1') ? phoneDigits.slice(1) : phoneDigits;
const phoneValid = phone10.length === 10;

export const config = {
  /** Display form, e.g. "(512) 555-0100". Empty when not set. */
  phoneDisplay: phoneValid ? `(${phone10.slice(0, 3)}) ${phone10.slice(3, 6)}-${phone10.slice(6)}` : '',
  /** tel: href, e.g. "tel:+15125550100". Empty when not set. */
  phoneHref: phoneValid ? `tel:+1${phone10}` : '',
  /** E.164 for schema. Empty when not set. */
  phoneE164: phoneValid ? `+1${phone10}` : '',
  email: read('BUSINESS_EMAIL'),
  formWebhookUrl: read('PUBLIC_FORM_WEBHOOK_URL'),
  formTestMode: read('PUBLIC_FORM_TEST_MODE').toLowerCase() === 'true',
  turnstileSiteKey: read('PUBLIC_TURNSTILE_SITE_KEY'),
  ga4Id: read('PUBLIC_GA4_ID'),
  gscVerification: read('PUBLIC_GSC_VERIFICATION'),
  clarityId: read('PUBLIC_CLARITY_ID'),
  bookingEmbedUrl: read('PUBLIC_BOOKING_EMBED_URL'),
  responseCommitment: read('RESPONSE_COMMITMENT'),
  gbpReviewUrl: read('GBP_REVIEW_URL'),
  /**
   * Public profile URLs for schema `sameAs` (Google Business Profile, Facebook,
   * LinkedIn and so on). Comma or space separated; only https URLs are kept.
   */
  sameAs: read('BUSINESS_SAME_AS')
    .split(/[\s,]+/)
    .filter((u) => /^https:\/\/\S+$/.test(u)),
} as const;

export const hasPhone = config.phoneHref !== '';

/**
 * Where forms post.
 * 1. PUBLIC_FORM_TEST_MODE=true: the preview server's /__test-webhook.
 * 2. PUBLIC_FORM_WEBHOOK_URL: the n8n webhook (production).
 * 3. Neither, but BUSINESS_EMAIL set: a mailto: action with text/plain
 *    encoding. This is the documented no-webhook fallback: the visitor's mail
 *    app opens with the fields filled in. The enhancement script leaves
 *    mailto forms alone (no fetch).
 * 4. None of the above: empty string. Forms render with the submit button
 *    disabled and a plain "not connected" note, never a dead end that looks live.
 */
export const formEndpoint: { action: string; kind: 'test' | 'webhook' | 'mailto' | 'none' } = config.formTestMode
  ? { action: '/__test-webhook', kind: 'test' }
  : config.formWebhookUrl
    ? { action: config.formWebhookUrl, kind: 'webhook' }
    : config.email
      ? { action: `mailto:${config.email}`, kind: 'mailto' }
      : { action: '', kind: 'none' };
