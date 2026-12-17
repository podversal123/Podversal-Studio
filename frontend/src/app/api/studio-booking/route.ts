import { callCrm, refuse } from "@/lib/crm-studio";

const text = (v: unknown, max: number): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** A visitor's request for a slot. The CRM holds it for 24 hours until the team confirms it. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const service = text(body?.service, 31);
  const startsAt = text(body?.startsAt, 40);
  const hours = Number(body?.hours);
  if (!/^[a-z][a-z0-9_]{1,30}$/.test(service) || !startsAt || !Number.isInteger(hours))
    return refuse("Choose a service, a time and how many hours.");
  const email = text(body?.email, 254);
  const note = text(body?.note, 1000);
  return callCrm("/bookings", {
    service,
    startsAt,
    hours,
    name: text(body?.name, 80),
    phone: text(body?.phone, 40),
    ...(email && { email }),
    ...(note && { note }),
  });
}
