import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type RateEntry = { count: number; resetAt: number };
const rateStore = new Map<string, RateEntry>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function getIp(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT) return true;
  return false;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isEmail(value: string) {
  return /^[^s@]+@[^s@]+.[^s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const ip = getIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many messages were sent. Please wait a few minutes and try again." }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();
    const company = String(body.company || "").trim(); // honeypot

    if (company) {
      return NextResponse.json({ ok: true }); // silently accept bot submissions
    }

    if (name.length > 100 || phone.length > 40 || email.length > 120 || message.length > 3000) {
      return NextResponse.json({ error: "One or more fields are too long. Please shorten your message." }, { status: 400 });
    }

    if (!name) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    if (!phone) return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
    if (!email) return NextResponse.json({ error: "Please enter your email address." }, { status: 400 });
    if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (!message) return NextResponse.json({ error: "Please write your message." }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Your message is a bit too short. Please add more details." }, { status: 400 });

    const to = process.env.CONTACT_EMAIL_TO || process.env.SMTP_USER;
    const from = process.env.CONTACT_EMAIL_FROM || process.env.SMTP_USER;

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !to || !from) {
      return NextResponse.json({ error: "Email service is not configured yet. Please try again later." }, { status: 500 });
    }
    if (!process.env.SMTP_PASS) {
      return NextResponse.json({ error: "Email service is not configured yet. Please try again later." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || "false") === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
    const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Asia/Qatar", dateStyle: "full", timeStyle: "short" });

    const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charSet="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Contact Message</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f1ef;font-family:Arial,Helvetica,sans-serif;color:#1f1d1e;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f6f1ef;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background-color:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 10px 30px rgba(53,4,14,0.08);">
            <tr>
              <td style="background:linear-gradient(135deg,#4A0515 0%,#59233B 55%,#59233B 100%);padding:36px 32px 30px 32px;">
                <p style="margin:0 0 10px 0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#f3e5ab;font-weight:700;">Al Ikhtisas Al Ouroby</p>
                <h1 style="margin:0;font-size:30px;line-height:1.15;color:#ffffff;font-weight:700;">New Website Inquiry</h1>
                <p style="margin:14px 0 0 0;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.82);">You received a new message from the contact form on your website.</p>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 32px 8px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0 12px;">
                  <tr>
                    <td style="width:160px;padding:16px 18px;background:#fbf7f6;border:1px solid #eadfe1;border-radius:14px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#59233B;font-weight:700;vertical-align:top;">Full Name</td>
                    <td style="padding:16px 18px;background:#ffffff;border:1px solid #eadfe1;border-radius:14px;font-size:16px;color:#1f1d1e;vertical-align:top;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="width:160px;padding:16px 18px;background:#fbf7f6;border:1px solid #eadfe1;border-radius:14px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#59233B;font-weight:700;vertical-align:top;">Phone</td>
                    <td style="padding:16px 18px;background:#ffffff;border:1px solid #eadfe1;border-radius:14px;font-size:16px;color:#1f1d1e;vertical-align:top;">${safePhone}</td>
                  </tr>
                  <tr>
                    <td style="width:160px;padding:16px 18px;background:#fbf7f6;border:1px solid #eadfe1;border-radius:14px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#59233B;font-weight:700;vertical-align:top;">Email</td>
                    <td style="padding:16px 18px;background:#ffffff;border:1px solid #eadfe1;border-radius:14px;font-size:16px;color:#1f1d1e;vertical-align:top;"><a href="mailto:${safeEmail}" style="color:#59233B;text-decoration:none;">${safeEmail}</a></td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 32px 32px;">
                <div style="border:1px solid #eadfe1;border-radius:18px;overflow:hidden;">
                  <div style="padding:14px 18px;background:#fbf7f6;border-bottom:1px solid #eadfe1;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#59233B;font-weight:700;">Message</div>
                  <div style="padding:22px 18px;background:#ffffff;font-size:16px;line-height:1.8;color:#2a2728;">${safeMessage}</div>
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:0 32px 32px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding-top:18px;border-top:1px solid #ece3e5;">
                      <p style="margin:0;font-size:13px;line-height:1.7;color:#6d6769;">Submitted: ${escapeHtml(submittedAt)} (Qatar time)</p>
                      <p style="margin:8px 0 0 0;font-size:13px;line-height:1.7;color:#6d6769;">You can reply directly to this email to contact <span style="color:#59233B;font-weight:600;">${safeName}</span>.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <p style="margin:16px 0 0 0;font-size:12px;color:#8a8486;">Al Ikhtisas Al Ouroby &bull; Website Contact Form</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    const text = [
      "AL IKHTISAS AL OUROBY - New Website Inquiry",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Submitted: ${submittedAt} (Qatar time)`,
      "",
      "Message:",
      message,
    ].join("\n");

    await transporter.sendMail({
      from: `Al Ikhtisas Al Ouroby Website <${from}>`,
      to,
      replyTo: email,
      subject: `New website inquiry from ${name}`,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    const msg = error instanceof Error ? error.message : "";
    const isAuth = /auth|invalid login|username and password|535|534/i.test(msg);
    return NextResponse.json(
      { error: isAuth ? "Email service login failed. Please check the mail settings." : "Could not send your message right now. Please try again later." },
      { status: 500 }
    );
  }
}
