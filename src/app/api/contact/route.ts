import { NextResponse } from "next/server";
import {
  validateInquiry,
  buildInquiryHtml,
  buildInquiryText,
  InquiryPayload,
  RESEND_CONFIG,
} from "@/lib/inquiry";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  try {
    // 1. Client IP Extraction & Rate Limiting
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded
      ? forwarded.split(",")[0].trim()
      : request.headers.get("x-real-ip") || "127.0.0.1";

    const rateLimit = checkRateLimit(ip, 5, 10 * 60 * 1000); // 5 requests per 10 minutes
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Rate limit exceeded. Please wait ${rateLimit.resetInSeconds} seconds before transmitting another inquiry, or reach out directly to contact@fyregoose.com.`,
          rateLimited: true,
          retryAfter: rateLimit.resetInSeconds,
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateLimit.resetInSeconds.toString(),
          },
        }
      );
    }

    // 2. Body Parsing
    let body: Partial<InquiryPayload>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON transmission." },
        { status: 400 }
      );
    }

    // 3. Validation & Anti-Spam (Honeypot + Submission Speed)
    const validation = validateInquiry(body);

    if (!validation.valid) {
      if (validation.errors.spam) {
        return NextResponse.json(
          {
            success: false,
            error: "Automated submission detected.",
          },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: "Please complete all required fields correctly.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const sanitized = validation.sanitized!;
    const timestamp = new Date().toUTCString();

    // 4. Server-Side Environment Variable Check
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL || RESEND_CONFIG.defaultTo;
    const fromEmail = process.env.FROM_EMAIL || RESEND_CONFIG.defaultFrom;

    if (!apiKey) {
      console.warn(
        "[FyreGoose /api/contact] RESEND_API_KEY environment variable is not configured."
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "The direct transmission service is currently awaiting email provider configuration (RESEND_API_KEY). Please send your inquiry directly to contact@fyregoose.com or via WhatsApp.",
          unconfigured: true,
        },
        { status: 503 }
      );
    }

    // 5. Build Email Templates
    const htmlContent = buildInquiryHtml({ ...sanitized, timestamp });
    const textContent = buildInquiryText({ ...sanitized, timestamp });

    // Derive concise subject category
    const domainCategory =
      sanitized.domain.includes("//")
        ? sanitized.domain.split("//")[1].trim()
        : sanitized.domain;

    const emailSubject = `New Project Inquiry: ${sanitized.name} [${domainCategory}] — FyreGoose`;

    // 6. Transmit via Official Resend REST API
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: sanitized.email,
        subject: emailSubject,
        html: htmlContent,
        text: textContent,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      let errorMessage = "Email delivery provider was unable to dispatch the inquiry.";
      try {
        const errorJson = JSON.parse(errorText);
        if (errorJson?.message) {
          errorMessage = errorJson.message;
        }
      } catch {
        // Fall back to plain text
      }

      console.error(
        `[FyreGoose /api/contact] Resend API error (${resendResponse.status}):`,
        errorText
      );

      return NextResponse.json(
        {
          success: false,
          error: `Transmission failed: ${errorMessage}. Please reach out directly to contact@fyregoose.com or via WhatsApp.`,
          providerStatus: resendResponse.status,
        },
        { status: 502 }
      );
    }

    const resendData = (await resendResponse.json()) as { id?: string };

    return NextResponse.json({
      success: true,
      message:
        "Your inquiry has been successfully transmitted. Thank you for contacting FyreGoose.",
      id: resendData.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("[FyreGoose /api/contact] Unhandled exception:", message);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected server error occurred during transmission.",
      },
      { status: 500 }
    );
  }
}
