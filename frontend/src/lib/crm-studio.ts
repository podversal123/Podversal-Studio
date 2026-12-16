// Server only: used by the /api/studio-booking routes. CRM_API_KEY must never reach the browser.
import { NextResponse } from "next/server";

const BASE = (process.env.CRM_STUDIO_URL || "https://podversal-crm-api.vercel.app/api/v1/intake/studio").replace(/\/+$/, "");

const NOT_AVAILABLE =
  "Online booking is not available right now. Please call us or send an enquiry and we will book it with you.";

const unavailable = () => NextResponse.json({ message: NOT_AVAILABLE }, { status: 503 });

export const refuse = (message: string) => NextResponse.json({ message }, { status: 400 });

/**
 * Calls the CRM's booking calendar. What the CRM says about the visitor's own mistakes (time taken, a bad phone
 * number) is passed on; anything else is our fault, so the visitor only hears that booking is unavailable.
 */
export async function callCrm(path: string, body?: unknown) {
  const key = process.env.CRM_API_KEY;
  if (!key) return unavailable();

  try {
    const res = await fetch(`${BASE}${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        authorization: `Bearer ${key}`,
        ...(body !== undefined && { "content-type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return NextResponse.json(await res.json(), { status: res.status });

    const problem = await res.json().catch(() => null);
    const fields: { message: string }[] | undefined = problem?.error?.fieldErrors;
    if ([409, 422, 429].includes(res.status) || (res.status === 400 && fields?.length)) {
      const message = fields?.map((f) => f.message).join(" ") || problem?.error?.message || "That could not be booked.";
      return NextResponse.json({ message, code: problem?.error?.code }, { status: res.status });
    }
    console.error(`CRM answered ${res.status} ${problem?.error?.code ?? ""} for ${path.split("?")[0]}`);
  } catch (err) {
    console.error("CRM not reachable:", err instanceof Error ? err.message : err);
  }
  return unavailable();
}
