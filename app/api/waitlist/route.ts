import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

/**
 * Waitlist submissions.
 *
 * Storage strategy (serverless-friendly, zero new dependencies):
 *  1. If WAITLIST_WEBHOOK_URL is set (Zapier/Make/Sheets/Supabase edge fn…),
 *     the entry is POSTed there as JSON — the durable store in production.
 *  2. The entry is also appended to .data/waitlist.jsonl — durable in
 *     dev/self-hosted; on Vercel the filesystem is ephemeral, so set the
 *     webhook there.
 *  3. If NOTIFY_EMAIL + RESEND_API_KEY are set, a notification email is sent.
 */

const REQUIRED = ["name", "business", "industry", "city", "whatsapp"] as const;
const MAX_LEN: Record<string, number> = {
  name: 100,
  business: 140,
  industry: 40,
  city: 80,
  whatsapp: 16,
  timeSink: 600,
};

/**
 * Best-effort abuse guards. In-memory, so they reset on redeploy and are
 * per-instance on serverless — good enough to stop casual spam; the
 * honeypot handles bots. Durable dedupe belongs in the webhook store.
 */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();
const seenNumbers = new Set<string>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_MAX;
}

export async function POST(req: NextRequest) {
  // Rightmost x-forwarded-for entry: appended by the proxy in front of us,
  // so the client can't spoof their way into a fresh rate-limit bucket by
  // sending their own (leftmost) header values.
  const fwd = req.headers.get("x-forwarded-for");
  const ip =
    fwd?.split(",").at(-1)?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts — please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never see this field; bots fill it in.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    // Pretend success so bots don't adapt.
    return NextResponse.json({ ok: true });
  }

  const entry: Record<string, string> = {};
  for (const field of REQUIRED) {
    const value = body[field];
    if (typeof value !== "string" || value.trim() === "") {
      return NextResponse.json(
        { error: `Please fill in your ${field === "whatsapp" ? "WhatsApp number" : field}.` },
        { status: 400 }
      );
    }
    // Strip CR/LF: single-line fields end up in email subject/body lines,
    // where an embedded newline could forge a "field: value" line.
    entry[field] = value.trim().replace(/[\r\n]+/g, " ").slice(0, MAX_LEN[field]);
  }
  const normalizedNumber = entry.whatsapp.replace(/[^0-9]/g, "");
  if (
    !/^[0-9+\s-]{8,16}$/.test(entry.whatsapp) ||
    normalizedNumber.length < 8 // "+ - + -" etc. passes the charset test
  ) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number." },
      { status: 400 }
    );
  }
  if (typeof body.timeSink === "string") {
    entry.timeSink = body.timeSink.trim().slice(0, MAX_LEN.timeSink);
  }
  entry.submittedAt = new Date().toISOString();

  // Same number twice → same response as a fresh signup (a distinguishable
  // body would let anyone probe whether a number is on the list), and don't
  // store the entry again.
  if (seenNumbers.has(normalizedNumber)) {
    return NextResponse.json({ ok: true });
  }
  if (seenNumbers.size >= 10_000) seenNumbers.clear(); // bound the set
  seenNumbers.add(normalizedNumber);

  // 1. Webhook (production store)
  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
    } catch (err) {
      console.error("waitlist webhook failed", err);
    }
  }

  // 2. Local JSONL append (dev / self-hosted)
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "waitlist.jsonl"), JSON.stringify(entry) + "\n");
  } catch (err) {
    // Read-only FS (e.g. Vercel) — fine as long as the webhook is configured.
    if (!webhook) console.error("waitlist file write failed", err);
  }

  // 3. Optional email notification
  const notifyEmail = process.env.NOTIFY_EMAIL;
  const resendKey = process.env.RESEND_API_KEY;
  if (notifyEmail && resendKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Equator Waitlist <onboarding@resend.dev>",
          to: [notifyEmail],
          subject: `Waitlist: ${entry.business} (${entry.industry}, ${entry.city})`,
          // Values are one "field: value" line each — fold any newline that
          // survived (timeSink) so a value can't forge an extra field line.
          text: Object.entries(entry)
            .map(([k, v]) => `${k}: ${v.replace(/[\r\n]+/g, " / ")}`)
            .join("\n"),
        }),
      });
    } catch (err) {
      console.error("waitlist notify email failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
