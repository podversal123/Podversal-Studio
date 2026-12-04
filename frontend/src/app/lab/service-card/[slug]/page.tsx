import { notFound } from "next/navigation";
import { ALL_CATALOG_PAGES, CATALOG_BY_SLUG } from "@/lib/catalog";

/* Poster source: one service card at exactly 1440 x 960, screenshot into /public/services/<slug>.webp.
   Open /lab/service-card/<slug> at a 1440x960 viewport to see it. */

const SHORT: Record<string, string> = {
  "software-development": "Software",
  "website-development": "Web",
  "ecommerce-website-development": "Ecommerce",
  "saas-development": "SaaS",
  "mobile-app-development": "Apps",
  "ui-ux-design": "UI / UX",
  "figma-design": "Figma",
  "frontend-development": "Frontend",
  "backend-development": "Backend",
  devops: "DevOps",
  "digital-marketing": "Marketing",
  "seo-service": "SEO",
  "social-media-management": "Social",
  "performance-marketing": "Paid Ads",
  "email-marketing": "Email",
  "whatsapp-marketing": "WhatsApp",
  "content-marketing": "Content",
  "lead-generation": "Leads",
  "content-creation": "Creation",
  shooting: "Shooting",
  "video-editing": "Editing",
  consultancy: "Strategy",
};

const RED = "#E5312A";
const SURFACE = {
  it: { bg: "#151517", fg: "#f4efe6", muted: "#8f8b84", line: "#2d2d31", panel: "#1d1d20", label: "IT Services" },
  marketing: { bg: "#ece6da", fg: "#0f0f10", muted: "#6d685f", line: "#cdc6b8", panel: "#e3dccf", label: "Digital marketing" },
  consultancy: { bg: "#241a17", fg: "#f4efe6", muted: "#9a8d86", line: "#3a2c27", panel: "#2d211e", label: "Consultancy" },
};

export function generateStaticParams() {
  return ALL_CATALOG_PAGES.map((s) => ({ slug: s.slug }));
}

export default function ServiceCard({ params }: { params: { slug: string } }) {
  const s = CATALOG_BY_SLUG[params.slug];
  if (!s || s.pillar === undefined) notFound();
  const c = SURFACE[s.pillar];
  const word = SHORT[s.slug] ?? s.title;
  const big = word.length > 8 ? 196 : word.length > 6 ? 232 : word.length > 4 ? 270 : 330;

  return (
    <div
      style={{
        position: "fixed", left: 0, top: 0, width: 1440, height: 960, zIndex: 99999,
        background: c.bg, color: c.fg, overflow: "hidden", fontFamily: "var(--font-display), Inter, sans-serif",
        boxShadow: s.pillar === "marketing" ? "none" : "inset 0 0 0 2px #2f2f34",
      }}
    >
      {/* top row */}
      <div style={{ position: "absolute", left: 72, right: 72, top: 60, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, fontWeight: 600, letterSpacing: "-0.01em" }}>
        <span style={{ display: "inline-flex", alignItems: "center", height: 56, padding: "0 28px", borderRadius: 56, background: RED, color: "#fff4ee", fontSize: 26, fontWeight: 600 }}>
          {c.label}
        </span>
      </div>

      {/* deliverables (no heading, just the list) */}
      <div style={{ position: "absolute", right: 72, top: 176, width: 480 }}>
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
      </div>
    </div>
  );
}
