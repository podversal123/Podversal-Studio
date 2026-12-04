import {
  Code2,
  Globe,
  ShoppingCart,
  Cloud,
  Smartphone,
  PenTool,
  Figma,
  LayoutTemplate,
  Server,
  GitBranch,
  Search,
  Share2,
  TrendingUp,
  Mail,
  MessageCircle,
  FileText,
  Target,
  Sparkles,
  Clapperboard,
  Scissors,
  Lightbulb,
  Megaphone,
  Mic,
  Video,
  MonitorPlay,
  Newspaper,
  Camera,
  type LucideIcon,
} from "lucide-react";

export type Pillar = "it" | "marketing" | "consultancy";

/** The three groups the services are sorted into, in the order they are shown. */
export const PILLARS: Record<Pillar, { label: string }> = {
  it: { label: "IT Services" },
  marketing: { label: "Digital Marketing" },
  consultancy: { label: "Consultancy" },
};

export interface CatalogItem {
  slug: string;
  pillar: Pillar;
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

/** IT Services: ten, in the order we list them. */
export const IT_SERVICES: CatalogItem[] = [
  {
    slug: "software-development",
    pillar: "it",
    title: "Software Development",
    icon: Code2,
    tagline: "Custom software built around how your business actually works.",
    summary:
      "We build the software a business runs on: internal tools, dashboards, booking and billing systems, and the links between them. We start from how your team works today, then build something they will really use, and stay on after launch to fix and grow it.",
    points: [
      "Requirements and workflow mapping before any code is written",
      "Web-based dashboards, admin panels and internal tools",
      "Connections to payments, WhatsApp, email and the systems you already use",
      "Testing, deployment and support after launch",
    ],
    deliverables: ["Working software", "Source code", "Technical documentation", "Post-launch support"],
  },
  {
    slug: "website-development",
    pillar: "it",
    title: "Web Development",
    icon: Globe,
    tagline: "Websites that load fast and bring in enquiries.",
    summary:
      "From brand sites to full web platforms, we design and build websites that load quickly, rank well and turn visitors into customers. Pages are made easy to edit, so your team can change them without calling us.",
    points: [
      "Next.js and React builds with SEO and accessibility built in",
      "Scroll-driven animation and 3D where it helps the brand, not everywhere",
      "Contact forms, bookings, CMS and admin panels",
      "Hosting, analytics and ongoing maintenance",
    ],
    deliverables: ["Responsive website", "CMS / admin", "SEO setup", "30-day support"],
  },
  {
    slug: "ecommerce-website-development",
    pillar: "it",
    title: "Ecommerce Website Development",
    icon: ShoppingCart,
    tagline: "An online store that is easy to run and easy to buy from.",
    summary:
      "We build online stores with a product catalogue, cart, secure checkout and order management. Payments, shipping and GST invoices are set up before launch, so you can start selling the day the store goes live.",
    points: [
      "Product catalogue with search, filters and variants",
      "Payment gateways: UPI, cards and net banking",
      "Shipping, order tracking and GST invoices",
      "Product pages that load fast on a phone",
    ],
    deliverables: ["Online store", "Admin for products and orders", "Payment and shipping setup", "Training for your team"],
  },
  {
    slug: "saas-development",
    pillar: "it",
    title: "SaaS Development",
    icon: Cloud,
    tagline: "From the first screen to your first paying customer.",
    summary:
      "We build subscription software end to end: accounts, plans and billing, dashboards and an admin side. We begin with a small first version that real users can try, then grow it with what they tell us.",
    points: [
      "Scoping and a first version (MVP) you can put in front of users",
      "Sign-up, login, roles, plans and recurring billing",
      "Multi-tenant structure, so adding customers does not mean rewriting",
      "Analytics, monitoring and steady releases after launch",
    ],
    deliverables: ["Working MVP", "Billing and subscriptions", "Admin dashboard", "Source code and docs"],
  },
  {
    slug: "mobile-app-development",
    pillar: "it",
    title: "Mobile Application Development",
    icon: Smartphone,
    tagline: "iOS and Android apps, built to last.",
    summary:
      "Cross-platform and native mobile apps, designed, built, tested and published. We take you from the idea and a first version to the store launch, and look after the app once people are using it.",
    points: [
      "React Native and Flutter builds for both iOS and Android",
      "APIs, login, payments and push notifications",
      "App Store and Play Store submission",
      "Monitoring and updates after launch",
    ],
    deliverables: ["iOS and Android app", "Backend and API", "Store listing", "Maintenance plan"],
  },
  {
    slug: "ui-ux-design",
    pillar: "it",
    title: "UI/UX Designing",
    icon: PenTool,
    tagline: "Interfaces people actually enjoy using.",
    summary:
      "Research-led product design: user flows, wireframes, finished screens and clickable prototypes that remove friction and make your product feel considered.",
    points: [
      "User research, journey mapping and information architecture",
      "Wireframes, then finished UI, then clickable prototypes",
      "Usability testing and design changes based on it",
      "A handoff your developers can build from",
    ],
    deliverables: ["User flows", "Wireframes", "High-fidelity UI", "Prototype"],
  },
  {
    slug: "figma-design",
    pillar: "it",
    title: "Figma Designing",
    icon: Figma,
    tagline: "Design systems that scale with your product.",
    summary:
      "Production-grade Figma files: component libraries, design tokens, auto-layout screens and prototypes that your developers and team can pick up and ship from on day one.",
    points: [
      "Component libraries and design tokens",
      "Auto-layout, variants and responsive frames",
      "Interactive prototypes and presentation boards",
      "Handoff notes and documentation",
    ],
    deliverables: ["Figma file", "Component library", "Design tokens", "Prototype"],
  },
  {
    slug: "frontend-development",
    pillar: "it",
    title: "Frontend Development",
    icon: LayoutTemplate,
    tagline: "The part of your product people see and touch, done properly.",
    summary:
      "We turn designs into fast, accurate interfaces in React and Next.js. Layouts hold up on every screen size, animations stay smooth, and pages stay light enough to load quickly on an ordinary phone.",
    points: [
      "Pixel-accurate builds from your Figma designs",
      "Responsive layouts for phones, tablets and desktops",
      "Reusable components and clean TypeScript",
      "Performance, accessibility and cross-browser testing",
    ],
    deliverables: ["Production-ready frontend", "Component library", "Responsive on every device", "Performance report"],
  },
  {
    slug: "backend-development",
    pillar: "it",
    title: "Backend Development",
    icon: Server,
    tagline: "The server side that keeps everything running.",
    summary:
      "We build the APIs, databases and background jobs behind your website or app. The focus is on secure logins, correct data and clear documentation, so the front end and any future developer can depend on it.",
    points: [
      "REST APIs in Node.js and NestJS, documented as we build",
      "Database design, migrations and backups",
      "Login, roles, payments and notification services",
      "Logging, error tracking and security checks",
    ],
    deliverables: ["APIs with documentation", "Database design", "Login and roles", "Deployment-ready code"],
  },
  {
    slug: "devops",
    pillar: "it",
    title: "DevOps",
    icon: GitBranch,
    tagline: "Reliable releases, so your product stays up.",
    summary:
      "We set up the hosting, deployment and monitoring around your software. Code goes live through an automated pipeline, problems are caught before your customers see them, and the cloud bill stays under control.",
    points: [
      "Cloud setup on AWS, Google Cloud, Vercel or your own server",
      "CI/CD pipelines that test and release every change",
      "Docker, environments and secrets kept out of the code",
      "Uptime monitoring, alerts, backups and a recovery plan",
    ],
    deliverables: ["Automated deployment", "Monitoring and alerts", "Backup and recovery plan", "Runbook for your team"],
  },
];

/** Digital Marketing: ten, in the order we list them. */
export const MARKETING_SERVICES: CatalogItem[] = [
  {
    slug: "seo-service",
    pillar: "marketing",
    title: "Search Engine Optimization Service",
    icon: Search,
    tagline: "Show up when people search for what you do.",
    summary:
      "We improve where your website ranks on Google through technical fixes, better pages and links from trusted sites. Every month you get a plain report on rankings, visits and enquiries, so you can see what the work is doing.",
    points: [
      "A site audit covering speed, crawling, indexing and mobile",
      "Keyword research based on what your customers really search",
      "On-page work: titles, content, internal links and schema",
      "Local SEO, your Google Business Profile and link building",
    ],
    deliverables: ["SEO audit", "Keyword plan", "On-page fixes", "Monthly ranking report"],
  },
  {
    slug: "social-media-management",
    pillar: "marketing",
    title: "Social Media Marketing Service",
    icon: Share2,
    tagline: "Consistent, on-brand, always posting.",
    summary:
      "Strategy, content calendars, creatives, posting, community management and reporting. Your channels run like a small media company, and you always know what goes out and when.",
    points: [
      "Platform strategy and a monthly content calendar",
      "Creative design and short-form video",
      "Posting, replies and community management",
      "Monthly analytics and growth reports",
    ],
    deliverables: ["Content calendar", "Creatives and reels", "Scheduling", "Monthly report"],
  },
  {
    slug: "performance-marketing",
    pillar: "marketing",
    title: "Performance Marketing Service",
    icon: TrendingUp,
    tagline: "Paid campaigns where every rupee is tracked.",
    summary:
      "We run paid campaigns on Meta, Google and YouTube with one aim: enquiries and sales you can count. Targeting, creatives and landing pages are tested every week, and the budget moves to whatever is working.",
    points: [
      "Campaign setup on Meta, Google Search and YouTube",
      "Ad creatives, copy and landing pages made to convert",
      "Conversion tracking, so every lead and sale is counted",
      "Weekly testing and a monthly report on cost per lead",
    ],
    deliverables: ["Campaign setup", "Ad creatives", "Tracking setup", "Weekly and monthly reports"],
  },
  {
    slug: "email-marketing",
    pillar: "marketing",
    title: "Email Marketing Service",
    icon: Mail,
    tagline: "Emails your customers open, read and act on.",
    summary:
      "We plan and send the emails that bring customers back: welcome series, offers, newsletters and reminders. Lists are kept clean and every email is tested, so it lands in the inbox and not in spam.",
    points: [
      "List setup, cleaning and segmentation",
      "Designed templates that look right on a phone",
      "Automated flows for welcome, abandoned cart and follow-up",
      "Deliverability checks with open and click reports",
    ],
    deliverables: ["Email templates", "Automation flows", "Monthly campaigns", "Performance report"],
  },
  {
    slug: "whatsapp-marketing",
    pillar: "marketing",
    title: "WhatsApp Marketing Service",
    icon: MessageCircle,
    tagline: "Reach customers where they already read every message.",
    summary:
      "We set up WhatsApp Business for your company and run the broadcasts, order updates and follow-ups that people are glad to get. Messages go only to customers who agreed to receive them, and they read like a person wrote them.",
    points: [
      "WhatsApp Business API setup and approved message templates",
      "Broadcasts for offers, launches and reminders",
      "Automatic replies, catalogues and click-to-chat links",
      "Opt-in lists, replies handled for you and delivery reports",
    ],
    deliverables: ["Business API setup", "Message templates", "Broadcast campaigns", "Delivery report"],
  },
  {
    slug: "content-marketing",
    pillar: "marketing",
    title: "Content Marketing Service",
    icon: FileText,
    tagline: "Content that answers questions and earns trust.",
    summary:
      "We plan and write the articles, guides, case studies and posts that help the right people find you and trust you before they call. Each piece is tied to a search or a question your customers really have.",
    points: [
      "A topic plan built from customer questions and search data",
      "Articles, guides and case studies written by our team",
      "Distribution through your site, social media and email",
      "A monthly look at what is read, shared and converting",
    ],
    deliverables: ["Content plan", "Articles and guides", "Distribution plan", "Monthly review"],
  },
  {
    slug: "lead-generation",
    pillar: "marketing",
    title: "Lead Generation",
    icon: Target,
    tagline: "A steady pipeline, measured by revenue.",
    summary:
      "Performance campaigns, landing pages and funnels that bring qualified enquiries to your door, tracked from first click to closed sale, so you know what every lead costs.",
    points: [
      "Meta and Google ad campaigns with their own landing pages",
      "Funnel and CRM automation",
      "Conversion tracking and A/B testing",
      "Weekly optimisation and reporting",
    ],
    deliverables: ["Campaigns", "Landing pages", "Tracking setup", "Weekly reports"],
  },
  {
    slug: "content-creation",
    pillar: "marketing",
    title: "Content Creation",
    icon: Sparkles,
    tagline: "Content for your brand, made the way we make our own.",
    summary:
      "We make content for clients and for our own brands every day: scripts, shoots, edits and distribution. That is how we know what works, because we do it ourselves.",
    points: [
      "Idea, script and storyboard development",
      "End-to-end production in our studio",
      "A distribution plan across platforms",
      "Brand-owned content for founders and teams",
    ],
    deliverables: ["Scripts", "Shot content", "Edited videos", "Distribution plan"],
  },
  {
    slug: "shooting",
    pillar: "marketing",
    title: "Shooting",
    icon: Clapperboard,
    tagline: "Studio-grade production, in-house.",
    summary:
      "Our Greater Noida studio handles every kind of shoot: podcasts, VFX, monologues, news and product, with lighting, cameras, teleprompters and a crew that knows the craft.",
    points: [
      "A fully equipped, acoustically treated studio",
      "Multi-camera 4K with professional lighting",
      "Teleprompter, green screen and LED backdrops",
      "Crew on request, so you only have to show up",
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
      "Long-form edits, Reels and Shorts, motion graphics, sound design and colour grading. One shoot becomes a month of content.",
    points: [
      "Podcast, YouTube and brand-film editing",
      "Reels, Shorts and vertical cut-downs",
      "Motion graphics, captions and sound design",
      "Colour grading to match your brand",
    ],
    deliverables: ["Final edit", "Vertical cut-downs", "Captions", "Thumbnails"],
  },
];

/** The third group: one service, for the brands that need a plan before they spend. */
export const CONSULTANCY_SERVICES: CatalogItem[] = [
  {
    slug: "consultancy",
    pillar: "consultancy",
    title: "Consultancy",
    icon: Lightbulb,
    tagline: "A clear strategy before you spend a rupee.",
    summary:
      "Brand, content and growth consulting: we audit what you have, define where you stand out, and give you a practical 90-day roadmap your own team can carry out.",
    points: [
      "Brand and content audit",
      "Positioning, messaging and channel strategy",
      "Team workshops and playbooks",
      "A 90-day execution roadmap",
    ],
    deliverables: ["Audit report", "Strategy deck", "Roadmap", "Follow-up call"],
  },
];

/**
 * "Digital Marketing" as a whole, for the card on the home page and its own page. It is not
 * one of the ten services, so it stays out of the lists and the grid.
 */
export const DIGITAL_MARKETING_OVERVIEW: CatalogItem = {
  slug: "digital-marketing",
  pillar: "marketing",
  title: "Digital Marketing",
  icon: Megaphone,
  tagline: "Everything that brings customers to you, from one team.",
  summary:
    "Digital marketing is how people find you, trust you and get in touch. We handle all of it under one roof: search, social media, paid ads, email and WhatsApp, content, and our own studio for the shooting and editing behind it. Pick one service, or let us plan the mix.",
  points: [
    "SEO, content marketing and lead generation, to be found and chosen",
    "Social media, email and WhatsApp, to stay in front of your customers",
    "Performance marketing, to turn spend into measured enquiries",
    "Shooting, editing and content creation, made in our own studio",
  ],
  deliverables: ["Channel plan", "Monthly calendar", "Campaigns and creatives", "Monthly report"],
};

/** Every service, grouped IT, then Digital Marketing, then Consultancy (21). */
export const CATALOG: CatalogItem[] = [...IT_SERVICES, ...MARKETING_SERVICES, ...CONSULTANCY_SERVICES];
/** Every page, including the Digital Marketing overview. */
export const ALL_CATALOG_PAGES: CatalogItem[] = [...CATALOG, DIGITAL_MARKETING_OVERVIEW];
export const CATALOG_BY_SLUG: Record<string, CatalogItem> = Object.fromEntries(
  ALL_CATALOG_PAGES.map((c) => [c.slug, c]),
);

/** The cards that ride the spiral on the home page, in this order. */
export const SPIRAL_SLUGS = [
  "software-development",
  "mobile-app-development",
  "website-development",
  "figma-design",
  "digital-marketing",
  "seo-service",
  "social-media-management",
  "lead-generation",
];

/** Older names, kept so any file still importing them keeps working. */
export const TECH_SERVICES = IT_SERVICES;
