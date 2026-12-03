"use client";

import { useEffect, useRef } from "react";
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
import SilkBanner from "@/components/ui/silk-banner";
import { MARKETING_SERVICES, TECH_SERVICES } from "@/lib/catalog";

const RED = "#E5312A";
const CREAM = "#f7f3ee";

// every service, tech first: they ride the ribbon and then land in the grid
const SERVICES: HelixProject[] = [...TECH_SERVICES, ...MARKETING_SERVICES].map((s) => ({
  src: `/services/${s.slug}.webp`,
  title: s.title,
  href: `/services/${s.slug}`,
}));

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
        screens={4}
        greeting="What we do,"
        name="end to end"
        projects={SERVICES}
        count=""
        bio="From the website and app that carry your brand to the shoot, the edit and the campaign that bring people to it, one team takes care of every step. Design and build on the tech side; shooting, editing, social media, lead generation and strategy on the marketing side. Scroll to see how each one works."
        scrollHint=""
        background="#0b0b0c"
        foreground={CREAM}
      />
    </div>
  );
}
