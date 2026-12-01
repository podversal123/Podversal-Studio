"use client";

import Link from "next/link";
import TubesCursor from "@/components/ui/tubes-cursor";

export default function TubesCta() {
  return (
    <TubesCursor className="h-[70vh] min-h-[480px]">
      <div className="h-full flex flex-col items-center justify-center text-center px-6 select-none">
        <p className="text-sm font-medium text-[#f7f3ee]/70 mb-4">Tech and digital marketing, one team</p>
        <h2
          className="text-[#f7f3ee] leading-[1.04] text-[clamp(34px,5.6vw,84px)] [text-shadow:0_0_24px_rgba(0,0,0,0.6)]"
        >
          Let&apos;s build
          <br />
          something
        </h2>
        <Link
          href="/contact"
          onClick={(e) => e.stopPropagation()}
          className="mt-8 inline-flex items-center px-6 h-12 rounded-lg bg-[#D42B25] hover:bg-[#bd251f] text-white text-sm font-medium transition-colors"
        >
          Start a project
        </Link>
        <p className="mt-6 text-xs text-[#f7f3ee]/60">Move your cursor · click to change the colours</p>
      </div>
    </TubesCursor>
  );
}
