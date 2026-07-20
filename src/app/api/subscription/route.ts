import { NextResponse } from "next/server";
import { Resend } from "resend";
import SubscriptionEmail from "@/emails/SubscriptionEmail";
import { subscriptionSchema } from "@/lib/subscriptionSchema";
import { ratelimit } from "@/lib/rateLimit";
import { sanitizeEmailBody, sanitizeEmailHeader } from "@/lib/security";
import SubscriptionAutoReplyEmail from "@/emails/SubscriptionAutoReplyEmail";


export async function POST(request: Request) {

const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    // =========================
    // Rate Limit Check
    // =========================

    const ip = request.headers.get("x-forwarded-for") ?? "unknown";

    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        {
          error: "Too many requests. Please try again later.",
        },
        {
          status: 429,
        },
      );
    }

    const body = await request.json();

    // =========================
    // Zod Validation
    // =========================

    const validation = subscriptionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: validation.error.issues[0].message,
        },
        {
          status: 400,
        },
      );
    }

    const { email, captchaToken } = validation.data;
    // Header protection
    const cleanEmail = sanitizeEmailHeader(email);

    // Body protection

    // =========================
    // Cloudflare Turnstile
    // =========================

    const captchaResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY!,

          response: captchaToken,
        }),
      },
    );

    const captchaResult = await captchaResponse.json();

    if (!captchaResult.success) {
      return NextResponse.json(
        {
          error: "Captcha verification failed",
        },
        {
          status: 400,
        },
      );
    }

    // =========================
    // Send Email
    // =========================

    // Send email to company
    const { error } = await resend.emails.send({
      from: "Subscription <info@jovianex.com>",
      to: [process.env.CONTACT_EMAIL!],
      replyTo: email,
      subject: "New Subscription",
      react: SubscriptionEmail({
        email: cleanEmail,
      }),
    });

    if (error) {
      throw new Error(error.message);
    }

    // Auto reply to subscriber
    await resend.emails.send({
      from: "JovianeX <info@jovianex.com>",
      to: [cleanEmail],
      subject: "Thank you for subscribing to JovianeX",
      react: SubscriptionAutoReplyEmail({
        email: cleanEmail,
      }),
    });

    if (error) {
      return NextResponse.json(
        {
          error: "Failed to send email",
        },
        {
          status: 500,
        },
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Email sending failed",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET() {
  return new Response("Method Not Allowed", {
    status: 405,
  });
}
