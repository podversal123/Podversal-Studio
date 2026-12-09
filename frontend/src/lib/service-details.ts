/**
 * The long-form copy for each service page: what the work is, what it covers, how it runs,
 * who it suits and the questions people ask first. The short tagline, summary and deliverables
 * stay in catalog.ts; nothing here repeats them.
 */
export interface ServiceDetail {
  /** Two or three paragraphs that go past the one-paragraph summary. */
  overview: string[];
  /** What the work covers, one capability at a time. */
  scope: { title: string; text: string }[];
  /** How a project runs, in order. */
  process: { title: string; text: string }[];
  /** Who this is for. */
  fit: string;
  faqs: { q: string; a: string }[];
}

const D: Record<string, ServiceDetail> = {
  "software-development": {
    overview: [
      "Most businesses outgrow spreadsheets, WhatsApp groups and off-the-shelf tools long before they realise it. Bookings sit in one place, billing in another, and someone retypes the same details three times a day. Custom software fixes that by putting the way your team already works into a single system.",
      "We start by sitting with the people who will use the software and writing down how work really moves through the business, including the awkward exceptions. Only then do we decide what to build. That keeps the first version small, useful and quick to put in front of your team, and it avoids paying for features nobody asked for.",
    ],
    scope: [
      { title: "Discovery and scoping", text: "Workshops with your team, a written list of what the software must do, and a plan split into releases, so something usable ships early." },
      { title: "Internal tools and dashboards", text: "Admin panels, reporting views and approval flows that replace manual tracking, with roles so each person sees only what they need." },
      { title: "Booking, billing and operations", text: "Scheduling, invoicing, GST-ready billing and status tracking built around your own process rather than a generic template." },
      { title: "Integrations", text: "Payments, WhatsApp and email notifications, accounting tools and any system you already pay for, so data moves on its own." },
      { title: "Testing and launch", text: "We test with real data before go-live, move your existing records across, and train the people who will use it." },
    ],
    process: [
      { title: "Understand", text: "We map your current workflow and agree what success looks like." },
      { title: "Design", text: "Screens and data are planned and shown to you before development begins." },
      { title: "Build", text: "Development in short cycles, with a working version you can try at the end of each one." },
      { title: "Launch and support", text: "Deployment, training and a support window, then steady improvements as your needs change." },
    ],
    fit: "Businesses that run on spreadsheets and chat messages, teams that have outgrown a ready-made tool, and founders who need an internal system before they hire more people.",
    faqs: [
      { q: "Do we own the code?", a: "Yes. You receive the source code and technical documentation, so you are never tied to us to keep the software running." },
      { q: "Can you add to software another team built?", a: "Often, yes. We review the existing code first and tell you honestly whether to extend it or rebuild the weak parts." },
      { q: "How is the cost decided?", a: "By the scope. After discovery we give a written quote for the first release, and each later release is quoted before it starts." },
    ],
  },

  "website-development": {
    overview: [
      "A website is usually the first thing a customer judges you by, and most decide within seconds. A slow page, a confusing menu or a contact form that fails quietly costs real enquiries. We build sites that load fast on an ordinary phone, read clearly and make the next step obvious.",
      "Every site is built so your own team can keep it current. Text, images, blog posts and pages can be changed from a simple admin, without a developer, and the structure is set up for search engines from the first day instead of patched on later.",
    ],
    scope: [
      { title: "Design and structure", text: "Page layouts and a sitemap planned around what visitors need to find, written in plain language that sounds like your brand." },
      { title: "Development in Next.js and React", text: "Fast, well-structured code with images optimised and pages rendered so they load quickly and index properly." },
      { title: "Content management", text: "An admin where you edit pages, publish posts and manage listings, with clear limits so the design stays intact." },
      { title: "Forms, bookings and integrations", text: "Contact and booking forms that reach you reliably, plus email, WhatsApp, analytics and payment connections where needed." },
      { title: "SEO and accessibility basics", text: "Page titles, descriptions, structured data, clean URLs, readable contrast and keyboard-friendly navigation." },
      { title: "Hosting and maintenance", text: "Deployment, security updates, backups and monitoring, with a maintenance plan if you want us to keep looking after it." },
    ],
    process: [
      { title: "Brief and sitemap", text: "We agree the goal of the site, the pages it needs and what each page should make a visitor do." },
      { title: "Design", text: "Key pages are designed first and reviewed with you before anything is built." },
      { title: "Build and content", text: "We develop the site, load your content and test on real phones and browsers." },
      { title: "Launch", text: "Domain, hosting, redirects and analytics are set up, and your team is shown how to edit." },
    ],
    fit: "Companies launching a new site, businesses whose current site is slow or hard to update, and brands that want one that finally reflects the quality of their work.",
    faqs: [
      { q: "Will I be able to edit the site myself?", a: "Yes. Pages, text, images and posts are editable from the admin, and we walk your team through it at handover." },
      { q: "Do you write the content?", a: "We can. If you prefer to write it, we structure the pages so your content fits naturally and flag anything that needs rewording." },
      { q: "Do you handle the domain and hosting?", a: "We set both up and explain where they live, in an account that belongs to you." },
    ],
  },

  "ecommerce-website-development": {
    overview: [
      "An online store has to do two jobs at once: make buying effortless for the customer and make running the shop manageable for you. Most stores fall short on one of them, either a checkout people abandon or a back end that eats your day.",
      "We build the store around the way you sell. That means the catalogue structure, the variants and the shipping rules are designed from your real product range, and payments, taxes and invoices are tested end to end before the first customer arrives.",
    ],
    scope: [
      { title: "Catalogue and product pages", text: "Categories, filters, search, sizes and colours, and product pages with clear photos, details and stock status that load quickly on a phone." },
      { title: "Cart and checkout", text: "A short checkout with guest ordering, address handling and coupon support, designed to reduce abandoned carts." },
      { title: "Payments", text: "UPI, cards, net banking and cash on delivery through trusted gateways, with refunds handled from your dashboard." },
      { title: "Shipping and orders", text: "Courier integration, order tracking for customers, status emails and WhatsApp updates, plus GST invoices generated for every order." },
      { title: "Store admin", text: "Add products, manage inventory, view orders and customers and see sales at a glance, without touching code." },
    ],
    process: [
      { title: "Plan the range", text: "We go through your products, variants, pricing rules and shipping zones." },
      { title: "Design the store", text: "Home, category, product, cart and checkout screens are designed and approved." },
      { title: "Build and connect", text: "Store development, payment gateway, courier and invoicing connections." },
      { title: "Test and launch", text: "Test orders from payment to delivery, data upload, then launch with your team trained." },
    ],
    fit: "Brands moving from Instagram and WhatsApp orders to a proper store, shops adding online sales to a physical business, and sellers who have outgrown a marketplace listing.",
    faqs: [
      { q: "How many products can the store hold?", a: "As many as you need. We upload your first batch and show your team how to add and edit products in bulk." },
      { q: "Can customers pay by UPI?", a: "Yes. UPI, cards, net banking and cash on delivery can all be offered, depending on your gateway account." },
      { q: "Will it help my store show up on Google?", a: "Product pages are built with the structure search engines expect, and we can continue with SEO once the store is live." },
    ],
  },

  "saas-development": {
    overview: [
      "Building a subscription product is different from building a website. Accounts, plans, billing, permissions and data separation between customers all have to be right before the first person pays, and they are hard to change afterwards.",
      "We keep the first version deliberately small: the one problem your product solves, a clean sign-up, and billing that works. Real users then tell you what to build next, which is far cheaper than guessing in advance. The foundation underneath is designed so adding customers and features does not mean starting over.",
    ],
    scope: [
      { title: "Product scoping and MVP", text: "We narrow the idea to the smallest version that proves value, and list what waits until after launch." },
      { title: "Accounts and access", text: "Sign-up, login, password reset, team members and roles, with secure session handling." },
      { title: "Plans and billing", text: "Free trials, tiered plans, recurring payments, invoices and upgrade or cancellation flows." },
      { title: "Multi-tenant architecture", text: "Each customer's data is kept separate, so one account can never see another's, and the system scales as you add more." },
      { title: "Admin and analytics", text: "An internal dashboard for customers, plans and support, plus usage tracking so you can see what people actually use." },
      { title: "Releases and monitoring", text: "Automated deployments, error tracking and uptime monitoring so improvements ship safely and problems are seen early." },
    ],
    process: [
      { title: "Shape the idea", text: "Users, the core problem and the first version are defined and prioritised." },
      { title: "Design the flows", text: "Sign-up, onboarding and the main screens are designed and tested with a few target users." },
      { title: "Build the MVP", text: "Development in short cycles with a demo at the end of each." },
      { title: "Launch and learn", text: "Release to early users, collect feedback and plan the next version from real usage." },
    ],
    fit: "Founders with a validated idea, businesses turning an internal tool into a product, and teams who need a technical partner for their first release.",
    faqs: [
      { q: "How long does an MVP take?", a: "It depends on scope, which we fix during discovery. A tightly scoped first version is far quicker than a full product, and we give a timeline in writing before work begins." },
      { q: "Can the product grow after launch?", a: "Yes. The structure is built to take new features, more customers and higher traffic without a rewrite." },
      { q: "Who owns the product?", a: "You do. The code, the data and the accounts are yours from the start." },
    ],
  },

  "mobile-app-development": {
    overview: [
      "A mobile app earns its place on a phone only if it is quick, reliable and does one job well. Most apps that fail do so not for lack of features but because they are slow, crash on older phones or are confusing in the first minute.",
      "We build apps in React Native and Flutter, which let one codebase serve both iOS and Android and keep cost and maintenance sensible. Where a feature truly needs native code, such as deeper device access, we use it. The app, its backend and its store presence are handled as a single piece of work, so nothing falls between teams.",
    ],
    scope: [
      { title: "App design", text: "Flows and screens designed for thumbs and small displays, tested on a prototype before development starts." },
      { title: "iOS and Android development", text: "A single cross-platform build with native behaviour where it matters, tested on a range of real devices." },
      { title: "Backend and APIs", text: "Accounts, data storage, admin panel and the server logic your app depends on, built and documented with it." },
      { title: "Payments and notifications", text: "In-app payments, push notifications, deep links and the third-party services your app needs." },
      { title: "Store submission", text: "Developer account setup, store listing, screenshots, privacy details and the review process on the App Store and Play Store." },
      { title: "Updates and monitoring", text: "Crash reporting, version updates and compatibility fixes as new phone versions are released." },
    ],
    process: [
      { title: "Scope", text: "We agree the first release, the platforms and the features that wait." },
      { title: "Design and prototype", text: "A clickable prototype you can hold on your phone before code is written." },
      { title: "Build and test", text: "Development in short cycles, with builds shared with you to test as we go." },
      { title: "Publish and support", text: "Store submission and launch, followed by monitoring and a maintenance plan." },
    ],
    fit: "Startups launching a first app, businesses wanting a customer or staff app alongside their website, and teams whose current app is slow or unreliable.",
    faqs: [
      { q: "Do I need separate apps for iOS and Android?", a: "Usually not. A cross-platform build serves both from one codebase, which keeps cost and upkeep lower." },
      { q: "Who publishes the app?", a: "We prepare and submit it, but the store accounts are registered in your name so the app belongs to you." },
      { q: "What happens after launch?", a: "We monitor crashes, fix issues and update the app for new OS versions under a maintenance plan." },
    ],
  },

  "ui-ux-design": {
    overview: [
      "Good design is less about how a product looks than about how easily someone gets what they came for. When people hesitate, misread a button or abandon a form, the cause is nearly always the design, not the user.",
      "Our process starts with the people who will use the product. We learn how they behave, sketch the simplest path through the task, then add visual design once the structure works. The result is an interface that feels considered and that developers can build exactly as designed.",
    ],
    scope: [
      { title: "Research and discovery", text: "Conversations with users and stakeholders, a review of competitors and a clear statement of what the product must help people do." },
      { title: "Journeys and information architecture", text: "How people move through the product, what is on each screen and how everything is named and organised." },
      { title: "Wireframes", text: "Low-detail layouts that settle structure and content before any styling decisions are made." },
      { title: "Visual design", text: "A consistent look covering type, colour, spacing and components, with light and dark modes where needed." },
      { title: "Prototype and testing", text: "A clickable prototype shown to real users, with changes made from what we observe." },
      { title: "Developer handoff", text: "Organised files, specifications and notes so the build matches the design." },
    ],
    process: [
      { title: "Learn", text: "Goals, users and constraints are gathered and written down." },
      { title: "Structure", text: "Flows and wireframes are drawn and reviewed with you." },
      { title: "Design", text: "Screens are designed in full and assembled into a prototype." },
      { title: "Test and hand over", text: "Usability testing, refinements and a handoff your developers can use." },
    ],
    fit: "Teams building a new product, businesses whose app or dashboard confuses users, and companies preparing a redesign before development begins.",
    faqs: [
      { q: "What is the difference between UI and UX?", a: "UX is how the product works and flows; UI is how it looks. We handle both so they support each other." },
      { q: "Do you test with real users?", a: "Yes. Even a handful of short sessions on a prototype shows problems that are expensive to find after launch." },
      { q: "Can you redesign an existing product?", a: "Yes. We audit what is there, keep what works and redesign what causes friction." },
    ],
  },

  "figma-design": {
    overview: [
      "A design file is only as useful as the person who has to build from it. Files with loose layers, one-off colours and unnamed frames slow developers down and produce a product that drifts from the design with every release.",
      "We organise Figma work as a system rather than a set of pictures. Colours, type and spacing are defined once as tokens, components are reusable with their variants, and screens use auto-layout so they respond to different sizes. Your team can then add new screens without starting from scratch and without breaking consistency.",
    ],
    scope: [
      { title: "Component library", text: "Buttons, inputs, cards, navigation and more, built with variants and states so each part is used the same way everywhere." },
      { title: "Design tokens", text: "Named colours, type scales, spacing and radii that map straight onto code." },
      { title: "Responsive screens", text: "Frames built with auto-layout and constraints, designed for mobile, tablet and desktop." },
      { title: "Prototypes", text: "Interactive flows and presentation boards for stakeholder reviews and user testing." },
      { title: "Documentation", text: "Usage notes and naming rules inside the file, so new designers and developers can pick it up without a call." },
    ],
    process: [
      { title: "Audit", text: "We review your existing designs or brand to find the patterns that repeat." },
      { title: "Foundations", text: "Tokens and core components are defined first and reviewed with you." },
      { title: "Screens", text: "Pages and flows are assembled from those components." },
      { title: "Handoff", text: "The file is cleaned, documented and shared with your developers." },
    ],
    fit: "Product teams with inconsistent designs, startups wanting a base they can grow on, and agencies who need clean Figma files built for development.",
    faqs: [
      { q: "Can you tidy a Figma file that already exists?", a: "Yes. We rebuild it as a clean system, keeping your look and fixing the structure behind it." },
      { q: "Will developers be able to work from it?", a: "That is the aim. Everything is named, organised and specified so it can be built without guesswork." },
      { q: "Do you build the design system from our brand guide?", a: "Yes. If a brand guide exists we follow it, and where it is silent we propose sensible rules and agree them with you." },
    ],
  },

  "frontend-development": {
    overview: [
      "The frontend is everything a visitor sees and touches. When it is built well nobody notices: pages appear quickly, layouts sit properly on every screen and buttons respond immediately. When it is built badly, people leave before the page finishes loading.",
      "We build interfaces in React and Next.js from your designs, and treat performance as part of the work rather than an afterthought. Components are reusable and written in TypeScript, so the code stays understandable when your team takes it over or the product grows.",
    ],
    scope: [
      { title: "Design-accurate builds", text: "Spacing, type and behaviour match the Figma file, including hover, focus and empty states that are easy to forget." },
      { title: "Responsive layouts", text: "Interfaces that work from small phones to wide monitors, tested on real devices and in the main browsers." },
      { title: "Component architecture", text: "A set of reusable, typed components so new pages are assembled quickly and stay consistent." },
      { title: "Animation and interaction", text: "Smooth transitions and scroll effects used with restraint, and switched off for people who prefer reduced motion." },
      { title: "Performance and accessibility", text: "Optimised images, lean scripts, keyboard navigation and screen reader support, checked against measured scores." },
      { title: "API integration", text: "Connecting the interface to your backend, with loading, error and empty states handled properly." },
    ],
    process: [
      { title: "Review the design", text: "We read the files, question anything unclear and agree how components will be structured." },
      { title: "Build the foundation", text: "Setup, shared components and layout come first." },
      { title: "Build the pages", text: "Screens are assembled and reviewed with you in a live preview." },
      { title: "Test and optimise", text: "Cross-browser and device testing, then performance and accessibility fixes." },
    ],
    fit: "Teams with designs ready to build, products whose interface feels slow or inconsistent, and companies that need a frontend developer without a full-time hire.",
    faqs: [
      { q: "Which technologies do you use?", a: "React, Next.js and TypeScript, with Tailwind or CSS modules for styling. We can work within your existing stack where there is one." },
      { q: "Can you work from designs made by someone else?", a: "Yes. We review them first and raise any gaps before development starts." },
      { q: "Do you check performance?", a: "Yes. We measure page speed and accessibility during the build and report the results at handover." },
    ],
  },

  "backend-development": {
    overview: [
      "The backend is the part nobody sees, and the part that matters most when something goes wrong. It stores your data, decides who is allowed to do what and keeps the frontend and any apps in step. A weak backend shows up as lost data, slow screens and security holes.",
      "We build the server side with Node.js and NestJS, on well-designed databases, with every endpoint documented as it is written. That documentation lets your frontend team, a mobile app or a future developer connect without having to ask us how it works.",
    ],
    scope: [
      { title: "API design and development", text: "Clear, consistent REST APIs with validation and sensible error messages, documented as they are built." },
      { title: "Database design", text: "Data structured to match your business, with migrations, indexing and backups so it stays correct and fast." },
      { title: "Authentication and permissions", text: "Secure login, sessions, roles and access rules, with passwords and tokens handled to current practice." },
      { title: "Payments and notifications", text: "Payment gateway integration, webhooks, emails, SMS and WhatsApp messages sent reliably in the background." },
      { title: "Background jobs", text: "Scheduled and queued tasks such as reports, reminders and imports that should not block a user's request." },
      { title: "Logging and security", text: "Error tracking, request logs, rate limiting and dependency checks so problems are visible and attacks harder." },
    ],
    process: [
      { title: "Model the data", text: "We agree what the system stores and how the pieces relate." },
      { title: "Design the API", text: "Endpoints are specified and shared with your frontend team." },
      { title: "Build and test", text: "Development with automated tests on the parts that matter most." },
      { title: "Deploy and monitor", text: "Release to production with logging and alerts in place." },
    ],
    fit: "Products that need a reliable server side, teams whose current backend is hard to change, and apps that need to connect to payments or other services.",
    faqs: [
      { q: "Can you work with our existing database?", a: "Usually. We review its structure first and recommend whether to keep it, adjust it or migrate carefully." },
      { q: "Will you document the API?", a: "Yes. Every endpoint is documented so other developers can use it without asking." },
      { q: "How do you handle security?", a: "Through secure authentication, permission checks, validated input, encrypted secrets and regular dependency updates." },
    ],
  },

  "devops": {
    overview: [
      "Many products run on a server someone set up once and nobody dares touch. Releases are manual, a bad update means an outage and nobody knows the system is down until a customer calls. DevOps replaces that fragility with a repeatable way to ship and a way to see problems early.",
      "We set up the hosting, the pipeline that tests and deploys each change, and the monitoring that tells you when something breaks. We also look at cost, because cloud bills tend to grow quietly, and a well-sized setup often costs noticeably less than an unmanaged one.",
    ],
    scope: [
      { title: "Cloud infrastructure", text: "Servers, databases and storage on AWS, Google Cloud, Vercel or your own machine, sized to your actual traffic." },
      { title: "CI/CD pipelines", text: "Every change is built, tested and deployed automatically, with a one-step rollback if something goes wrong." },
      { title: "Containers and environments", text: "Docker-based setups with separate development, staging and production environments." },
      { title: "Secrets and security", text: "Passwords and keys kept out of the code, access limited to who needs it, and basic hardening applied." },
      { title: "Monitoring and alerts", text: "Uptime checks, error tracking and alerts to the right person, so you hear about a problem before your customers do." },
      { title: "Backups and recovery", text: "Scheduled backups tested by restoring them, and a written plan for what to do if the worst happens." },
    ],
    process: [
      { title: "Review", text: "We look at how the product is hosted and released today." },
      { title: "Plan", text: "A target setup is agreed, with costs and the order of changes." },
      { title: "Implement", text: "Pipelines, environments and monitoring are built and tested." },
      { title: "Hand over", text: "A runbook and a walkthrough so your team can operate it." },
    ],
    fit: "Products that are released by hand, teams that have had unplanned downtime, and companies whose hosting bill keeps rising without explanation.",
    faqs: [
      { q: "Which cloud do you recommend?", a: "The one that fits your product and budget. We compare options with you rather than defaulting to one provider." },
      { q: "Can you move our existing app without downtime?", a: "In most cases yes. We plan the move in stages and switch over once the new setup has been tested." },
      { q: "Do you provide ongoing support?", a: "Yes. We can monitor the system and respond to alerts under a support plan, or leave it fully with your team." },
    ],
  },

  "seo-service": {
    overview: [
      "Search is one of the few channels where customers arrive already looking for what you sell. SEO is the work of making sure your website is the one they find, and it compounds: the effort of one month keeps paying off long after it is done.",
      "It also takes patience. Rankings move over months, not days, so we focus on the things that are within our control and that lead to enquiries rather than to impressive-looking graphs. Each month you get a plain report showing which pages are gaining ground and what that has meant for visits and enquiries.",
    ],
    scope: [
      { title: "Technical audit", text: "Speed, mobile usability, crawl errors, indexing, duplicate pages and structured data, with the fixes listed in order of impact." },
      { title: "Keyword research", text: "The words your customers really type, grouped by intent and matched to the pages that should rank for them." },
      { title: "On-page optimisation", text: "Titles, headings, descriptions, content and internal links improved page by page." },
      { title: "Content for search", text: "New pages and articles that answer the questions your buyers ask, written to be useful before they are written to rank." },
      { title: "Local SEO", text: "Google Business Profile, local listings, reviews and location pages for businesses that serve a specific area." },
      { title: "Link building and reporting", text: "Earning mentions from trustworthy sites, and a monthly report on rankings, visits and enquiries." },
    ],
    process: [
      { title: "Audit", text: "We find what is holding the site back and what competitors do better." },
      { title: "Plan", text: "Priorities and a content plan are agreed for the first three months." },
      { title: "Work", text: "Fixes, new content and links are delivered each month." },
      { title: "Report", text: "A clear monthly review and adjustments to the plan." },
    ],
    fit: "Businesses whose website brings few enquiries, local service providers who want to appear on maps and searches, and companies launching a new site that should be found from day one.",
    faqs: [
      { q: "How long before we see results?", a: "Usually a few months for noticeable movement. Technical fixes can help sooner, but we do not promise rankings by a date." },
      { q: "Do you guarantee the first position?", a: "No. Nobody can, and anyone who does is misleading you. We commit to the work and report openly on its effect." },
      { q: "Do I need to change my website?", a: "Sometimes. If the site has structural problems we tell you, and we can make the changes or guide your developer." },
    ],
  },

  "social-media-management": {
    overview: [
      "Social media is how many customers decide whether a business is real, active and worth trusting. The difficulty is not posting once but posting consistently, in a voice that sounds like you, and replying to people who show up.",
      "We run your channels like a small media team. A calendar is agreed a month ahead, so you always know what is going out. Photos, designs and short videos are produced for it, and replies and comments are handled in the same voice. Because we also have our own studio, the video content for your channels can be shot in-house.",
    ],
    scope: [
      { title: "Strategy and positioning", text: "Which platforms matter for your audience, what you will say on each and what you will leave alone." },
      { title: "Content calendar", text: "A monthly plan of posts, reels, stories and campaigns, approved by you before anything goes live." },
      { title: "Creative production", text: "Graphics, carousels, short-form videos and captions made to your brand, with studio shoots available." },
      { title: "Posting and scheduling", text: "Publishing at the right times on the right channels, with festivals and launches planned ahead." },
      { title: "Community management", text: "Replies to comments and messages in your voice, and flags to you when a customer needs a real answer." },
      { title: "Analytics", text: "A monthly report on reach, engagement, follower growth and which content is worth repeating." },
    ],
    process: [
      { title: "Onboard", text: "Brand, audience, competitors and past results are reviewed." },
      { title: "Plan", text: "A first month calendar and content style are agreed." },
      { title: "Produce and post", text: "Content is created, approved and published on schedule." },
      { title: "Review", text: "Results are reviewed monthly and the plan adjusted." },
    ],
    fit: "Businesses that post in bursts then go quiet, founders who do not have time to run their own channels, and brands that want video content without managing a shoot.",
    faqs: [
      { q: "Do I approve posts before they go out?", a: "Yes. The monthly calendar and creatives are shared for approval, and nothing is published without your go-ahead." },
      { q: "Which platforms do you cover?", a: "Instagram, Facebook, LinkedIn and YouTube mainly, chosen according to where your customers are." },
      { q: "Can you also run paid ads?", a: "Yes. Paid promotion is handled through our performance marketing service and tied to the same content." },
    ],
  },

  "performance-marketing": {
    overview: [
      "Paid advertising can bring customers within days, but it can also spend a month's budget with nothing to show for it. The difference is rarely the platform; it is whether the campaign is set up to measure results and whether someone adjusts it every week.",
      "We start by making sure every enquiry and sale can be traced back to the ad that produced it. Then we test audiences, creatives and landing pages in small steps, cut what does not work and put the budget behind what does. You see the cost of each lead and sale rather than only clicks and impressions.",
    ],
    scope: [
      { title: "Meta ads", text: "Facebook and Instagram campaigns for awareness, leads and sales, with audiences built from your customers and interests." },
      { title: "Google Search and YouTube", text: "Search ads that reach people already looking for you, and video campaigns that put your content in front of new audiences." },
      { title: "Creative and copy", text: "Ad images, videos and messages written for the placement, with several versions tested against each other." },
      { title: "Landing pages", text: "Focused pages built for one offer and one action, since the best ad fails if the page behind it does not convert." },
      { title: "Tracking and attribution", text: "Pixels, conversion events and call or WhatsApp tracking so every lead is counted and credited properly." },
      { title: "Optimisation and reporting", text: "Weekly changes to budget and targeting, and a monthly report on cost per lead, cost per sale and return." },
    ],
    process: [
      { title: "Set goals", text: "We agree what a lead or sale is worth and the cost you can afford." },
      { title: "Build", text: "Tracking, campaigns, creatives and landing pages are set up." },
      { title: "Test", text: "Audiences, messages and offers are tested in small budgets." },
      { title: "Scale", text: "Budget moves to what works, with weekly changes and a monthly report." },
    ],
    fit: "Businesses with an offer that already sells and want more volume, brands that tried ads and could not tell whether they worked, and launches that need quick visibility.",
    faqs: [
      { q: "What budget do I need?", a: "Enough to gather meaningful results. We suggest a starting figure after reviewing your market and goals." },
      { q: "Is the ad spend paid to you?", a: "No. Ad spend goes directly to the platforms from your own account, and our fee is separate." },
      { q: "How soon will leads arrive?", a: "Often within the first weeks, but the first month is about learning what works, and results usually improve after that." },
    ],
  },

  "email-marketing": {
    overview: [
      "Email remains one of the most reliable ways to bring customers back, because you own the list and are not at the mercy of an algorithm. It works best when the messages are relevant, well timed and not too frequent.",
      "We set up the list, the templates and the automations, then plan and send campaigns on a regular schedule. A welcome series meets new subscribers, reminders reach people who left something in their cart, and offers go to the customers most likely to want them. Every email is tested before it goes out, and lists are kept clean to protect your sender reputation.",
    ],
    scope: [
      { title: "List setup and cleaning", text: "Importing and tidying your contacts, removing invalid addresses and separating them by interest, purchase or stage." },
      { title: "Email design", text: "Templates that match your brand and read well on a phone, in light and dark modes." },
      { title: "Automated flows", text: "Welcome series, abandoned cart, post-purchase, re-engagement and birthday messages that send themselves." },
      { title: "Campaigns and newsletters", text: "Regular offers, launches and updates planned in a monthly calendar and written in your voice." },
      { title: "Deliverability", text: "Domain authentication, spam testing and list hygiene so your emails reach the inbox." },
      { title: "Reporting", text: "Opens, clicks, replies and revenue from email, with what we will change next." },
    ],
    process: [
      { title: "Audit", text: "Review of your list, past emails and tools." },
      { title: "Set up", text: "Domain authentication, templates and the first automations." },
      { title: "Send", text: "Monthly campaigns are written, tested and scheduled." },
      { title: "Improve", text: "Subject lines, timing and segments are tested and refined." },
    ],
    fit: "Online stores with abandoned carts, service businesses that want repeat customers, and brands with a list they rarely write to.",
    faqs: [
      { q: "Can you work with the list I already have?", a: "Yes, provided the contacts agreed to hear from you. We clean it before the first send." },
      { q: "Which email tool do you use?", a: "We work with the main platforms and recommend one that suits your list size and budget." },
      { q: "How often will you email my customers?", a: "As often as is useful and not more. Most brands do well with a steady monthly rhythm plus automated flows." },
    ],
  },

  "whatsapp-marketing": {
    overview: [
      "In India, WhatsApp is often the channel customers answer fastest. Messages are read within minutes, and many people prefer to ask a question there than to call. Used well it builds loyalty; used carelessly it feels like spam and gets you blocked.",
      "We set up the official WhatsApp Business API for your company, get your message templates approved and run campaigns only to customers who have agreed to hear from you. Messages are short, personal and useful, such as an order update, a reminder or an offer relevant to what someone bought, and replies reach a real person.",
    ],
    scope: [
      { title: "Business API setup", text: "Account verification, a business profile and the official number connection, so you send within WhatsApp's rules." },
      { title: "Message templates", text: "Approved templates for confirmations, reminders, offers and updates, written to read naturally." },
      { title: "Broadcasts", text: "Offers, launches and reminders sent to opted-in lists, grouped by interest so people get what is relevant." },
      { title: "Automation", text: "Welcome messages, away replies, catalogue links, order updates and click-to-chat buttons for your website and ads." },
      { title: "Opt-in and consent", text: "Simple ways for customers to say yes, and to stop, so your number stays in good standing." },
      { title: "Reports and replies", text: "Delivery and read rates, responses and conversions, with replies handled for you if you wish." },
    ],
    process: [
      { title: "Set up", text: "Business verification, number connection and template approval." },
      { title: "Build the list", text: "Opt-in collection from your site, store, ads and in-person contacts." },
      { title: "Launch", text: "First campaigns and automations go live to a small group first." },
      { title: "Refine", text: "Timing, wording and segments are adjusted from the delivery reports." },
    ],
    fit: "Stores sending order updates, clinics and service businesses that send appointment reminders, and brands that want to turn enquiries into repeat customers.",
    faqs: [
      { q: "Can I message anyone in my phone book?", a: "No. WhatsApp requires consent, and we only message people who agreed. That protects your number and your reputation." },
      { q: "Is the WhatsApp Business API free?", a: "The platform charges per conversation under its own pricing. We explain the costs during setup so there are no surprises." },
      { q: "Will you reply to customers?", a: "We can. Replies can be handled by us, by your team or routed between both." },
    ],
  },

  "content-marketing": {
    overview: [
      "Before a customer contacts you, they have usually searched, read and compared. Content marketing places useful answers in front of them at each of those moments, so that by the time they reach out, they already trust you.",
      "We begin with the questions your customers ask, taken from your sales calls, search data and competitors, and plan content around them. Each article, guide or case study has a clear job: to answer one question, to be found for one search and to point to the next step. Content is written by people who take the time to understand your field, and checked for accuracy before it is published.",
    ],
    scope: [
      { title: "Topic and keyword plan", text: "A map of the questions your buyers ask, matched to search demand and where they are in their decision." },
      { title: "Articles and guides", text: "In-depth pieces written in your voice, structured to be read and to rank." },
      { title: "Case studies", text: "Your best projects written up with the problem, the work and the result, which is often the content that closes sales." },
      { title: "Editing and fact-checking", text: "Every piece is reviewed for accuracy, clarity and tone before it reaches you." },
      { title: "Distribution", text: "Publishing on your site, then sharing through social media and email so the work reaches people." },
      { title: "Review and refresh", text: "Monthly check on what is read and what converts, and updating older pieces that are slipping." },
    ],
    process: [
      { title: "Research", text: "Customer questions, competitors and search data are gathered." },
      { title: "Plan", text: "A topic calendar for the quarter is agreed." },
      { title: "Write", text: "Drafts are produced, edited and approved by you." },
      { title: "Publish and measure", text: "Content goes live, is promoted and reviewed monthly." },
    ],
    fit: "Businesses with long buying decisions, companies that want search traffic without ads, and founders who know their field but lack time to write.",
    faqs: [
      { q: "Will it sound like us?", a: "Yes. We learn your tone from your existing material and conversations, and you approve before anything is published." },
      { q: "How often will content be published?", a: "It depends on the plan. We would rather publish fewer, better pieces than fill a calendar." },
      { q: "Do you write in Hindi too?", a: "Yes, where your audience reads Hindi. We plan language by platform and audience." },
    ],
  },

  "lead-generation": {
    overview: [
      "A lead is only valuable if it is the right person, reaches you quickly and is followed up. Many businesses collect plenty of enquiries and still struggle, because the leads are poor, or arrive in a spreadsheet and are called back three days later.",
      "We build the whole path, from the first ad to the closed sale. That includes the campaign that finds the audience, the landing page that converts, the form or chat that captures the details and the automation that sends the lead to the right person with a message already on its way. Tracking runs through every step, so we can tell you what a lead and a customer cost.",
    ],
    scope: [
      { title: "Campaigns", text: "Meta and Google campaigns aimed at the customers you actually want, with budgets and targeting adjusted from results." },
      { title: "Landing pages", text: "Fast, focused pages for each offer, with a clear form and proof that builds trust." },
      { title: "Lead capture", text: "Forms, calls, WhatsApp and instant forms, all feeding into one place." },
      { title: "CRM and follow-up automation", text: "Leads are assigned, acknowledged and reminded automatically, so nothing waits in an inbox." },
      { title: "Lead quality", text: "Qualifying questions and scoring so your team spends time on the people most likely to buy." },
      { title: "Testing and reporting", text: "A/B tests on pages and ads, and weekly reports showing cost per lead through to cost per customer." },
    ],
    process: [
      { title: "Define the lead", text: "We agree who a good lead is and what you can pay for one." },
      { title: "Build the funnel", text: "Campaigns, pages, forms and follow-up are set up and tested." },
      { title: "Run and test", text: "Traffic starts, and we compare versions of ads and pages." },
      { title: "Optimise", text: "Budget moves to the best performers and the funnel is tightened." },
    ],
    fit: "Service businesses, coaching and education brands, real estate and clinics, and any company that depends on enquiries to grow.",
    faqs: [
      { q: "What is the difference between this and performance marketing?", a: "Performance marketing is the paid advertising. Lead generation includes it and adds the landing pages, capture and follow-up that turn clicks into customers." },
      { q: "Can you connect to our CRM?", a: "Yes. We connect to the common CRMs, or set up a simple one if you do not have any." },
      { q: "Do you guarantee a number of leads?", a: "No, because that depends on market and offer. We set realistic targets after a review and report against them." },
    ],
  },

  "content-creation": {
    overview: [
      "People rarely remember a brand's ad but often remember a video that taught them something or made them laugh. Strong content takes more than a camera: it needs an idea, a script, good light and sound, a sharp edit and a plan for where it will be seen.",
      "We produce content for clients and for our own brands every week, so we know what holds attention on each platform and what is a waste of effort. Everything from the first idea to the final upload can be handled in one place, with the shoot taking place in our own studio in Greater Noida West.",
    ],
    scope: [
      { title: "Ideas and scripts", text: "Concepts built around your audience, with scripts and storyboards you approve before anyone picks up a camera." },
      { title: "Production", text: "Shoots in our studio with lighting, cameras, sound and, where needed, a teleprompter and crew." },
      { title: "Editing and finishing", text: "Cuts, captions, music, colour and sound mixed for each platform's format." },
      { title: "Founder and team content", text: "Podcast episodes, thought-leadership videos and short clips that put people from your company in front of the camera." },
      { title: "Distribution plan", text: "What is posted where and when, and how a single shoot becomes a month of posts." },
    ],
    process: [
      { title: "Brief", text: "We learn your audience, goals and the message to carry." },
      { title: "Pre-production", text: "Ideas, scripts and the shoot schedule are planned." },
      { title: "Shoot", text: "Recording in the studio with our crew." },
      { title: "Edit and release", text: "Post-production, approval and a plan for publishing." },
    ],
    fit: "Brands wanting regular video, founders who want to be visible but do not know where to start, and companies that need a content partner rather than separate vendors.",
    faqs: [
      { q: "Do I need to bring a script?", a: "No. We can write it with you, or work from your points and shape them into one." },
      { q: "Where are the shoots held?", a: "In our studio in Greater Noida West. Location shoots are possible by arrangement." },
      { q: "How much content comes from one shoot?", a: "A well-planned session can give a long-form video and a month of short clips, which is why we plan the edit before the shoot." },
    ],
  },

  "shooting": {
    overview: [
      "Good footage cannot be fully rescued in editing. Poor sound, flat lighting or a distracting background limit what any editor can do. The easiest way to a better result is to shoot it properly in the first place, in a space made for it.",
      "Our studio in Greater Noida West is built for recorded content. The room is acoustically treated, the lighting is controlled and there are several formats to choose from, each with its own set-up. You arrive with an idea or a script, and the crew takes care of cameras, sound and light, so you can focus on what you want to say.",
    ],
    scope: [
      { title: "Podcast Studio", text: "Multi-microphone audio recording in a treated room for up to four guests, with live monitoring and clean multi-track files." },
      { title: "VFX Podcast", text: "A video podcast against an LED backdrop with live motion graphics, shot on multiple 4K cameras." },
      { title: "Monologue Shoot", text: "A single speaker with a teleprompter, three-point lighting and multi-angle coverage, for talks, lessons and messages." },
      { title: "News Shoot", text: "A green screen, anchor desk and broadcast-style framing for news segments and corporate announcements." },
      { title: "Product Shoots", text: "Controlled lighting, backdrops and consistent colour for e-commerce, campaigns and launches." },
    ],
    process: [
      { title: "Choose a format", text: "We match your idea to the right studio set-up and suggest how long you need." },
      { title: "Prepare", text: "Script, props and guests are confirmed, and the room is set up before you arrive." },
      { title: "Record", text: "The crew runs cameras and sound while you focus on delivery." },
      { title: "Receive", text: "Footage and audio are delivered, with edited versions if you have booked editing." },
    ],
    fit: "Podcasters, founders and educators who need a professional space, and brands that want controlled, repeatable production for their campaigns.",
    faqs: [
      { q: "How do I book a session?", a: "Use the booking page or contact us. We confirm the date, the format and the number of hours." },
      { q: "Is a crew included?", a: "A crew is available on request, so you only have to show up. Tell us at booking what you need." },
      { q: "What do I get after the shoot?", a: "Raw files and, depending on the format, colour-graded cuts and audio masters. Same-day export can be arranged on request." },
    ],
  },

  "video-editing": {
    overview: [
      "A good edit decides whether people watch to the end. Pace, structure, sound and captions turn a long recording into something a viewer wants to finish, and one shoot can become many pieces of content when the editing is planned for it.",
      "We edit for the platform the video will live on. A podcast episode for YouTube is paced differently from a vertical clip for Instagram, and a brand film is different again. Footage from our studio comes with the advantage that the editor was often there on the day, but we also edit material shot elsewhere.",
    ],
    scope: [
      { title: "Long-form editing", text: "Podcasts, interviews, talks and brand films cut for pace, with clean audio and sensible structure." },
      { title: "Short-form content", text: "Reels, Shorts and vertical clips pulled from long recordings, with hooks and captions made for scrolling." },
      { title: "Motion graphics", text: "Titles, lower thirds, animated captions and simple explainer graphics in your brand style." },
      { title: "Sound design", text: "Noise reduction, levelling, music and effects so the audio sounds as good as the picture." },
      { title: "Colour grading", text: "Footage balanced and graded to a consistent look that matches your brand." },
      { title: "Thumbnails and delivery", text: "Thumbnails, exports for each platform and files organised so you can find them later." },
    ],
    process: [
      { title: "Brief", text: "Platform, length, tone and references are agreed." },
      { title: "First cut", text: "A rough edit is shared for your comments." },
      { title: "Revisions", text: "Changes are made, usually in one or two rounds." },
      { title: "Final delivery", text: "Final files, cut-downs and thumbnails are exported and sent." },
    ],
    fit: "Podcasters and creators who record more than they publish, brands that need a regular editor and anyone with footage sitting unused.",
    faqs: [
      { q: "Can you edit footage that was not shot in your studio?", a: "Yes. Send it over and we will tell you if anything in the footage will limit the result." },
      { q: "How many revisions are included?", a: "Normally two rounds. We agree this at the start so there are no surprises." },
      { q: "Can you turn one long video into many clips?", a: "Yes. This is the most common use. We choose the strongest moments and cut them for each platform." },
    ],
  },

  "consultancy": {
    overview: [
      "Many businesses spend money on marketing before they know what makes them different, who they are really speaking to or which channel will repay the effort. Consultancy exists to answer those questions first, so that what you spend afterwards goes in the right direction.",
      "We look at your brand, your content and your channels, talk to your team and your customers, and tell you plainly what is working and what is not. You leave with a clear position, a message that sounds like you and a ninety-day plan your own team can follow, whether or not you hire us to carry it out.",
    ],
    scope: [
      { title: "Brand and content audit", text: "A review of your website, social media, content and past campaigns, with honest notes on strengths and gaps." },
      { title: "Positioning and messaging", text: "What you stand for, who you serve and how to say it in a way that separates you from competitors." },
      { title: "Channel strategy", text: "Where to put your time and money, in order, based on your audience and resources." },
      { title: "Team workshops", text: "Sessions that teach your team to plan and produce content in line with the strategy." },
      { title: "Playbooks", text: "Simple written guides for tone, content formats and approval, so work stays consistent as the team changes." },
      { title: "Ninety-day roadmap", text: "A week-by-week plan with owners, priorities and the measures that tell you it is working." },
    ],
    process: [
      { title: "Listen", text: "Interviews with your team and a review of what exists today." },
      { title: "Diagnose", text: "A frank assessment of what to keep, change and stop." },
      { title: "Plan", text: "Strategy and roadmap are presented and discussed." },
      { title: "Follow up", text: "A review call after the first weeks to check progress and adjust." },
    ],
    fit: "Founders about to invest in marketing, teams whose efforts feel scattered, and brands entering a new market or launching a new offer.",
    faqs: [
      { q: "Do we have to hire you for execution?", a: "No. The roadmap is written so your own team or another agency can carry it out." },
      { q: "How long does it take?", a: "Usually a few weeks, depending on the size of the business and how much material there is to review." },
      { q: "Who will I be working with?", a: "A senior member of our team who stays with you from the first conversation to the final review." },
    ],
  },

  "digital-marketing": {
    overview: [
      "Digital marketing is not one activity but a set of connected ones. Search brings people who are looking, social media keeps you in view, email and WhatsApp bring customers back, and paid ads speed everything up. They work better when planned together than when bought separately from different vendors.",
      "We cover each of these under one roof, along with the shooting and editing that give them something worth sharing. You can begin with a single service and add others as results come in, or we can plan the combination for you, starting with where the effort is most likely to pay off.",
    ],
    scope: [
      { title: "Search and content", text: "SEO, content marketing and lead generation, so that people who are searching find you and choose you." },
      { title: "Social media", text: "Planning, producing and managing your channels, with video made in our own studio." },
      { title: "Email and WhatsApp", text: "Direct channels for offers, reminders and updates, with consent and clear reporting." },
      { title: "Paid advertising", text: "Performance campaigns on Meta, Google and YouTube, with every lead counted." },
      { title: "Production", text: "Shooting, editing and content creation from our Greater Noida West studio." },
    ],
    process: [
      { title: "Review", text: "We look at what you do now, your customers and your goals." },
      { title: "Choose the mix", text: "A plan with the channels that deserve your budget first." },
      { title: "Run", text: "Campaigns and content go out on a monthly calendar." },
      { title: "Report", text: "A monthly review of results and a plan for the next month." },
    ],
    fit: "Businesses that want one team accountable for their growth, rather than several vendors who do not talk to each other.",
    faqs: [
      { q: "Do I have to buy everything?", a: "No. Start with whichever service matters most and add others when you are ready." },
      { q: "How do I know where to begin?", a: "A short conversation with us is enough to point to the one or two channels most likely to help first." },
      { q: "Will I get regular reports?", a: "Yes. Every service comes with a monthly report in plain language." },
    ],
  },
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return D[slug];
}
