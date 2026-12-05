# austinmanaged-forms (Cloudflare Worker)

Form endpoint for austinmanaged.com. Replaces the n8n webhook: the static
site posts here (PUBLIC_FORM_WEBHOOK_URL=https://forms.austinmanaged.com/),
and the Worker sends a notification to nick@hayghe.io plus a confirmation
to the submitter through SMTP2GO, from forms@contact.austinmanaged.com.

## Contract
- JS submissions: JSON POST, 2xx = success, CORS allows the site origin.
- No-JS submissions: form POST, answered with a 303 to the thank-you page.
- Honeypot field `website`: non-empty means bot; fake success, no email.
- Forms: consult, checklist, partner, provider (hidden field form_type).

## Secret
SMTP2GO_API_KEY is a Worker secret, set in the Cloudflare dashboard
(Workers > austinmanaged-forms > Settings > Variables and Secrets).
It is never in this repo and never in wrangler.toml.

WARNING (learned on nicole-booking): uploading Worker code through the raw
API replaces the bindings set. After any redeploy, check the bindings list
still shows SMTP2GO_API_KEY and run a live test submission. Wrangler
deploys preserve secrets; dashboard/API deploys may not.

## Redeploy
With a Cloudflare API token available: `npx wrangler deploy` from this
folder. Otherwise deploy via the Cloudflare connector and re-verify the
secret binding right after, per the warning above.

## Test
curl -X POST https://forms.austinmanaged.com/ -H "Content-Type: application/json" -d "{\"form_type\":\"consult\",\"name\":\"Test\",\"email\":\"nick@hayghe.io\",\"city\":\"Leander\",\"page\":\"/book-a-consult/\",\"redirect\":\"https://austinmanaged.com/thank-you/consult/\",\"website\":\"\"}"
Expect {"ok":true} and two emails to nick@hayghe.io (notification + confirmation).
