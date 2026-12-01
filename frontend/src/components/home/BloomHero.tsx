"use client";

import { useEffect, useRef } from "react";
import LycorisSpecimen, { type LycorisItem } from "@/components/ui/lycoris-specimen";
import { MARKETING_SERVICES, TECH_SERVICES } from "@/lib/catalog";

const BONE = "#d9d1bf";

const toItems = (list: typeof TECH_SERVICES): LycorisItem[] =>
  list.map((s) => ({ title: s.title, text: s.tagline, href: `/services/${s.slug}` }));

export default function BloomHero() {
  const wrap = useRef<HTMLDivElement>(null);

  // the site navbar sits on the dark stage in the same bone colour as the type,
  // and returns to normal once the stage has scrolled away
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const r = wrap.current?.getBoundingClientRect();
      const nav = document.querySelector("nav")?.getBoundingClientRect().height ?? 80;
      root.dataset.hero = r && r.bottom > nav + 8 ? "on" : "off";
    };
    root.style.setProperty("--nav-fg", BONE);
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
      <LycorisSpecimen
        name="Podversal"
        kind="Tech & Marketing"
        badge="Studio"
        byline="Built in"
        studio="Greater Noida West"
        year="2026"
        description="Podversal is a tech and digital marketing team. We design and build websites and apps, then run the content, social and lead engines that make them grow."
        specs={[
          "Websites & web apps",
          "UI/UX & Figma design",
          "iOS & Android apps",
          "Shooting & editing",
          "Social media management",
          "Lead generation & consultancy",
        ]}
        coverTag={["Tech", "Content", "Growth"]}
        colophon={[
          ["Podversal", "Studio"],
          ["Tech &", "Digital marketing"],
          ["Designed by", "Podversal"],
          ["2026", "Portfolio"],
        ]}
        crownNote="Shooting & editing"
        groups={[
          { label: "Tech", items: toItems(TECH_SERVICES) },
          { label: "Digital marketing", items: toItems(MARKETING_SERVICES) },
        ]}
        specimenFoot="Ten services · one team · Greater Noida West"
        hint="Hover a service"
        words={["Build", "Create", "Grow"]}
        tagline={[
          { text: "Ideas" },
          { text: "become", small: true },
          { text: "brands" },
          { text: "that grow", small: true },
        ]}
        bloomNote="Podversal — tech and digital marketing"
        ligatureKicker="Ready when you are"
        ligatureWord="Let’s talk"
        ligatureHref="/contact"
        facts={[
          ["Phone", "+91 78278 82058"],
          ["Email", "Podversalstudio@gmail.com"],
          ["Studio", "Greater Noida West"],
        ]}
        multilingual="Tech·Content·Growth"
        links={[
          { label: "START A PROJECT →", href: "/contact" },
          { label: "STUDIO PRICING →", href: "/pricing" },
        ]}
        nav={["Intro", "Crown", "Services", "Craft", "Growth", "Contact"]}
        wordSize="min(15.5cqw, 30cqh)"
        finaleScale={0.62}
        fontFamily="var(--font-display), Georgia, serif"
        fontHref={null}
        ink="#0c0b0a"
        bone={BONE}
        crimson="#E5312A"
        model="props"
        editable={false}
      />
    </div>
  );
}
