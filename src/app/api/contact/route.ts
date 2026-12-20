import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_VALIDATION_LIMITS } from "@/config/contact";

export const runtime = "nodejs";

const DEFAULT_DESTINATION_EMAIL = "vijayaragavanv7727@gmail.com";
const DEFAULT_TESTING_SENDER = "Portfolio Contact <onboarding@resend.dev>";
const MAX_REQUEST_BYTES = 16_384; // 16 KB strict payload ceiling
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * In-memory per-IP sliding-window rate limiter.
 * Prevents burst spam on single-instance and warm Vercel serverless instances.
 */
const ipRequestTimestamps = new Map<string, number[]>();

function isRateLimited(
  ip: string,
  now: number
): { limited: boolean; retryAfterSec: number } {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequestTimestamps.get(ip) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipRequestTimestamps.set(ip, recent);
    return { limited: true, retryAfterSec };
  }

  recent.push(now);
  ipRequestTimestamps.set(ip, recent);

  if (ipRequestTimestamps.size > 1000) {
    for (const [key, timestamps] of ipRequestTimestamps.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        ipRequestTimestamps.delete(key);
      }
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripControlChars(input: string): string {
  return input.replace(/[\r\n\t\x00-\x1F\x7F]+/g, " ").trim();
}

/**
 * GET /api/contact — Reports non-sensitive server configuration readiness only.
 */
export async function GET() {
  const apiKeyPresent = Boolean(process.env.RESEND_API_KEY?.trim());
  const customSenderConfigured = Boolean(process.env.CONTACT_FROM_EMAIL?.trim());
  return NextResponse.json(
    {
      configured: apiKeyPresent,
      usingTestingSender: !customSenderConfigured,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

/**
 * POST /api/contact — Validated, rate-limited, honeypot-protected contact email
 * delivery powered by the official Resend SDK.
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Check Content-Length ceiling before reading body
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            code: "PAYLOAD_TOO_LARGE",
            error: "Request body is too large.",
          },
          { status: 413 }
        );
      }
    }

    // 2. Enforce per-IP sliding-window rate limit
    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp, Date.now());
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error:
            "Too many messages sent recently. Please wait a few minutes or email me directly.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    // 3. Safely read & size-check raw JSON body
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Request body is too large.",
        },
        { status: 413 }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { ok: false, code: "INVALID_JSON", error: "Malformed request payload." },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, code: "INVALID_PAYLOAD", error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const body = parsed as Record<string, unknown>;

    // 4. Honeypot spam protection (must stay empty; never fake success)
    const honeypot =
      typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: false, code: "REJECTED", error: "Unable to process submission." },
        { status: 400 }
      );
    }

    // 5. Trim and validate required & optional fields
    const rawName = typeof body.name === "string" ? body.name : "";
    const rawEmail = typeof body.email === "string" ? body.email : "";
    const rawSubject = typeof body.subject === "string" ? body.subject : "";
    const rawMessage = typeof body.message === "string" ? body.message : "";

    const name = stripControlChars(rawName);
    const email = stripControlChars(rawEmail).toLowerCase();
    const subject = stripControlChars(rawSubject);
    const message = rawMessage.trim();

    const fieldErrors: Record<string, string> = {};

    if (!name) {
      fieldErrors.name = "Please enter your name.";
    } else if (name.length > CONTACT_VALIDATION_LIMITS.nameMax) {
      fieldErrors.name = `Name must be at most ${CONTACT_VALIDATION_LIMITS.nameMax} characters.`;
    }

    if (!email) {
      fieldErrors.email = "Please enter your email address.";
    } else if (
      email.length > CONTACT_VALIDATION_LIMITS.emailMax ||
      !EMAIL_PATTERN.test(email)
    ) {
      fieldErrors.email = "Please enter a valid email address.";
    }

    if (subject.length > CONTACT_VALIDATION_LIMITS.subjectMax) {
      fieldErrors.subject = `Subject must be at most ${CONTACT_VALIDATION_LIMITS.subjectMax} characters.`;
    }

    if (!message) {
      fieldErrors.message = "Please enter your message.";
    } else if (message.length > CONTACT_VALIDATION_LIMITS.messageMax) {
      fieldErrors.message = `Message must be at most ${CONTACT_VALIDATION_LIMITS.messageMax} characters.`;
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 6. Read Resend server-side credentials (never simulate delivery if key is absent)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "NOT_CONFIGURED",
          error:
            "The contact form email service is not yet configured. Please contact me directly by email.",
        },
        { status: 503 }
      );
    }

    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_TESTING_SENDER;
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_DESTINATION_EMAIL;

    // 7. Compose safe escaped HTML & plain-text email payload
    const emailSubject = subject
      ? `Portfolio Enquiry — ${subject}`
      : "Portfolio Enquiry — New Message";
    const submittedAt = new Date().toISOString();

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || "New Message");
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");

    const htmlBody = `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#0b0b0b; color:#f5f5f5; padding:24px; border-radius:12px;">
        <h2 style="margin:0 0 16px; color:#ff8500; font-size:20px;">New Portfolio Enquiry</h2>
        <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:14px;">
          <tr>
            <td style="padding:6px 0; color:#b8b8b8; width:130px;">Visitor Name:</td>
            <td style="padding:6px 0; color:#f5f5f5; font-weight:600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:6px 0; color:#b8b8b8;">Visitor Email:</td>
            <td style="padding:6px 0; color:#ffb347;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding:6px 0; color:#b8b8b8;">Subject:</td>
            <td style="padding:6px 0; color:#f5f5f5;">${safeSubject}</td>
          </tr>
          <tr>
            <td style="padding:6px 0; color:#b8b8b8;">Submitted (UTC):</td>
            <td style="padding:6px 0; color:#b8b8b8;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
        <div style="border-top:1px solid #262626; padding-top:14px;">
          <p style="margin:0 0 8px; color:#b8b8b8; font-size:12px; text-transform:uppercase; letter-spacing:0.12em;">Message</p>
          <p style="margin:0; color:#f5f5f5; font-size:14px; line-height:1.65;">${safeMessageHtml}</p>
        </div>
      </div>
    `.trim();

    const textBody = [
      "New Portfolio Enquiry",
      "",
      `Visitor Name: ${name}`,
      `Visitor Email: ${email}`,
      `Subject: ${subject || "New Message"}`,
      `Submitted (UTC): ${submittedAt}`,
      "",
      "Message:",
      message,
    ].join("\n");

    // 8. Send via official Resend SDK with visitor email strictly as Reply-To
    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: emailSubject,
      html: htmlBody,
      text: textBody,
    });

    if (error || !data?.id) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error:
            "Unable to send your message right now. Please try again or contact me directly by email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: data.id,
        message:
          "Thank you for reaching out! Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        error:
          "Unable to send your message right now. Please try again or contact me directly by email.",
      },
      { status: 500 }
    );
  }
}
