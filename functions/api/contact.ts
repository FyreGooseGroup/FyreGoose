/**
 * Cloudflare Pages Function: /api/contact
 * Handles direct project inquiry submissions via Cloudflare Workers Edge Runtime.
 * Securely communicates with Resend API using server-side environment variables.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_EMAIL?: string;
  FROM_EMAIL?: string;
}

const DEFAULT_FROM = "FyreGoose <inquiries@send.fyregoose.com>";
const DEFAULT_TO = "contact@fyregoose.com";

const DOMAIN_LABELS: Record<string, string> = {
  mobile: "01 // Mobile Application Engineering",
  web: "02 // Modern Web Application Engineering",
  backend: "03 // Backend & Cloud Systems",
  ai: "04 // Applied AI & Intelligent Systems",
  innovation: "05 // Software Engineering & Innovation",
  ecosystem: "Multi-Domain Ecosystem (Full-Stack)",
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// In-memory rate limiting per Cloudflare Worker edge isolate
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): { limited: boolean; resetSeconds: number } {
  const now = Date.now();
  const threshold = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => t > threshold);

  if (timestamps.length >= MAX_REQUESTS) {
    const oldest = timestamps[0];
    const resetSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    return { limited: true, resetSeconds };
  }

  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return { limited: false, resetSeconds: 0 };
}

function sanitize(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function cleanSecret(val: string): string {
  let cleaned = val.trim();
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

function resolveSecret(env: unknown, key: string): string | undefined {
  if (!key) return undefined;
  const upperKey = key.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toUpperCase();
  const lowerKey = upperKey.toLowerCase();

  // 1. Check direct env object passed by Cloudflare Pages context.env
  if (env && typeof env === "object") {
    const envRecord = env as Record<string, unknown>;
    if (typeof envRecord[key] === "string" && (envRecord[key] as string).trim()) {
      return cleanSecret(envRecord[key] as string);
    }
    for (const [k, v] of Object.entries(envRecord)) {
      const normalized = k.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toUpperCase();
      if ((normalized === upperKey || normalized === lowerKey) && typeof v === "string" && v.trim()) {
        return cleanSecret(v);
      }
    }
  }

  // 2. Check process.env (Node.js compatibility mode / edge polyfill in Cloudflare Workers)
  if (typeof process !== "undefined" && process?.env && typeof process.env === "object") {
    if (typeof process.env[key] === "string" && process.env[key]?.trim()) {
      return cleanSecret(process.env[key] as string);
    }
    for (const [k, v] of Object.entries(process.env)) {
      const normalized = k.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toUpperCase();
      if ((normalized === upperKey || normalized === lowerKey) && typeof v === "string" && v.trim()) {
        return cleanSecret(v);
      }
    }
  }

  // 3. Check globalThis scope
  if (typeof globalThis !== "undefined" && typeof globalThis === "object") {
    const globalRecord = globalThis as Record<string, unknown>;
    if (typeof globalRecord[key] === "string" && (globalRecord[key] as string)?.trim()) {
      return cleanSecret(globalRecord[key] as string);
    }
  }

  return undefined;
}

function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      ...headers,
    },
  });
}

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};

export const onRequestPost = async (context: {
  request: Request;
  env?: Env;
  [key: string]: unknown;
}): Promise<Response> => {
  const { request, env } = context || {};
  if (!request) {
    return jsonResponse({ success: false, error: "Invalid request context." }, 400);
  }

  try {
    // 1. IP extraction & Rate limiting
    const ip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      "127.0.0.1";

    const { limited, resetSeconds } = isRateLimited(ip);
    if (limited) {
      return jsonResponse(
        {
          success: false,
          error: `Rate limit exceeded. Please wait ${resetSeconds} seconds before transmitting another inquiry, or reach out directly to contact@fyregoose.com.`,
          rateLimited: true,
          retryAfter: resetSeconds,
        },
        429,
        { "Retry-After": resetSeconds.toString() }
      );
    }

    // 2. Body Parsing
    let body: Record<string, unknown> | null = null;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse(
        { success: false, error: "Invalid JSON transmission." },
        400
      );
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const organization = typeof body?.organization === "string" ? body.organization.trim() : "";
    const domainKey = typeof body?.domain === "string" ? body.domain.trim() : "mobile";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const honeypot = typeof body?.honeypot === "string" ? body.honeypot.trim() : "";
    const formLoadTime = typeof body?.form_load_time === "number" ? body.form_load_time : 0;

    // 3. Anti-Spam (Honeypot + Bot speed check)
    if (honeypot.length > 0) {
      return jsonResponse(
        { success: false, error: "Automated submission detected." },
        400
      );
    }

    if (formLoadTime > 0 && Date.now() - formLoadTime < 1200) {
      return jsonResponse(
        { success: false, error: "Automated submission detected (submission speed threshold)." },
        400
      );
    }

    // 4. Field Validation
    const errors: Record<string, string> = {};

    if (!name || name.length < 2) {
      errors.name = "Please provide your full name (minimum 2 characters).";
    } else if (name.length > 100) {
      errors.name = "Name must be under 100 characters.";
    }

    if (!email) {
      errors.email = "Please provide your work email address.";
    } else if (!EMAIL_REGEX.test(email) || email.length > 150) {
      errors.email = "Please provide a valid, deliverable email address.";
    }

    if (organization.length > 120) {
      errors.organization = "Organization name must be under 120 characters.";
    }

    if (!message || message.length < 10) {
      errors.message = "Please provide details regarding your project scope (minimum 10 characters).";
    } else if (message.length > 4000) {
      errors.message = "Project scope must be under 4,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return jsonResponse(
        {
          success: false,
          error: "Please complete all required fields correctly.",
          errors,
        },
        400
      );
    }

    // 5. Secure Server-Side Environment Variables & Safe Diagnostics
    const contextRecord = context as Record<string, unknown> | undefined;
    const envObj = (env || contextRecord?.env) as Record<string, unknown> | undefined;

    const rawApiKey =
      resolveSecret(env, "RESEND_API_KEY") ||
      (contextRecord ? resolveSecret(contextRecord.env, "RESEND_API_KEY") : undefined) ||
      (contextRecord?.cloudflare ? resolveSecret((contextRecord.cloudflare as Record<string, unknown>).env, "RESEND_API_KEY") : undefined) ||
      (contextRecord?.platform ? resolveSecret((contextRecord.platform as Record<string, unknown>).env, "RESEND_API_KEY") : undefined);

    const recipient = resolveSecret(env, "CONTACT_EMAIL") || DEFAULT_TO;
    const fromEmail = resolveSecret(env, "FROM_EMAIL") || DEFAULT_FROM;

    // Safe Diagnostic Snapshot (Boolean / count indicators only - NEVER secret values)
    const envKeys = envObj && typeof envObj === "object" ? Object.keys(envObj) : [];
    const normalizedEnvKeys = envKeys.map((k) =>
      k.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toUpperCase()
    );
    const hasResendApiKey =
      normalizedEnvKeys.includes("RESEND_API_KEY") ||
      normalizedEnvKeys.some((k) => k.includes("RESEND"));
    const isResolved = Boolean(rawApiKey);

    console.log(
      "[FyreGoose /api/contact] Environment Diagnostics:",
      JSON.stringify({
        hasContext: Boolean(context),
        hasEnvObject: Boolean(envObj),
        envKeyCount: envKeys.length,
        hasResendApiKey,
        isResolved,
      })
    );

    if (!rawApiKey) {
      console.warn(
        "[FyreGoose /api/contact] RESEND_API_KEY not resolved in runtime environment. Returning 503."
      );
      return jsonResponse(
        {
          success: false,
          error:
            "The direct transmission service is currently awaiting email provider configuration (RESEND_API_KEY). Please send your inquiry directly to contact@fyregoose.com or via WhatsApp.",
          unconfigured: true,
        },
        503
      );
    }

    console.log(
      "[FyreGoose /api/contact] RESEND_API_KEY verified. Proceeding with transmission."
    );

    // Clean authorization token in case user prepended 'Bearer '
    const apiKey = rawApiKey.startsWith("Bearer ")
      ? rawApiKey.slice(7).trim()
      : rawApiKey;

    const domainLabel = DOMAIN_LABELS[domainKey] || domainKey || "General Inquiry";
    const timestamp = new Date().toUTCString();

    const safeName = sanitize(name);
    const safeEmail = sanitize(email);
    const safeOrg = sanitize(organization || "Not specified");
    const safeDomain = sanitize(domainLabel);
    const safeMessage = sanitize(message).replace(/\n/g, "<br/>");
    const safeTime = sanitize(timestamp);

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Project Inquiry — FyreGoose</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#0b0d10;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f1f2ef;">
  <div style="max-width:620px;margin:0 auto;background-color:#12161a;border:1px solid rgba(255,255,255,0.1);border-radius:16px;overflow:hidden;box-shadow:0 12px 48px rgba(0,0,0,0.6);">
    <div style="padding:28px 32px;background-color:#07090c;border-bottom:1px solid rgba(255,255,255,0.08);">
      <p style="margin:0 0 6px 0;font-size:11px;font-family:monospace;letter-spacing:0.2em;color:#3aafa9;text-transform:uppercase;">
        FYREGOOSE &bull; TRANSMISSION DISPATCH
      </p>
      <h1 style="margin:0;font-size:22px;font-weight:400;color:#f1f2ef;letter-spacing:-0.02em;">
        New Project Inquiry
      </h1>
      <p style="margin:6px 0 0 0;font-size:13px;color:#9da2a8;font-weight:300;">
        Received via the FyreGoose Contact Portal
      </p>
    </div>

    <div style="padding:32px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        <tr>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#858b91;width:150px;text-transform:uppercase;vertical-align:top;">Visitor Name</td>
          <td style="padding:10px 0;font-size:15px;color:#f1f2ef;font-weight:500;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;vertical-align:top;">Work Email</td>
          <td style="padding:10px 0;font-size:15px;color:#3aafa9;">
            <a href="mailto:${safeEmail}" style="color:#3aafa9;text-decoration:none;border-bottom:1px solid rgba(58,175,169,0.4);">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;vertical-align:top;">Organization</td>
          <td style="padding:10px 0;font-size:14px;color:#f1f2ef;">${safeOrg}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;vertical-align:top;">Technology Domain</td>
          <td style="padding:10px 0;font-size:13px;font-family:monospace;color:#f59e0b;">${safeDomain}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;vertical-align:top;">Date &amp; Time (UTC)</td>
          <td style="padding:10px 0;font-size:12px;font-family:monospace;color:#9da2a8;">${safeTime}</td>
        </tr>
      </table>

      <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:24px;">
        <p style="margin:0 0 12px 0;font-size:11px;font-family:monospace;letter-spacing:0.18em;color:#858b91;text-transform:uppercase;">
          PROJECT SCOPE &amp; INQUIRY DETAILS
        </p>
        <div style="background-color:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:22px;font-size:14px;line-height:1.65;color:#e2e8f0;font-weight:300;">
          ${safeMessage}
        </div>
      </div>

      <div style="margin-top:32px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#858b91;text-align:center;">
        <p style="margin:0 0 8px 0;color:#cbd5e1;">Reply directly to this email to contact <strong>${safeName}</strong> at <strong>${safeEmail}</strong>.</p>
        <p style="margin:0;font-family:monospace;font-size:11px;color:#60666d;letter-spacing:0.05em;">FYREGOOSE &bull; SOFTWARE CRAFT &bull; CONFIDENTIAL TRANSMISSION</p>
      </div>
    </div>
  </div>
</body>
</html>
    `.trim();

    const textContent = `
NEW PROJECT INQUIRY — FyreGoose
======================================================

Visitor Name:             ${name}
Work Email:               ${email}
Organization / Venture:   ${organization || "Not specified"}
Primary Technology Domain: ${domainLabel}
Submission Date & Time:   ${timestamp} (UTC)

--- PROJECT SCOPE & INQUIRY DETAILS ---

${message}

======================================================
Reply directly to this email to respond to ${name} (${email}).
Delivered via FyreGoose Contact Portal to contact@fyregoose.com.
    `.trim();

    const domainCategory = domainLabel.includes("//")
      ? domainLabel.split("//")[1].trim()
      : domainLabel;
    const emailSubject = `New Project Inquiry: ${name} [${domainCategory}] — FyreGoose`;

    // 6. Transmit via Official Resend REST API
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email,
        subject: emailSubject,
        html: htmlContent,
        text: textContent,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      let errorMessage = "Email delivery provider was unable to dispatch the inquiry.";
      try {
        const errorJson = JSON.parse(errText);
        if (errorJson?.message) {
          errorMessage = errorJson.message;
        }
      } catch {
        // Fall back to plain text
      }

      return jsonResponse(
        {
          success: false,
          error: `Transmission failed: ${errorMessage}. Please reach out directly to contact@fyregoose.com or via WhatsApp.`,
          providerStatus: resendRes.status,
        },
        502
      );
    }

    const data = (await resendRes.json()) as { id?: string };

    return jsonResponse({
      success: true,
      message:
        "Your inquiry has been successfully transmitted. Thank you for contacting FyreGoose.",
      id: data?.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return jsonResponse(
      {
        success: false,
        error: "An unexpected server error occurred during transmission.",
        detail: message,
      },
      500
    );
  }
};
