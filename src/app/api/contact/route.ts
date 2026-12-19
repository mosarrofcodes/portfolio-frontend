import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { PROFILE } from "@/config/profile";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues.map((i) => i.message).join(" · "),
        },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: PROFILE.email,
        replyTo: email,
        subject: `Portfolio Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });

      if (error) {
        console.error("[Contact API] Resend error:", error);
        return NextResponse.json(
          { error: "Unable to send email right now. Please email directly." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { message: "Message sent! I will get back to you soon." },
        { status: 200 }
      );
    }

    // Local development fallback when RESEND_API_KEY is not yet configured
    console.info("[Contact API] Message received (dev mode):", {
      name,
      email,
      message,
    });

    return NextResponse.json(
      {
        message:
          "Message received! (Add RESEND_API_KEY in Vercel to deliver directly to Gmail.)",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your inputs and try again." },
      { status: 400 }
    );
  }
}
