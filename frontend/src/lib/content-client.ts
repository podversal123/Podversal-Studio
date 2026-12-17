// For pages that run in the browser: reads the website's own /api/content route (which reads the CRM).
export async function loadContent<T>(kind: "blogs" | "gallery" | "videos"): Promise<T[]> {
  try {
    const res = await fetch(`/api/content/${kind}`);
    return res.ok ? ((await res.json()) as T[]) : [];
  } catch {
    return [];
  }
}
