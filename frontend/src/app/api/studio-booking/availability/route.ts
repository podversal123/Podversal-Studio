import { callCrm, refuse } from "@/lib/crm-studio";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const query = new URL(req.url).searchParams;
  const date = query.get("date") ?? "";
  const service = query.get("service") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^[a-z][a-z0-9_]{1,30}$/.test(service))
    return refuse("Choose a service and a date.");
  return callCrm(`/availability?date=${date}&service=${service}`);
}
