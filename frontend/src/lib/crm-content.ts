// Server only. The website's blog posts, gallery, videos and service pages are managed in the CRM; this reads them.
// CRM_API_KEY must never reach the browser, so pages that run in the browser call /api/content instead (see there).
const BASE = (process.env.CRM_CONTENT_URL || "https://podversal-crm-api.vercel.app/api/v1/intake/content").replace(/\/+$/, "");

type Init = { revalidate?: number | false };

async function read(path: string, init?: Init): Promise<{ status: number; body: unknown }> {
  const key = process.env.CRM_API_KEY;
  if (!key) throw new Error("CRM_API_KEY is not set");
  const res = await fetch(`${BASE}/${path}`, {
    headers: { authorization: `Bearer ${key}` },
    ...(init?.revalidate === undefined || init.revalidate === false
      ? { cache: "no-store" as const }
      : { next: { revalidate: init.revalidate } }),
    signal: AbortSignal.timeout(10000),
  });
  return { status: res.status, body: res.ok ? await res.json() : null };
}

/**
 * One read for a page that is built ahead of time (the blog). A real "not found" gives null. If the CRM cannot be
 * reached, this throws instead: the page then keeps its last good version, rather than saving an empty list or a
 * "not found" for the next hour.
 */
export async function crmContentStrict<T>(path: string, init?: Init): Promise<T | null> {
  const { status, body } = await read(path, init);
  if (status === 404) return null;
  if (status !== 200) throw new Error(`CRM content answered ${status} for ${path.split("?")[0]}`);
  return body as T;
}

/** One read where a missing answer is fine: returns null if the CRM cannot be reached, and the page shows its fallback. */
export async function crmContent<T>(path: string, init?: Init): Promise<T | null> {
  try {
    const { status, body } = await read(path, init);
    if (status !== 200) console.error(`CRM content answered ${status} for ${path.split("?")[0]}`);
    return status === 200 ? (body as T) : null;
  } catch (err) {
    console.error("CRM content not reachable:", err instanceof Error ? err.message : err);
    return null;
  }
}
