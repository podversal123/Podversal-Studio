"use client";

import { useEffect, useRef } from "react";
import HelixRibbonHero, { type HelixCategory, type HelixProject } from "@/components/ui/helix-ribbon-hero";
import SilkBanner from "@/components/ui/silk-banner";
import { ALL_CATALOG_PAGES, CATALOG_BY_SLUG, IT_SERVICES, MARKETING_SERVICES, SPIRAL_SLUGS } from "@/lib/catalog";

const RED = "#E5312A";
const CREAM = "#f7f3ee";

const card = (s: (typeof ALL_CATALOG_PAGES)[number]): HelixProject => ({
  src: `/services/${s.slug}.webp`,
  title: s.title,
  href: `/services/${s.slug}`,
});

// a few of the main ones ride the spiral (and, on a phone, the stack) ...
const SPIRAL: HelixProject[] = SPIRAL_SLUGS.map((slug) => card(CATALOG_BY_SLUG[slug]));

// ... and then one card per category, with its services as slim rows. Consultancy is left out for now.
const row = (s: (typeof ALL_CATALOG_PAGES)[number]) => ({ title: s.title, href: `/services/${s.slug}` });
const CATEGORIES: HelixCategory[] = [
  {
    label: "IT Services",
    blurb: "Software, websites, apps and design, built by one team.",
    tone: "dark",
    items: IT_SERVICES.map(row),
  },
  {
    label: "Digital Marketing",
    blurb: "Search, social, ads, content and our own studio.",
    tone: "light",
    items: MARKETING_SERVICES.map(row),
  },
];

export default function HomeHero() {
  const wrap = useRef<HTMLDivElement>(null);

  // the site navbar sits on the red field in cream, then returns to normal when the hero is behind us
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const r = wrap.current?.getBoundingClientRect();
      const nav = document.querySelector("nav")?.getBoundingClientRect().height ?? 80;
      root.dataset.hero = r && r.bottom > nav + 8 ? "on" : "off";
    };
    root.style.setProperty("--nav-fg", CREAM);
    root.dataset.tone = "light";
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
      delete root.dataset.hero;
      delete root.dataset.tone;
      root.style.removeProperty("--nav-fg");
    };
  }, []);

  return (
    <div ref={wrap}>
      <SilkBanner
        lines={["Websites, apps", "and content", "that grow brands"]}
        subtitle="Podversal is a tech and digital marketing team in Greater Noida West. We design and build websites and mobile apps, then run the shooting, editing, social media and lead generation that bring them customers. One team, so design, build and growth stay connected."
        primary={{ label: "Start a project", href: "/contact" }}
        secondary={{ label: "See all services", href: "#services" }}
      />
      <div id="services" />
      <HelixRibbonHero
        hideNav
        screens={2.1}
        screensMobile={5}
        greeting="What we do,"
        name="end to end"
        projects={SPIRAL}
        categories={CATEGORIES}
        count=""
        bio="From the software and apps that carry your brand to the content and campaigns that bring people to them, one team takes care of every step. IT services, digital marketing and consultancy, all under one roof in Greater Noida West. Scroll to see how each one works."
        scrollHint=""
        background="#0b0b0c"
        foreground={CREAM}
      />
    </div>
  );
}
