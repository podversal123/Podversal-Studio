import {
  Globe,
  PenTool,
  Figma,
  Smartphone,
  Clapperboard,
  Scissors,
  Share2,
  Target,
  Lightbulb,
  Sparkles,
  Mic,
  Video,
  MonitorPlay,
  Newspaper,
  Camera,
  type LucideIcon,
} from "lucide-react";

export type Pillar = "studio" | "tech" | "marketing";

export interface CatalogItem {
  slug: string;
  pillar: Exclude<Pillar, "studio">;
  title: string;
  icon: LucideIcon;
  tagline: string;
  summary: string;
  points: string[];
  deliverables: string[];
  related?: string[]; // studio service slugs
}

/** Studio formats shown on the home page (Become a Podcaster intentionally removed). */
export const STUDIO_SERVICES: {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
}[] = [
  {
    slug: "podcast-studio",
    title: "Podcast Studio",
    icon: Mic,
    description:
      "Multi-channel recording with acoustic treatment, high-end microphones and professional mixing.",
  },
  {
    slug: "vfx-podcast",
    title: "VFX Podcast",
    icon: Video,
    description:
      "LED backdrops, live motion graphics and dynamic visual effects — a podcast that is a full video production.",
  },
  {
    slug: "monologue-shoot",
    title: "Monologue Shoot",
    icon: MonitorPlay,
    description:
      "Teleprompter, three-point lighting, multi-angle setup. Walk in with a script, walk out with broadcast footage.",
  },
  {
    slug: "news-shoot",
    title: "News Shoot",
    icon: Newspaper,
    description:
      "Green screen, anchor desk and broadcast cameras for news segments and corporate announcements.",
  },
  {
    slug: "product-shoots",
    title: "Product Shoots",
    icon: Camera,
    description:
      "Softboxes, reflectors and controlled colour temperature for e-commerce, campaigns and launches.",
  },
];

export const TECH_SERVICES: CatalogItem[] = [
  {
    slug: "website-development",
    pillar: "tech",
    title: "Website Building",
    icon: Globe,
    tagline: "Fast, scalable, conversion-focused websites.",
    summary:
      "From brand sites to full web platforms, we design and build websites that load instantly, rank well and turn visitors into customers — including immersive 3D and scroll-driven experiences.",
    points: [
      "Next.js / React builds with SEO, speed and accessibility baked in",
      "Immersive 3D & scroll-animated storytelling (WebGL / Three.js)",
      "E-commerce, booking, CMS and admin panels",
      "Hosting, analytics and ongoing maintenance",
    ],
    deliverables: ["Responsive website", "CMS / admin", "SEO setup", "Analytics", "30-day support"],
  },
  {
    slug: "ui-ux-design",
    pillar: "tech",
    title: "UI/UX Designing",
    icon: PenTool,
    tagline: "Interfaces people actually enjoy using.",
    summary:
      "Research-led product design: user flows, wireframes, high-fidelity interfaces and interactive prototypes that remove friction and make your product feel premium.",
    points: [
      "User research, journey mapping and information architecture",
      "Wireframes → high-fidelity UI → clickable prototypes",
      "Usability testing and design iteration",
      "Developer-ready handoff",
    ],
    deliverables: ["User flows", "Wireframes", "High-fidelity UI", "Prototype", "Design handoff"],
  },
  {
    slug: "figma-design",
    pillar: "tech",
    title: "Figma Design",
    icon: Figma,
    tagline: "Design systems that scale with your product.",
    summary:
      "Production-grade Figma files: component libraries, design tokens, auto-layout screens and prototypes your developers and team can pick up and ship from day one.",
    points: [
      "Component libraries and design tokens",
      "Auto-layout, variants and responsive frames",
      "Interactive prototypes and presentation boards",
      "Figma-to-code handoff and documentation",
    ],
    deliverables: ["Figma file", "Component library", "Design tokens", "Prototype", "Handoff notes"],
  },
  {
    slug: "mobile-app-development",
    pillar: "tech",
    title: "Mobile App Development",
    icon: Smartphone,
    tagline: "iOS & Android apps, built to last.",
    summary:
      "Cross-platform and native mobile apps — designed, built, tested and published. We take you from idea and MVP to store launch and growth.",
    points: [
      "React Native / Flutter cross-platform builds",
      "API, authentication, payments and push notifications",
      "App Store & Play Store submission",
      "Post-launch monitoring and updates",
    ],
    deliverables: ["iOS + Android app", "Backend & API", "Store listing", "Source code", "Maintenance plan"],
  },
];

export const MARKETING_SERVICES: CatalogItem[] = [
  {
    slug: "shooting",
    pillar: "marketing",
    title: "Shooting",
    icon: Clapperboard,
    tagline: "Studio-grade production, in-house.",
    summary:
      "Our Greater Noida studio handles every kind of shoot — podcasts, VFX, monologues, news and product — with lighting, cameras, teleprompters and a crew that knows the craft.",
    points: [
      "Fully equipped, acoustically treated studio",
      "Multi-camera 4K with professional lighting",
      "Teleprompter, green screen and LED backdrops",
      "Crew on request — you just show up",
    ],
    deliverables: ["Raw footage", "Colour-graded cuts", "Audio masters", "Same-day export (on request)"],
    related: ["podcast-studio", "vfx-podcast", "monologue-shoot", "news-shoot", "product-shoots"],
  },
  {
    slug: "video-editing",
    pillar: "marketing",
    title: "Editing",
    icon: Scissors,
    tagline: "Raw footage in, scroll-stopping content out.",
    summary:
      "Long-form edits, Reels / Shorts, motion graphics, sound design and colour grading — turn one shoot into a month of content.",
    points: [
      "Podcast, YouTube and brand-film editing",
      "Reels, Shorts and vertical cut-downs",
      "Motion graphics, captions and sound design",
      "Colour grading to match your brand",
    ],
    deliverables: ["Final edit", "Vertical cut-downs", "Captions", "Thumbnails"],
  },
  {
    slug: "social-media-management",
    pillar: "marketing",
    title: "Social Media Management",
    icon: Share2,
    tagline: "Consistent, on-brand, always posting.",
    summary:
      "Strategy, content calendars, creatives, posting, community management and reporting — your channels run like a media company.",
    points: [
      "Platform strategy and monthly content calendar",
      "Creative design and short-form video",
      "Posting, engagement and community management",
      "Monthly analytics and growth reports",
    ],
    deliverables: ["Content calendar", "Creatives & reels", "Scheduling", "Monthly report"],
  },
  {
    slug: "lead-generation",
    pillar: "marketing",
    title: "Lead Generation",
    icon: Target,
    tagline: "Predictable pipeline, measured by revenue.",
    summary:
      "Performance campaigns, landing pages and funnels that bring qualified enquiries to your door — tracked end-to-end so you know what every lead costs.",
    points: [
      "Meta / Google ad campaigns and landing pages",
      "Funnel and CRM automation",
      "Conversion tracking and A/B testing",
      "Weekly optimisation and reporting",
    ],
    deliverables: ["Campaigns", "Landing pages", "Tracking setup", "Weekly reports"],
  },
  {
    slug: "consultancy",
    pillar: "marketing",
    title: "Consultancy",
    icon: Lightbulb,
    tagline: "Clear strategy before you spend a rupee.",
    summary:
      "Brand, content and growth consulting: audit what you have, define positioning, and get a practical 90-day roadmap your team can execute.",
    points: [
      "Brand and content audit",
      "Positioning, messaging and channel strategy",
      "Team workshops and playbooks",
      "90-day execution roadmap",
    ],
    deliverables: ["Audit report", "Strategy deck", "Roadmap", "Follow-up call"],
  },
  {
    slug: "content-creation",
    pillar: "marketing",
    title: "Content Creation",
    icon: Sparkles,
    tagline: "For your clients — and for ours, and for ourselves.",
    summary:
      "We create content for clients and for our own brands every day: scripts, shoots, edits and distribution. That means we know what works because we do it ourselves.",
    points: [
      "Idea, script and storyboard development",
      "End-to-end production in our studio",
      "Distribution plan across platforms",
      "Brand-owned content for founders and teams",
    ],
    deliverables: ["Scripts", "Shot content", "Edited videos", "Distribution plan"],
  },
];

export const CATALOG: CatalogItem[] = [...TECH_SERVICES, ...MARKETING_SERVICES];
export const CATALOG_BY_SLUG: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG.map((c) => [c.slug, c]),
);
