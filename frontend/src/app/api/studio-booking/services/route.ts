import { callCrm } from "@/lib/crm-studio";

export const dynamic = "force-dynamic";

export function GET() {
  return callCrm("/services");
}
