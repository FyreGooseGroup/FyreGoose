/**
 * Second Raven - Inquiry Validation, Templating & Email Dispatch
 */

export interface InquiryPayload {
  name: string;
  email: string;
  organization?: string;
  domain: string;
  message: string;
  honeypot?: string; // Invisible anti-spam field
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: {
    name: string;
    email: string;
    organization: string;
    domain: string;
    message: string;
  };
}

export const DOMAIN_LABELS: Record<string, string> = {
  mobile: "01 // Mobile Application Engineering",
  web: "02 // Modern Web Application Engineering",
  backend: "03 // Backend & Cloud Systems",
  ai: "04 // Applied AI & Intelligent Systems",
  innovation: "05 // Software Engineering & Innovation",
  ecosystem: "Multi-Domain Ecosystem (Full-Stack)",
};

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function sanitizeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function validateInquiry(payload: Partial<InquiryPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const organization = typeof payload.organization === "string" ? payload.organization.trim() : "";
  const domainKey = typeof payload.domain === "string" ? payload.domain.trim() : "mobile";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const honeypot = typeof payload.honeypot === "string" ? payload.honeypot.trim() : "";

  // Anti-spam honeypot detection
  if (honeypot.length > 0) {
    return { valid: false, errors: { spam: "Automated submission detected." } };
  }

  // Name validation
  if (!name || name.length < 2) {
    errors.name = "Please provide your full name (minimum 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  // Email validation
  if (!email) {
    errors.email = "Please provide your work email address.";
  } else if (!EMAIL_REGEX.test(email) || email.length > 150) {
    errors.email = "Please provide a valid, deliverable email address.";
  }

  // Organization validation
  if (organization.length > 120) {
    errors.organization = "Organization name must be under 120 characters.";
  }

  // Domain validation
  const domainLabel = DOMAIN_LABELS[domainKey] || domainKey || "General Inquiry";

  // Message validation
  if (!message || message.length < 10) {
    errors.message = "Please provide details regarding your project scope (minimum 10 characters).";
  } else if (message.length > 4000) {
    errors.message = "Project scope must be under 4,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      organization: organization || "Not specified",
      domain: domainLabel,
      message,
    },
  };
}

export function buildInquiryHtml(data: {
  name: string;
  email: string;
  organization: string;
  domain: string;
  message: string;
  timestamp: string;
}): string {
  const safeName = sanitizeHtml(data.name);
  const safeEmail = sanitizeHtml(data.email);
  const safeOrg = sanitizeHtml(data.organization);
  const safeDomain = sanitizeHtml(data.domain);
  const safeMessage = sanitizeHtml(data.message).replace(/\n/g, "<br/>");
  const safeTime = sanitizeHtml(data.timestamp);

  return `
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
}

export function buildInquiryText(data: {
  name: string;
  email: string;
  organization: string;
  domain: string;
  message: string;
  timestamp: string;
}): string {
  return `
NEW PROJECT INQUIRY — SECOND RAVEN

Visitor Name: ${data.name}
Work Email: ${data.email}
Organization / Venture: ${data.organization}
Primary Technology Domain: ${data.domain}
Submission Date & Time (UTC): ${data.timestamp}

--- COMPLETE INQUIRY DETAILS ---

${data.message}

---
Delivered via SECOND RAVEN Contact Portal to contact.secondraven@gmail.com.
Reply-To: ${data.email}
  `.trim();
}
