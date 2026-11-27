import { NextResponse } from "next/server";
import {
  validateInquiry,
  buildInquiryHtml,
  buildInquiryText,
  InquiryPayload,
} from "@/lib/inquiry";

export async function POST(request: Request) {
  try {
    let body: Partial<InquiryPayload>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON transmission." },
        { status: 400 }
      );
    }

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

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL || "contact.secondraven@gmail.com";
    const fromEmail = process.env.FROM_EMAIL || "Second Raven <onboarding@resend.dev>";

    if (!apiKey) {
      console.warn(
        "[Second Raven /api/contact] RESEND_API_KEY environment variable is not configured."
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "The direct transmission service is currently awaiting email provider configuration (RESEND_API_KEY). Please send your inquiry directly to contact.secondraven@gmail.com or via WhatsApp.",
          unconfigured: true,
        },
        { status: 503 }
      );
    }

    const htmlContent = buildInquiryHtml({ ...sanitized, timestamp });
    const textContent = buildInquiryText({ ...sanitized, timestamp });

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: sanitized.email,
        subject: "New Project Inquiry — SECOND RAVEN",
        html: htmlContent,
        text: textContent,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error(
        `[Second Raven /api/contact] Resend API error (${resendResponse.status}):`,
        errorText
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Email delivery provider was unable to dispatch the inquiry. Please reach out directly to contact.secondraven@gmail.com or via WhatsApp.",
        },
        { status: 502 }
      );
    }

    const resendData = (await resendResponse.json()) as { id?: string };

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been successfully transmitted. Thank you for contacting SECOND RAVEN.",
      id: resendData.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("[Second Raven /api/contact] Unhandled exception:", message);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected server error occurred during transmission.",
      },
      { status: 500 }
    );
  }
}
