// What the browser pages (home, gallery, videos, our work) read. They cannot hold the CRM key, so this server route
// reads the CRM and answers in the shape those pages already use. The answer is cached at the edge for a few minutes,
// so visitors do not each cause a call to the CRM.
import { NextResponse } from "next/server";
import { crmContent } from "@/lib/crm-content";

export const dynamic = "force-dynamic";

const CACHE = "public, s-maxage=300, stale-while-revalidate=3600";

type Raw = Record<string, unknown>;

const SHAPE: Record<string, (r: Raw) => Raw> = {
  blogs: (r) => r,
  gallery: (r) => ({ ...r, createdAt: "" }),
  // The pages know the video file as cloudinaryUrl and videoUrl; both now come from the CRM's video link.
  videos: (r) => ({ ...r, cloudinaryUrl: r.videoUrl ?? null }),
};

export async function GET(_req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const shape = SHAPE[kind];
  if (!shape) return NextResponse.json({ message: "Not found" }, { status: 404 });
  const rows = await crmContent<Raw[]>(kind);
  // If the CRM cannot be reached, answer an empty list that is not kept: the pages then show their built-in content.
  if (!rows) return NextResponse.json([], { headers: { "Cache-Control": "no-store" } });
  return NextResponse.json(rows.map(shape), { headers: { "Cache-Control": CACHE } });
}
