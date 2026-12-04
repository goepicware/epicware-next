import { NextRequest, NextResponse } from "next/server";
import { rateLimitResponse } from "@/lib/rate-limit";

const MAX_FIELD_LENGTH = 300;
// Bots script their way through every field far faster than a human reads
// and completes this form — same pattern as app/api/contact/route.ts.
const MIN_SUBMIT_MS = 2500;

export async function POST(req: NextRequest) {
  const limited = rateLimitResponse(req, "chatgpt-challenge-lead");
  if (limited) return limited;

  try {
    const body = await req.json();
    const { businessName, website, gbpLink, targetService, customerSearch, serviceArea, whatsapp, honeypot, formRenderedAt } = body;

    // Durable capture, logged before anything that can fail — same pattern
    // as app/api/contact/route.ts.
    try {
      console.log("[LEAD_BACKUP]", JSON.stringify({ source: "chatgpt-challenge", receivedAt: new Date().toISOString(), body }));
    } catch {
      // never block the lead on a logging failure
    }

    // Honeypot: real users never see or fill this field (see ApplicationForm.tsx).
    // Return a fake success instead of a 400 so the bot doesn't learn to
    // leave it blank next time.
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      console.log("[LEAD_BLOCKED]", JSON.stringify({ source: "chatgpt-challenge", reason: "honeypot", receivedAt: new Date().toISOString() }));
      return NextResponse.json({ success: true });
    }

    if (typeof formRenderedAt !== "number" || Date.now() - formRenderedAt < MIN_SUBMIT_MS) {
      console.log("[LEAD_BLOCKED]", JSON.stringify({ source: "chatgpt-challenge", reason: "too-fast", elapsedMs: typeof formRenderedAt === "number" ? Date.now() - formRenderedAt : null }));
      return NextResponse.json({ success: true });
    }

    const requiredFields = { businessName, website, gbpLink, targetService, customerSearch, serviceArea, whatsapp };
    for (const [field, value] of Object.entries(requiredFields)) {
      if (typeof value !== "string" || !value.trim()) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
      if (value.length > MAX_FIELD_LENGTH) {
        return NextResponse.json({ error: `${field} is too long` }, { status: 400 });
      }
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Email service not configured" }, { status: 500 });
    }

    const emailBody =
      `New 48-Hour ChatGPT Ranking Challenge Application\n\n` +
      `Business: ${businessName}\n` +
      `Website: ${website}\n` +
      `Google Maps link: ${gbpLink}\n` +
      `Target service: ${targetService}\n` +
      `Customer search (ChatGPT): ${customerSearch}\n` +
      `Service area: ${serviceArea}\n` +
      `WhatsApp: ${whatsapp}`;

    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #111827; margin-bottom: 24px;">New ChatGPT Challenge Application</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #666; width: 180px;">Business</td><td style="padding: 8px 0; font-weight: 600;">${businessName}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Website</td><td style="padding: 8px 0; font-weight: 600;">${website}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Google Maps link</td><td style="padding: 8px 0; font-weight: 600;">${gbpLink}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Target service</td><td style="padding: 8px 0; font-weight: 600;">${targetService}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Customer search (ChatGPT)</td><td style="padding: 8px 0; font-weight: 600;">${customerSearch}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Service area</td><td style="padding: 8px 0; font-weight: 600;">${serviceArea}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">WhatsApp</td><td style="padding: 8px 0; font-weight: 600;">${whatsapp}</td></tr>
        </table>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Epicware <noreply@epicware.ai>",
        to: ["vignesh@epicware.ai"],
        subject: `ChatGPT Challenge Application — ${businessName}`,
        text: emailBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("ChatGPT challenge lead API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
