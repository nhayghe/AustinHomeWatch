/**
 * austinmanaged-forms: form endpoint for austinmanaged.com.
 *
 * Receives the four lead forms (consult, checklist, partner, provider) from
 * the static site and sends two emails per submission through SMTP2GO:
 * a notification to the owner and a confirmation to the submitter.
 *
 * Contract with the site (src/scripts/forms.ts and FormShell.astro):
 * - JS path: fetch POST with a JSON body; any 2xx shows the success state.
 *   CORS must allow the site origin.
 * - No-JS path: native POST (form-urlencoded); respond 303 to the
 *   submission `redirect` field (the thank-you page URL).
 * - Honeypot: any submission with a non-empty `website` field is a bot.
 *   Pretend success, send nothing.
 *
 * Secret: SMTP2GO_API_KEY (set in the Cloudflare dashboard, never in code).
 */

const FROM = { email: "forms@contact.austinmanaged.com", name: "Austin Managed Home Watch" };
const NOTIFY_TO = ["nick@hayghe.io"];
const OWNER_REPLY = "nick@austinmanaged.com";
const ALLOWED_ORIGINS = ["https://austinmanaged.com", "https://www.austinmanaged.com"];
const CHECKLIST_PDF_URL = "https://austinmanaged.com/downloads/empty-house-checklist.pdf";

const SUBJECTS = {
  consult: (d) => `New consult request: ${d.name || "unknown"} (${d.city || "city not given"})`,
  checklist: (d) => `New checklist request: ${d.email || "unknown"}`,
  partner: (d) => `New partner inquiry: ${d.company || d.name || "unknown"}`,
  provider: (d) => `New provider application: ${d.name || "unknown"}`,
};

const CONFIRMATIONS = {
  consult: {
    subject: "We got your consult request",
    body: (d) => [
      `Hi ${firstName(d.name)},`,
      "",
      "Thanks for asking for a free home watch consult. We got your request and will reach out the way you asked to find a time.",
      "At the consult we confirm a vetted local partner can reach your address, go over the house and how long it will sit empty, and put the terms in writing before anything is charged.",
      "",
      "If you need us sooner, just reply to this email.",
      "",
      "Austin Managed Home Watch",
    ].join("\n"),
  },
  checklist: {
    subject: "Your empty-house checklist",
    body: () => [
      "Hi,",
      "",
      "Here is the checklist you asked for, the same one our partners work through before a house sits empty. Your checklist is attached to this email as a PDF, so you can print it and tick items off by hand.",
      "You can also download it here:",
      CHECKLIST_PDF_URL,
      "",
      "If you would rather have someone local run through it in person on a schedule, a free consult is the first step and there is no charge for it.",
      "",
      "Austin Managed Home Watch",
    ].join("\n"),
  },
  partner: {
    subject: "We got your partner inquiry",
    body: (d) => [
      `Hi ${firstName(d.name)},`,
      "",
      "Thanks for reaching out about working together. We got your inquiry and will be in touch about the areas you cover and next steps.",
      "",
      "Austin Managed Home Watch",
    ].join("\n"),
  },
  provider: {
    subject: "We got your application",
    body: (d) => [
      `Hi ${firstName(d.name)},`,
      "",
      "Thanks for applying to do home watch visits with us. We got your application and will be in touch about coverage areas, background checks and next steps.",
      "",
      "Austin Managed Home Watch",
    ].join("\n"),
  },
};

function firstName(name) {
  return (name || "").trim().split(/\s+/)[0] || "there";
}

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

async function sendEmail(env, { to, subject, text, replyTo, attachments }) {
  const res = await fetch("https://api.smtp2go.com/v3/email/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Smtp2go-Api-Key": env.SMTP2GO_API_KEY,
    },
    body: JSON.stringify({
      sender: `${FROM.name} <${FROM.email}>`,
      to: Array.isArray(to) ? to : [to],
      subject,
      text_body: text,
      ...(replyTo ? { custom_headers: [{ header: "Reply-To", value: replyTo }] } : {}),
      ...(attachments && attachments.length ? { attachments } : {}),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || (data.data && data.data.failures && data.data.failures.length)) {
    throw new Error(`SMTP2GO send failed: ${res.status} ${JSON.stringify(data).slice(0, 300)}`);
  }
  return data;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function fetchChecklistPdfAttachment() {
  try {
    const res = await fetch(CHECKLIST_PDF_URL);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    if (!buf || buf.byteLength === 0) return null;
    return [{ filename: "empty-house-checklist.pdf", fileblob: arrayBufferToBase64(buf), mimetype: "application/pdf" }];
  } catch {
    return null;
  }
}

function notificationBody(type, d) {
  const skip = new Set(["redirect", "website", "cf-turnstile-response"]);
  const lines = [`Form: ${type}`, `Page: ${d.page || "(unknown)"}`, ""];
  for (const [k, v] of Object.entries(d)) {
    if (skip.has(k) || k === "form_type" || k === "page") continue;
    if (v === "" || v == null) continue;
    lines.push(`${k}: ${v}`);
  }
  return lines.join("\n");
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }
    if (request.method === "GET") {
      return new Response("austinmanaged-forms is running. POST a form submission.", { status: 200 });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const cors = corsHeaders(request);
    const contentType = request.headers.get("Content-Type") || "";
    let data = {};
    let isJson = false;
    try {
      if (contentType.includes("application/json")) {
        data = await request.json();
        isJson = true;
      } else {
        const form = await request.formData();
        for (const [k, v] of form.entries()) data[k] = typeof v === "string" ? v : "";
      }
    } catch {
      return Response.json({ ok: false, error: "Could not read the submission." }, { status: 400, headers: cors });
    }

    const succeed = () => {
      if (isJson) return Response.json({ ok: true }, { status: 200, headers: cors });
      const target = /^https:\/\/austinmanaged\.com\//.test(data.redirect || "") ? data.redirect : "https://austinmanaged.com/";
      return new Response(null, { status: 303, headers: { Location: target, ...cors } });
    };

    // Honeypot: bots fill `website`; humans never see it. Fake success.
    if ((data.website || "").trim() !== "") return succeed();

    const type = SUBJECTS[data.form_type] ? data.form_type : null;
    if (!type) {
      return Response.json({ ok: false, error: "Unknown form." }, { status: 400, headers: cors });
    }
    const email = (data.email || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
      return Response.json({ ok: false, error: "A valid email is needed." }, { status: 400, headers: cors });
    }
    if (type !== "checklist" && !(data.name || "").trim()) {
      return Response.json({ ok: false, error: "A name is needed." }, { status: 400, headers: cors });
    }
    if (!env.SMTP2GO_API_KEY) {
      return Response.json({ ok: false, error: "Form endpoint is not configured yet." }, { status: 500, headers: cors });
    }

    try {
      await sendEmail(env, {
        to: NOTIFY_TO,
        subject: SUBJECTS[type](data),
        text: notificationBody(type, data),
        replyTo: email,
      });
      const conf = CONFIRMATIONS[type];
      const attachments = type === "checklist" ? await fetchChecklistPdfAttachment() : null;
      await sendEmail(env, {
        to: [email],
        subject: conf.subject,
        text: conf.body(data),
        replyTo: OWNER_REPLY,
        ...(attachments ? { attachments } : {}),
      });
    } catch (err) {
      console.error(String(err));
      return Response.json({ ok: false, error: "Sending failed. Please try again." }, { status: 502, headers: cors });
    }
    return succeed();
  },
};
