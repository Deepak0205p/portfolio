import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NOTIFY_EMAIL = "deepakspatel.dev@gmail.com";

function csvEscape(value: string): string {
  const safe = value.replace(/\r?\n/g, " ").trim();
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid phone number (10 to 15 digits)." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();

    // 1. Save submission to local CSV spreadsheet (data/contact-submissions.csv)
    const dataDir = path.join(process.cwd(), "data");
    const csvPath = path.join(dataDir, "contact-submissions.csv");
    await fs.mkdir(dataDir, { recursive: true });

    let exists = true;
    try {
      await fs.access(csvPath);
    } catch {
      exists = false;
    }

    const row =
      [
        csvEscape(timestamp),
        csvEscape(name),
        csvEscape(email),
        csvEscape(phone),
        csvEscape(message),
      ].join(",") + "\n";

    if (!exists) {
      await fs.writeFile(
        csvPath,
        "Timestamp,Name,Email,Phone,Message\n" + row,
        "utf8"
      );
    } else {
      await fs.appendFile(csvPath, row, "utf8");
    }

    // 2. Forward to Google Sheets Apps Script Webhook (saves to Google Sheet + sends email)
    const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (sheetsWebhook) {
      await fetch(sheetsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp,
          name,
          email,
          phone,
          message,
          notifyEmail: NOTIFY_EMAIL,
        }),
      }).catch(() => null);
    }

    // 3. Optional direct email via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [NOTIFY_EMAIL],
          subject: `New Portfolio Inquiry from ${name}`,
          text: `New contact request received:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage:\n${message}\n\nTimestamp: ${timestamp}`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({ ok: true, timestamp });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now. Please try again." },
      { status: 500 }
    );
  }
}
