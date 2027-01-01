import { NextResponse } from "next/server";
import siteId from "@/data/site-id.json";

// Resend's shared sender only delivers to the address that owns the Resend account, so that
// account must be registered with this inbox until a sending domain is verified.
const SENDER = "Situs Frogobox <onboarding@resend.dev>";
const INBOX = siteId.contact.email;

const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

// Best effort: each server instance counts on its own, so this stops a simple script but not a
// distributed one. A hard limit needs a Vercel Firewall rule or shared storage.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function isRateLimited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const since = Date.now() - WINDOW_MS;
  for (const [key, times] of recent) {
    if (times[times.length - 1] < since) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => time >= since);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, Date.now()]);
  return false;
}

const read = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error("Not an object");
    body = parsed;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Hidden field that only bots fill in. Answer as if it worked so they don't retry.
  if (read(body.website)) return NextResponse.json({ ok: true });

  const newsletter = body.type === "newsletter";
  const name = read(body.name).replace(/\s+/g, " ");
  const email = read(body.email);
  const message = read(body.message);

  const valid =
    EMAIL.test(email) &&
    email.length <= LIMITS.email &&
    (newsletter ||
      (name && name.length <= LIMITS.name && message && message.length <= LIMITS.message));
  if (!valid) return NextResponse.json({ error: "Invalid fields" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set, so the contact form cannot send email");
    return NextResponse.json({ error: "Email is not configured" }, { status: 503 });
  }

  if (isRateLimited(request)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: SENDER,
        to: [INBOX],
        reply_to: email,
        subject: newsletter ? "Pendaftar buletin baru" : `Pesan dari situs: ${name}`,
        text: newsletter
          ? `Email: ${email}`
          : `Nama: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }
}
