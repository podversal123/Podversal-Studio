"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import TeamLanyardRail from "@/components/ui/team-lanyard-rail";
import { TEAM } from "@/lib/team";

/** Desktop rows (5, 4, 4). Smaller screens get one row to swipe through. */
const ROWS = [TEAM.slice(0, 5), TEAM.slice(5, 9), TEAM.slice(9)];

function TeamWall() {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null); // row with a highlighted card

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setDesktop(media.matches);
      setOpen(null);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (desktop === null) return <div className="min-h-[600px]" />;
  const rows = desktop ? ROWS : [TEAM];

  return (
    <>
      {rows.map((members, row) => (
        <TeamLanyardRail
          key={`${rows.length}-${row}`}
          items={members}
          aria-label="Our team"
          onActiveChange={(index) => setOpen((now) => (index !== null ? row : now === row ? null : now))}
          // highlighting someone hides everyone else, the other rows included
          className={`mt-1 lg:mt-4 transition-opacity duration-300 ${open !== null && open !== row ? "opacity-0" : ""}`}
        />
      ))}
    </>
  );
}

export default function TeamPage() {
  return (
    <div className="team-theme dark min-h-screen bg-[#111111]">
      <Navbar />
      <main className="pt-[68px] sm:pt-[80px]">
        <div className="site-wrap pb-6 pt-1 sm:pb-24 sm:pt-10">
          <h1 className="text-center text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-5xl">Our Team</h1>
          <p className="mx-auto mt-1.5 max-w-xl sm:mt-4 text-balance text-center text-sm leading-relaxed text-white/60 sm:text-base">
            The people behind Podversal Studio.
          </p>
          <TeamWall />
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
