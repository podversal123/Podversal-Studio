'use client';

import { useEffect, useRef, useState } from 'react';
import { geoOrthographic, geoPath, geoGraticule, geoDistance } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';

/**
 * A wireframe globe on a canvas that flies in as the page scrolls:
 * world  →  India  →  Uttar Pradesh  →  Noida  →  the Podversal studio.
 *
 * With a mouse or trackpad, scrolling while the pointer is over the globe flies it in (and back
 * out); at either end the page scrolls on normally. On touch screens the page scroll itself drives
 * it, by where the globe sits in the viewport. Before it starts the globe turns slowly by itself. Country outlines come from
 * the bundled `world-atlas` package (no network call); that data has no state or city outlines,
 * so Uttar Pradesh and Noida are shown by labels and an ever finer grid, with India tinted.
 * The canvas only redraws while it is on screen.
 */

/** NX One, Tower 4, Greater Noida West: [longitude, latitude]. */
const STUDIO: [number, number] = [77.43, 28.6];
/** Degrees per second the world turns before the fly-in starts. */
const SPIN = 6;

/** Camera stops, evenly spaced along the scroll: centre [lon, lat] and zoom (1 = whole globe). */
const STOPS = [
  { name: 'World', lon: 0, lat: 12, k: 1 },
  { name: 'India', lon: 80, lat: 22.5, k: 2.8 },
  { name: 'Uttar Pradesh', lon: 80.9, lat: 26.8, k: 8 },
  { name: 'Noida', lon: 77.4, lat: 28.6, k: 26 },
  { name: 'Podversal Studio', lon: STUDIO[0], lat: STUDIO[1], k: 90 },
] as const;

/** Place names drawn on the map, each at the stop where it is the subject. */
const PLACES: { text: string; at: [number, number]; stop: number }[] = [
  { text: 'INDIA', at: [79, 22], stop: 1 },
  { text: 'UTTAR PRADESH', at: [80.4, 27], stop: 2 },
  { text: 'NOIDA', at: [77.2, 28.35], stop: 3 },
];
const INDIA_ID = '356'; // ISO numeric code in world-atlas

type Land = ReturnType<typeof feature>;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const GRID_STEPS = [10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05];

export default function StudioGlobe({
  label = 'Podversal Studio',
  className = '',
  onStage,
  rewindKey = 0,
}: {
  label?: string;
  className?: string;
  /** Called with 0 (world) .. 4 (the studio) whenever the fly-in moves to another stop. */
  onStage?: (stage: number) => void;
  /** Change this number to pull the camera back a little from the studio. */
  rewindKey?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const wheelRef = useRef<{ set: (p: number) => void } | null>(null);
  const onStageRef = useRef(onStage);
  onStageRef.current = onStage;

  useEffect(() => {
    onStageRef.current?.(stage);
  }, [stage]);

  useEffect(() => {
    if (rewindKey) wheelRef.current?.set(0.7);
  }, [rewindKey]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const frame = host?.parentElement; // the visible window onto the globe
    if (!host || !canvas || !frame) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const fontFamily = getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif';

    let land: Land | null = null;
    let size = 0;
    let view = 0; // height of the visible window
    let raf = 0;
    let visible = false;
    let last = 0;
    let time = 0;
    let spinLon = STUDIO[0] + 40;
    let prog = 0; // smoothed progress, 0..1
    let wheelP = 0; // progress set by scrolling over the globe (mouse / trackpad)
    wheelRef.current = { set: (p) => { wheelP = p; wake(); } };
    const fine = window.matchMedia?.("(pointer: fine)").matches ?? true;
    let shownStage = 0;
    let alive = true;

    import('world-atlas/countries-110m.json').then((m) => {
      if (!alive) return;
      const topo = (m.default ?? m) as unknown as Topology & { objects: { countries: GeometryCollection } };
      land = feature(topo, topo.objects.countries);
      draw();
    });

    const resize = () => {
      const w = host.clientWidth;
      if (!w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = w;
      view = frame.clientHeight || w / 2;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = w + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    /** Scroll progress from where the globe sits: 0 while it is still low on the screen, 1 near the top. */
    const target = () => {
      if (fine) return wheelP;
      const r = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * 0.72;
      const to = Math.max(80, vh * 0.12);
      return clamp((from - r.top) / (from - to));
    };

    /** Where the camera is for progress p: centre, zoom. */
    const camera = (p: number) => {
      const seg = Math.min(STOPS.length - 2, Math.floor(p * (STOPS.length - 1)));
      const t = smooth(p * (STOPS.length - 1) - seg);
      const a = seg === 0 ? { ...STOPS[0], lon: spinLon } : STOPS[seg];
      const b = STOPS[seg + 1];
      const dLon = ((b.lon - a.lon + 540) % 360) - 180; // shortest way round
      return {
        lon: a.lon + dLon * t,
        lat: a.lat + (b.lat - a.lat) * t,
        k: Math.exp(Math.log(a.k) + (Math.log(b.k) - Math.log(a.k)) * t),
      };
    };

    function draw() {
      if (!size) return;
      const cam = camera(prog);
      const zoomT = clamp(Math.log(cam.k) / Math.log(STOPS[1].k));
      const cy = size / 2 + (view / 2 - size / 2) * zoomT; // slide the target into the middle of the window
      const R = size * 0.46 * cam.k;
      const proj = geoOrthographic()
        .scale(R)
        .translate([size / 2, cy])
        .rotate([-cam.lon, -cam.lat])
        .clipAngle(90)
        .clipExtent([[-4, -4], [size + 4, size + 4]])
        .precision(0.5);
      const path = geoPath(proj, ctx);

      ctx.clearRect(0, 0, size, size);
      ctx.lineJoin = 'round';

      // faint body of the globe
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.fillStyle = 'rgba(255,255,255,0.025)';
      ctx.fill();

      // grid, finer the closer we are, and only around what is on screen
      const half = Math.min(90, 64 / cam.k + 2);
      const step = GRID_STEPS.find((s) => (half * 2) / s >= 6) ?? GRID_STEPS[GRID_STEPS.length - 1];
      const grid = geoGraticule()
        .step([step, step])
        .extent([
          [cam.lon - half * 2, Math.max(-90, cam.lat - half)],
          [cam.lon + half * 2, Math.min(90, cam.lat + half)],
        ]);
      ctx.beginPath();
      path(grid());
      ctx.strokeStyle = `rgba(255,255,255,${cam.k > 6 ? 0.1 : 0.07})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (land && 'features' in land) {
        // India, lightly tinted so it reads as the subject
        const india = land.features.find((f) => String(f.id) === INDIA_ID);
        if (india) {
          ctx.beginPath();
          path(india as unknown as GeoPermissibleObjects);
          ctx.fillStyle = `rgba(229,49,42,${0.05 + 0.1 * clamp(1 - Math.abs(prog - 0.25) / 0.25)})`;
          ctx.fill();
        }
        // country outlines
        ctx.beginPath();
        for (const f of land.features) path(f as unknown as GeoPermissibleObjects);
        ctx.strokeStyle = 'rgba(255,255,255,0.36)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // rim (only while the edge of the globe is still in view)
      if (cam.k < 6) {
        ctx.beginPath();
        path({ type: 'Sphere' });
        ctx.strokeStyle = 'rgba(255,255,255,0.5)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      const facing = (pt: [number, number]) => geoDistance([cam.lon, cam.lat], pt) < Math.PI / 2 - 0.06;
      const fs = Math.max(10, Math.min(13, size / 40));

      // place names, each fading in around its own stop
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.font = `600 ${fs}px ${fontFamily}`;
      for (const pl of PLACES) {
        const a = clamp(1 - Math.abs(prog - pl.stop / (STOPS.length - 1)) / 0.2);
        if (a <= 0.02 || !facing(pl.at)) continue;
        const q = proj(pl.at);
        if (!q) continue;
        ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`;
        ctx.fillText(pl.text.split('').join(' '), q[0], q[1]);
      }

      // the studio pin
      const p = facing(STUDIO) ? proj(STUDIO) : null;
      if (p) {
        const phase = reduced ? 0 : (time * 0.7) % 1;
        const grow = 1 + clamp(Math.log(cam.k) / 6) * 0.9;
        ctx.beginPath();
        ctx.arc(p[0], p[1], (5 + phase * 16) * grow, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229,49,42,${(1 - phase) * 0.7})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p[0], p[1], 4.5 * grow, 0, Math.PI * 2);
        ctx.fillStyle = '#E5312A';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#fff';
        ctx.stroke();

        // the name appears once we have come all the way in
        const a = clamp((prog - 0.8) / 0.12);
        if (a > 0.02 || cam.k < 2) {
          ctx.font = `600 ${fs + 1}px ${fontFamily}`;
          const w = ctx.measureText(label).width;
          const onLeft = p[0] + 14 + w > size - 6;
          ctx.textAlign = onLeft ? 'right' : 'left';
          ctx.fillStyle = `rgba(255,255,255,${cam.k < 2 ? 0.92 : 0.95 * a})`;
          ctx.fillText(label, p[0] + (onLeft ? -14 : 14) * grow * 0.8, p[1] - 1);
        }
      }
    }

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      time += dt;
      const goal = target();
      prog = reduced ? goal : prog + (goal - prog) * (1 - Math.exp(-dt * 6));
      if (!reduced && prog < 0.08) spinLon -= SPIN * dt * (1 - prog / 0.08);

      // which place the breadcrumb should light up
      let s = 0;
      for (let i = 1; i < STOPS.length; i++) if (prog >= (i - 0.55) / (STOPS.length - 1)) s = i;
      if (s !== shownStage) {
        shownStage = s;
        setStage(s);
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(frame);

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      // at either end the page scrolls on as normal
      if ((dy > 0 && wheelP >= 1) || (dy < 0 && wheelP <= 0)) return;
      e.preventDefault();
      wheelP = clamp(wheelP + dy / 700);
      wake();
    };
    if (fine) frame.addEventListener("wheel", onWheel, { passive: false });

    prog = target();
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      frame.removeEventListener("wheel", onWheel);
    };
  }, [label]);

  return (
    <div ref={hostRef} className={'relative w-full ' + className}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Globe that zooms from the world to India, Uttar Pradesh, Noida and the Podversal Studio in Greater Noida West"
        className="block"
      />
    </div>
  );
}
