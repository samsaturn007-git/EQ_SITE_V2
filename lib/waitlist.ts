/**
 * Client-side waitlist submission — writes straight to Supabase.
 *
 * The site ships as a static export (Hostinger web hosting has no Node
 * server), so the old /api/waitlist route can't run. The browser inserts
 * directly into public.waitlist_signups (project eynnslwqicgizolhjmms)
 * using the publishable key, which is safe to ship: RLS makes the table
 * insert-only for this key (no select/update/delete), so signups can never
 * be read back through it.
 *
 * What moved where when the API route was removed:
 *  - Validation + honeypot: here, in the client.
 *  - Dedupe: the unique constraint on whatsapp_normalized — a 409 is
 *    treated as success so nobody can probe whether a number is listed.
 *  - Email notification (Resend): needs a server secret, so it can't run
 *    in the browser. Re-add it as a Supabase Database Webhook or Edge
 *    Function firing on waitlist_signups inserts.
 */

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://eynnslwqicgizolhjmms.supabase.co";
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  "sb_publishable_qRmNbBYVVxvzwwifu2oeKQ_xG3I8IOW";

const REQUIRED = ["name", "business", "industry", "city", "whatsapp"] as const;
const MAX_LEN: Record<string, number> = {
  name: 100,
  business: 140,
  industry: 40,
  city: 80,
  whatsapp: 16,
  timeSink: 600,
};

/** Validates the form entries and inserts the signup; throws with a
 *  user-facing message on failure. */
export async function submitWaitlist(
  data: Record<string, unknown>,
): Promise<void> {
  // Honeypot: real users never see this field; bots fill it in.
  // Pretend success so bots don't adapt.
  if (typeof data.website === "string" && data.website.trim() !== "") return;

  const entry: Record<string, string> = {};
  for (const field of REQUIRED) {
    const value = data[field];
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(
        `Please fill in your ${field === "whatsapp" ? "WhatsApp number" : field}.`,
      );
    }
    entry[field] = value.trim().replace(/[\r\n]+/g, " ").slice(0, MAX_LEN[field]);
  }
  const normalized = entry.whatsapp.replace(/[^0-9]/g, "");
  if (
    !/^[0-9+\s-]{8,16}$/.test(entry.whatsapp) ||
    normalized.length < 8 || // "+ - + -" etc. passes the charset test
    normalized.length > 15 // E.164 max; also the DB check's upper bound
  ) {
    throw new Error("Please enter a valid WhatsApp number.");
  }
  const timeSink =
    typeof data.timeSink === "string"
      ? data.timeSink.trim().slice(0, MAX_LEN.timeSink)
      : "";

  let res: Response;
  try {
    res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist_signups`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: entry.name,
        business: entry.business,
        industry: entry.industry,
        city: entry.city,
        whatsapp: entry.whatsapp,
        whatsapp_normalized: normalized,
        time_sink: timeSink || null,
      }),
    });
  } catch {
    throw new Error("Something went wrong — please try again.");
  }
  // A duplicate number trips the unique constraint (409) and is treated as
  // success — a distinguishable response would let anyone probe whether a
  // number is on the list.
  if (!res.ok && res.status !== 409) {
    throw new Error("Something went wrong — please try again.");
  }
}
