"use client";

import { useCallback, useEffect, useState } from "react";
import InviteLetter from "./InviteLetter";
import StageDecor, { FP_NOSCRIPT, FP_STYLES } from "./StageDecor";

type Phase = "pending" | "closed" | "opening" | "open";

// Timeline (all in one place so the pace is easy to change):
//   closed curtain, "Podversal presents" ........ AUTO_OPEN_MS (it opens by itself; a tap skips the wait)
//   curtain parts ............................... OPEN_MS seconds
//   letter fades up behind it ................... LETTER_DELAY + LETTER_MS seconds into the opening
//   one sweep of light across the card .......... SHEEN_DELAY seconds into the opening
//   card stays on screen, then the website opens  HOLD_MS after the curtain is fully open
// The motion itself lives in CSS (see StageDecor.tsx) so it stays smooth even while
// the page is busy; this component only moves between phases.
const AUTO_OPEN_MS = 0;
const OPEN_MS = 1.2;
const LETTER_DELAY = 0.3;
const LETTER_MS = 0.9;
const SHEEN_DELAY = 0.1;
const HOLD_MS = 500;

// onDone is called when the intro has finished and the website should show.
export default function CurtainHero({ onDone }: { onDone: () => void }) {
  // A fresh load always starts as "pending" (the server renders that too, so the HTML
  // matches), then moves to "closed" once scripts are running.
  const [phase, setPhase] = useState<Phase>("pending");

  useEffect(() => {
    // Visitors who ask their device for less motion skip the intro.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) onDone();
    else setPhase("opening"); // no waiting on a closed curtain: it starts parting at once
  }, [onDone]);

  const open = useCallback(() => {
    setPhase((p) => (p === "closed" ? "opening" : p));
  }, []);

  // Auto-open so the page never waits on a tap (a tap just makes it sooner).
  useEffect(() => {
    if (phase !== "closed") return;
    const t = setTimeout(open, AUTO_OPEN_MS);
    return () => clearTimeout(t);
  }, [phase, open]);

  const finish = useCallback(() => setPhase("open"), []);

  // Safety net: the curtain can never get stuck. Normally the end of the CSS
  // animation calls finish(); if that event were ever missed, this timer does it.
  useEffect(() => {
    if (phase !== "opening") return;
    const t = setTimeout(finish, OPEN_MS * 1000 + 250);
    return () => clearTimeout(t);
  }, [phase, finish]);

  // Curtain fully open and the card has been seen: hand over to the website.
  useEffect(() => {
    if (phase !== "open") return;
    const t = setTimeout(onDone, HOLD_MS);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  const curtainsUp = phase === "closed" || phase === "pending";

  return (
    <section
      className="fp-root fixed inset-0 z-[100] isolate flex w-full flex-col items-center justify-center overflow-hidden bg-[#1f0406] px-4 py-8"
      data-phase={phase}
      aria-label="Invitation"
      style={
        {
          fontFamily: "var(--font-newsreader), Georgia, serif",
          "--fp-open": `${OPEN_MS}s`,
          "--fp-letter-ms": `${LETTER_MS}s`,
          "--fp-letter-delay": `${LETTER_DELAY}s`,
          "--fp-sheen-delay": `${SHEEN_DELAY}s`,
        } as React.CSSProperties
      }
    >
      <style dangerouslySetInnerHTML={{ __html: FP_STYLES }} />
      <noscript dangerouslySetInnerHTML={{ __html: FP_NOSCRIPT }} />

      {/* Stage light */}
      <div
        aria-hidden
        className="fp-light pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 38%, rgba(250,245,220,.2), rgba(250,245,220,0) 70%), radial-gradient(ellipse 120% 90% at 50% 120%, rgba(137,23,26,.55), rgba(0,0,0,0) 60%)",
        }}
      />

      <StageDecor />

      {/* The invitation */}
      <div className="fp-letter fp-letter-w relative z-10">
        <div className="fp-float relative shadow-[0_28px_60px_-18px_rgba(0,0,0,.7)]">
          <InviteLetter className="block h-auto w-full" />
          {/* A single sweep of light across the card once it has landed */}
          <div aria-hidden className="fp-sheen pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="fp-sheen-bar absolute inset-y-0 w-[55%]"
              style={{
                background:
                  "linear-gradient(105deg, rgba(255,250,235,0) 0%, rgba(255,250,235,.32) 50%, rgba(255,250,235,0) 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Curtains */}
      {(curtainsUp || phase === "opening") && (
        <div
          className="fp-curtains absolute inset-0 z-30"
          onClick={open}
          aria-hidden={phase === "opening"}
        >
          <div className="fp-panel fp-panel-l">
            <div className="fp-fabric" />
          </div>
          <div
            className="fp-panel fp-panel-r"
            onAnimationEnd={(e) => {
              // the right panel starts last, so its end means the curtain is fully open
              if (e.target === e.currentTarget && e.animationName === "fp-part") finish();
            }}
          >
            <div className="fp-fabric" />
          </div>

          {/* Closed-curtain message */}
          <div className="fp-closed absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="text-[clamp(1.6rem,6vw,2.6rem)] italic leading-tight text-[#faf5dc] [text-shadow:0_2px_18px_rgba(0,0,0,.55)]">
              Podversal presents
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
