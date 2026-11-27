/**
 * Cloudflare Pages Function: /api/contact
 * Handles direct project inquiry submissions via Cloudflare Workers Edge Runtime.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_EMAIL?: string;
  FROM_EMAIL?: string;
}

const DOMAIN_LABELS: Record<string, string> = {
  mobile: "01 // Mobile Application Engineering",
  web: "02 // Modern Web Application Engineering",
  backend: "03 // Backend & Cloud Systems",
  ai: "04 // Applied AI & Intelligent Systems",
  innovation: "05 // Software Engineering & Innovation",
  ecosystem: "Multi-Domain Ecosystem (Full-Stack)",
};

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function sanitize(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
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
  env: Env;
}): Promise<Response> => {
  const { request, env } = context;

  try {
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

    // Honeypot anti-spam
    if (honeypot.length > 0) {
      return jsonResponse(
        { success: false, error: "Automated submission detected." },
        400
      );
    }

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

    const apiKey = env.RESEND_API_KEY;
    const recipient = env.CONTACT_EMAIL || "contact.secondraven@gmail.com";
    const fromEmail = env.FROM_EMAIL || "Second Raven <onboarding@resend.dev>";

    if (!apiKey) {
      return jsonResponse(
        {
          success: false,
          error:
            "The direct transmission service is currently awaiting email provider configuration (RESEND_API_KEY). Please send your inquiry directly to contact.secondraven@gmail.com or via WhatsApp.",
          unconfigured: true,
        },
        503
      );
    }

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
  <title>New Project Inquiry — SECOND RAVEN</title>
</head>
<body style="margin:0;padding:24px;background-color:#0b0d10;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f1f2ef;">
  <div style="max-width:600px;margin:0 auto;background-color:#12161a;border:1px solid rgba(255,255,255,0.1);border-radius:16px;overflow:hidden;">
    <div style="padding:28px 32px;background-color:#07090c;border-bottom:1px solid rgba(255,255,255,0.08);">
      <p style="margin:0 0 6px 0;font-size:11px;font-family:monospace;letter-spacing:0.18em;color:#3aafa9;text-transform:uppercase;">
        SECOND RAVEN &bull; TRANSMISSION DISPATCH
      </p>
      <h1 style="margin:0;font-size:22px;font-weight:400;color:#f1f2ef;letter-spacing:-0.02em;">
        New Project Inquiry — SECOND RAVEN
      </h1>
    </div>

    <div style="padding:32px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        <tr>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#858b91;width:140px;text-transform:uppercase;">Visitor Name</td>
          <td style="padding:8px 0;font-size:14px;color:#f1f2ef;font-weight:500;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;">Work Email</td>
          <td style="padding:8px 0;font-size:14px;color:#3aafa9;">
            <a href="mailto:${safeEmail}" style="color:#3aafa9;text-decoration:none;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;">Organization / Venture</td>
          <td style="padding:8px 0;font-size:14px;color:#f1f2ef;">${safeOrg}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;">Technology Domain</td>
          <td style="padding:8px 0;font-size:13px;font-family:monospace;color:#f59e0b;">${safeDomain}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#858b91;text-transform:uppercase;">Date &amp; Time (UTC)</td>
          <td style="padding:8px 0;font-size:12px;font-family:monospace;color:#9da2a8;">${safeTime}</td>
        </tr>
      </table>

      <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:20px;">
        <p style="margin:0 0 12px 0;font-size:11px;font-family:monospace;letter-spacing:0.18em;color:#858b91;text-transform:uppercase;">
          COMPLETE INQUIRY DETAILS &amp; TECHNICAL SCOPE
        </p>
        <div style="background-color:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:20px;font-size:14px;line-height:1.6;color:#d1d5db;">
          ${safeMessage}
        </div>
      </div>

      <div style="margin-top:28px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#858b91;text-align:center;">
        <p style="margin:0 0 6px 0;">Reply directly to this email to contact <strong>${safeName}</strong> at <strong>${safeEmail}</strong>.</p>
        <p style="margin:0;font-family:monospace;font-size:11px;color:#60666d;">SECOND RAVEN &bull; SOFTWARE CRAFT &bull; CONFIDENTIAL TRANSMISSION</p>
      </div>
    </div>
  </div>
</body>
</html>
    `.trim();

    const textContent = `
NEW PROJECT INQUIRY — SECOND RAVEN

Visitor Name: ${name}
Work Email: ${email}
Organization / Venture: ${organization || "Not specified"}
Primary Technology Domain: ${domainLabel}
Submission Date & Time (UTC): ${timestamp}

--- COMPLETE INQUIRY DETAILS ---

${message}

---
Delivered via SECOND RAVEN Contact Portal to contact.secondraven@gmail.com.
Reply-To: ${email}
    `.trim();

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email,
        subject: "New Project Inquiry — SECOND RAVEN",
        html: htmlContent,
        text: textContent,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      return jsonResponse(
        {
          success: false,
          error:
            "Email delivery provider was unable to dispatch the inquiry. Please reach out directly to contact.secondraven@gmail.com or via WhatsApp.",
          providerDetail: errText,
        },
        502
      );
    }

    const data = (await resendRes.json()) as { id?: string };

    return jsonResponse({
      success: true,
      message: "Your inquiry has been successfully transmitted. Thank you for contacting SECOND RAVEN.",
      id: data?.id,
    });
  } catch {
    return jsonResponse(
      {
        success: false,
        error: "An unexpected server error occurred during transmission.",
      },
      500
    );
  }
};
