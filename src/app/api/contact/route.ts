import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { Resend } from "resend";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: first?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  // Dev fallback: log to terminal when Resend isn't configured
  if (!apiKey || !to) {
    console.log("[contact] (dev fallback — RESEND not configured)");
    console.log(JSON.stringify(data, null, 2));
    return NextResponse.json({ ok: true, dev: true });
  }

  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from: `Code Muse Contact <${from}>`,
      to: [to],
      subject: `New inquiry — ${data.projectType} — ${data.name}`,
      replyTo: data.email,
      html: `
        <div style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; max-width: 620px; color: #0d1117;">
          <h2 style="margin: 0 0 8px; font-size: 18px;">New project inquiry</h2>
          <p style="color: #57606a; margin: 0 0 20px;">via codemuse.dev/contact</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #57606a; width: 120px;">Name</td><td style="padding: 8px 0;">${data.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #57606a;">Email</td><td style="padding: 8px 0;">${data.email}</td></tr>
            ${data.company ? `<tr><td style="padding: 8px 0; color: #57606a;">Company</td><td style="padding: 8px 0;">${data.company}</td></tr>` : ""}
            <tr><td style="padding: 8px 0; color: #57606a;">Project type</td><td style="padding: 8px 0;">${data.projectType}</td></tr>
            ${data.budget ? `<tr><td style="padding: 8px 0; color: #57606a;">Budget</td><td style="padding: 8px 0;">${data.budget}</td></tr>` : ""}
          </table>
          <hr style="border: none; border-top: 1px solid #d0d7de; margin: 20px 0;" />
          <p style="white-space: pre-wrap; font-size: 14px; line-height: 1.6;">${data.message}</p>
        </div>
      `,
    });

    if (result.error) {
      console.error("[contact] resend error:", result.error);
      return NextResponse.json({ ok: false, error: "Could not send right now" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
