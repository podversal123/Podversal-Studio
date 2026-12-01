import { notFound } from "next/navigation";
import { CATALOG_BY_SLUG, MARKETING_SERVICES, TECH_SERVICES } from "@/lib/catalog";

/* Poster source: one service card at exactly 1440 x 960, screenshot into /public/services/<slug>.webp.
   Open /lab/service-card/<slug> at a 1440x960 viewport to see it. */

const SHORT: Record<string, string> = {
  "website-development": "Websites",
  "ui-ux-design": "UI / UX",
  "figma-design": "Figma",
  "mobile-app-development": "Apps",
  shooting: "Shooting",
  "video-editing": "Editing",
  "social-media-management": "Social",
  "lead-generation": "Leads",
  consultancy: "Strategy",
  "content-creation": "Content",
};

const RED = "#E5312A";
const SURFACE = {
  tech: { bg: "#151517", fg: "#f4efe6", muted: "#8f8b84", line: "#2d2d31", panel: "#1d1d20", label: "Tech" },
  marketing: { bg: "#ece6da", fg: "#0f0f10", muted: "#6d685f", line: "#cdc6b8", panel: "#e3dccf", label: "Digital marketing" },
};

export function generateStaticParams() {
  return [...TECH_SERVICES, ...MARKETING_SERVICES].map((s) => ({ slug: s.slug }));
}

export default function ServiceCard({ params }: { params: { slug: string } }) {
  const s = CATALOG_BY_SLUG[params.slug];
  if (!s || s.pillar === undefined) notFound();
  const all = [...TECH_SERVICES, ...MARKETING_SERVICES];
  const n = all.findIndex((x) => x.slug === s.slug) + 1;
  const c = SURFACE[s.pillar as "tech" | "marketing"];
  const word = SHORT[s.slug] ?? s.title;
  const big = word.length > 8 ? 196 : word.length > 6 ? 232 : 270;

  return (
    <div
      style={{
        position: "fixed", left: 0, top: 0, width: 1440, height: 960, zIndex: 99999,
        background: c.bg, color: c.fg, overflow: "hidden", fontFamily: "var(--font-display), Inter, sans-serif",
        boxShadow: s.pillar === "tech" ? "inset 0 0 0 2px #2f2f34" : "none",
      }}
    >
      {/* top row */}
      <div style={{ position: "absolute", left: 72, right: 72, top: 60, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, fontWeight: 600, letterSpacing: "-0.01em" }}>
        <span style={{ display: "inline-flex", alignItems: "center", height: 56, padding: "0 28px", borderRadius: 56, background: RED, color: "#fff4ee", fontSize: 26, fontWeight: 600 }}>
          {c.label}
        </span>
        <span style={{ color: c.muted, fontWeight: 500 }}>
          {String(n).padStart(2, "0")} / {all.length}
        </span>
      </div>

      {/* deliverables */}
      <div style={{ position: "absolute", right: 72, top: 176, width: 480 }}>
        <div style={{ fontSize: 24, fontWeight: 600, color: c.muted, paddingBottom: 18 }}>What you get</div>
        {s.deliverables.slice(0, 4).map((d) => (
          <div key={d} style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 0", borderTop: `1px solid ${c.line}`, fontSize: 32, fontWeight: 500, letterSpacing: "-0.015em" }}>
            <span style={{ width: 8, height: 8, borderRadius: 8, background: RED, flex: "none" }} />
            {d}
          </div>
        ))}
        <div style={{ borderTop: `1px solid ${c.line}` }} />
      </div>

      {/* title + line */}
      <div style={{ position: "absolute", left: 72, bottom: 150 }}>
        <div style={{ fontSize: big, fontWeight: 700, letterSpacing: "-0.055em", lineHeight: 0.92, whiteSpace: "nowrap" }}>{word}</div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, bottom: 60, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 34, fontWeight: 500, letterSpacing: "-0.015em" }}>
        <span style={{ color: c.fg }}>{s.tagline}</span>
        <span style={{ color: c.muted, fontSize: 26, fontWeight: 600 }}>{s.title}</span>
      </div>
    </div>
  );
}
