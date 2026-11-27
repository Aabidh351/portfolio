
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !contactEmail || !fromEmail) {
      console.error("Contact form environment variables are missing.");
      return NextResponse.json(
        { error: "The contact service is not configured." },
        { status: 500 }
      );
    }

    const body: unknown = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
  console.log("Validation errors:", result.error.flatten());

  return NextResponse.json(
    {
      error: "Validation failed.",
      details: result.error.flatten(),
    },
    { status: 400 }
  );
}

    const { name, email, subject, message } = result.data;
    const resend = new Resend(apiKey);

    function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}
const { data, error } = await resend.emails.send({
  from: fromEmail,
  to: [contactEmail],
  replyTo: email,
  subject: `New Portfolio Message: ${subject}`,
  html: `
    <div style="background:#0b0f0e;padding:40px 20px;font-family:Arial,sans-serif;color:#e5ede8;">
      <div style="max-width:600px;margin:auto;background:#111816;border:1px solid #25312b;border-radius:12px;padding:30px;">

        <h2 style="color:#39ff88;margin-top:0;">
          &gt; aabidh351.dev
        </h2>

        <h1 style="font-size:24px;margin-bottom:8px;">
          You've got a new message.
        </h1>

        <p style="color:#89958e;font-size:14px;">
          Someone contacted you through your portfolio.
        </p>

        <hr style="border:0;border-top:1px solid #25312b;margin:25px 0;" />

        <p style="color:#39ff88;font-size:12px;font-weight:bold;">SENDER</p>
        <p>${escapeHtml(name)}</p>
        <p style="color:#89958e;">${escapeHtml(email)}</p>

        <p style="color:#39ff88;font-size:12px;font-weight:bold;">SUBJECT</p>
        <p>${escapeHtml(subject)}</p>

        <p style="color:#39ff88;font-size:12px;font-weight:bold;">MESSAGE</p>
        <div style="background:#0b0f0e;padding:18px;border-radius:8px;line-height:1.7;">
          ${escapeHtml(message).replace(/\n/g, "<br />")}
        </div>

        <a href="mailto:${encodeURIComponent(email)}"
           style="display:inline-block;margin-top:25px;background:#39ff88;color:#0b0f0e;padding:13px 22px;border-radius:7px;text-decoration:none;font-weight:bold;">
          Reply to sender
        </a>

        <p style="color:#89958e;font-size:11px;margin-top:30px;">
          Sent securely from your portfolio contact form.
        </p>

      </div>
    </div>
  `,
});

if (error) {
  console.error("Resend email error:", error);
  return NextResponse.json(
    { error: "Unable to send your message right now." },
    { status: 500 }
  );
}


    if (error) {
      console.error("Resend email error:", error);
      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Your message has been sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
