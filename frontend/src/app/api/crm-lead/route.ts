// A copy of each contact-form enquiry, saved in the CRM as a lead. The form itself still goes to the backend as
// before; this never changes what the visitor sees. It does nothing until CRM_API_KEY is set. Server only.
import { randomUUID } from "crypto";

const INTAKE_URL = process.env.CRM_INTAKE_URL || "https://podversal-crm-api.vercel.app/api/v1/intake/leads";

const text = (v: unknown, max: number): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Best effort, per server instance: stops one address from filling the CRM.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  hits.push(now);
  if (recent.size > 1000) recent.clear();
  recent.set(ip, hits);
  return hits.length > 5;
}

const done = () => new Response(null, { status: 204 });

export async function POST(req: Request) {
  const key = process.env.CRM_API_KEY;
  if (!key || tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "")) return done();

  const body = await req.json().catch(() => null);
  const name = text(body?.name, 200);
  const phone = text(body?.phone, 20);
  const email = text(body?.email, 200);
  const message = text(body?.message, 2000).replace(/\r\n/g, "\n");
  if (!name || (!phone && !email)) return done();

  // The contact form puts the chosen service on the first line as "Interested in: X".
  const chosen = /^Interested in: ([^\n]+)\n*/.exec(message);
  try {
    const res = await fetch(INTAKE_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
        "idempotency-key": randomUUID(),
      },
      body: JSON.stringify({
        name,
        phone,
        email,
        interest: chosen?.[1].trim(),
        message: chosen ? message.slice(chosen[0].length) : message,
        source: "contact-form",
        page: "/contact",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    // No names or numbers in the log; the team still has the enquiry by email.
    if (!res.ok) console.error(`Enquiry did not reach the CRM: it answered ${res.status}`);
  } catch (err) {
    console.error("Enquiry did not reach the CRM:", err instanceof Error ? err.message : err);
  }
  return done();
}
