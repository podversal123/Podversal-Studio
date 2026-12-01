"use client"

import * as React from "react"

export type TunnelItem = {
  /** Image, shown portrait. */
  src: string
  /** Small label on the card. */
  title: string
}

export interface TunnelGalleryProps {
  items: TunnelItem[]
  /** The few words held at the centre, between the two stacks. */
  title?: string
  /** A line at the bottom of the stage. */
  caption?: string
  foreground?: string
  /** Stage height; must be a definite length. */
  height?: string
  className?: string
}

/**
 * Two fanned stacks of cards in real 3D. On each side the cards sit one behind another in
 * depth, each turned a little toward the centre: the nearest is large and cut by the edge of
 * the screen, the ones behind it shrink quickly toward the middle. Slowly the whole stack
 * moves toward you; the near card slides off the side and a new one appears at the back.
 * The arrows step it forward or back and the pointer tilts the scene a few degrees.
 * The stage is transparent, so whatever sits behind the section shows through.
 */

const N = 7 // cards per side
const TURN = 26 // degrees each card is turned toward the centre

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const CSS = `
.tg-root{position:relative;width:100%;overflow:hidden;color:var(--tg-fg);font-family:inherit;isolation:isolate}
.tg-view{position:absolute;inset:0}
.tg-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.tg-card{position:absolute;left:0;top:0;overflow:hidden;background:#1a1816;backface-visibility:hidden;will-change:transform,opacity}
.tg-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;max-width:none}
.tg-tag{position:absolute;left:0;bottom:0;padding:10px 12px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.1;color:#f7f3ee;text-shadow:0 1px 8px rgba(0,0,0,.75)}
.tg-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;text-align:center;pointer-events:none;white-space:nowrap}
.tg-title{margin:0;font-family:inherit !important;font-weight:600 !important;letter-spacing:-0.01em !important;font-size:clamp(18px,1.9vw,28px);line-height:1.1}
.tg-foot{position:absolute;left:0;right:0;bottom:clamp(18px,4vh,40px);z-index:5;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;pointer-events:none;font-size:clamp(10px,.85vw,12px);opacity:.55}
.tg-arrow{position:absolute;top:50%;z-index:6;width:40px;height:40px;margin-top:-20px;display:grid;place-items:center;border-radius:50%;border:0;background:transparent;color:var(--tg-fg);opacity:.55;cursor:pointer;transition:opacity .2s,background-color .2s}
.tg-arrow:hover{opacity:1;background:rgba(247,243,238,.1)}
.tg-arrow.l{left:clamp(8px,1.6vw,24px)}
.tg-arrow.r{right:clamp(8px,1.6vw,24px)}
@media (max-width:719px){
  .tg-center{top:clamp(28px,7vh,56px);transform:translate(-50%,0)}
  .tg-title{font-size:clamp(22px,6.4vw,30px)}
  .tg-arrow{top:auto;bottom:clamp(16px,4vh,32px);margin-top:0;width:44px;height:44px;opacity:.8;background:rgba(247,243,238,.1)}
  .tg-arrow.l{left:calc(50% - 56px)}
  .tg-arrow.r{right:calc(50% - 56px)}
  .tg-tag{font-size:10px;padding:8px 10px}
  .tg-foot{bottom:clamp(76px,11vh,100px);padding:0 24px}
}
`

export default function TunnelGallery({
  items,
  title = "",
  caption = "",
  foreground = "#f7f3ee",
  height = "100svh",
  className,
}: TunnelGalleryProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const viewRef = React.useRef<HTMLDivElement | null>(null)
  const sceneRef = React.useRef<HTMLDivElement | null>(null)
  const stepRef = React.useRef<(dir: number) => void>(() => {})

  React.useEffect(() => {
    const root = rootRef.current
    const view = viewRef.current
    const scene = sceneRef.current
    if (!root || !view || !scene || !items.length) return
    const cards = Array.from(scene.querySelectorAll<HTMLDivElement>(".tg-card"))
    const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const L = { W: 0, H: 0, persp: 0, x0: 0, cw: 0, ch: 0, spacing: 0, range: 0, zFar: 0, zNear: 0 }
    const layout = () => {
      const W = root.clientWidth
      const H = root.clientHeight
      if (!W || !H) return
      const mobile = W < 720
      L.W = W
      L.H = H
      L.persp = Math.max(800, Math.min(W * 0.95, H * 1.5))
      view.style.perspective = L.persp + "px"
      L.zNear = L.persp * 0.62
      L.zFar = -L.persp * 3.0
      L.range = L.zNear - L.zFar
      L.spacing = L.range / N
      L.ch = H * (mobile ? 0.34 : 0.5)
      L.cw = L.ch * 0.72
      L.x0 = W * (mobile ? 0.34 : 0.27)
      cards.forEach((c) => {
        c.style.width = L.cw + "px"
        c.style.height = L.ch + "px"
        c.style.marginLeft = -L.cw / 2 + "px"
        c.style.marginTop = -L.ch / 2 + "px"
      })
    }

    let off = 0
    let target = 0
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    const draw = () => {
      if (!L.W) return
      for (let k = 0; k < cards.length; k++) {
        const side = k < N ? -1 : 1
        const i = k % N
        const phase = (i * L.spacing + (side > 0 ? L.spacing / 2 : 0) + off) % L.range
        const z = L.zFar + (phase < 0 ? phase + L.range : phase)
        const el = cards[k]
        if (z > L.zNear) {
          if (el.style.visibility !== "hidden") el.style.visibility = "hidden"
          continue
        }
        el.style.visibility = "visible"
        const far = smooth(L.zFar + L.persp * 0.45, L.zFar + L.persp * 1.15, z)
        const near = 1 - smooth(L.persp * 0.4, L.zNear, z)
        el.style.opacity = String(far * near)
        el.style.transform = "translate3d(" + side * L.x0 + "px,0px," + z.toFixed(1) + "px) rotateY(" + -side * TURN + "deg)"
      }
      scene.style.transform = "rotateX(" + (-py * 1.2).toFixed(2) + "deg) rotateY(" + (px * 2).toFixed(2) + "deg)"
    }

    stepRef.current = (dir: number) => {
      target += dir * L.spacing
    }

    let raf = 0
    let visible = true
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (!reduced) target += (L.persp * 0.2 * dt) / 1000
      off += (target - off) * (1 - Math.exp(-dt / 260))
      px += (tx - px) * (1 - Math.exp(-dt / 180))
      py += (ty - py) * (1 - Math.exp(-dt / 180))
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const onMove = (e: PointerEvent) => {
      if (reduced) return
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    const ro = new ResizeObserver(() => {
      layout()
      draw()
    })
    ro.observe(root)
    layout()
    draw()
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
    }
  }, [items.length])

  // the right stack starts three images further on, so the two sides never mirror each other
  const cardItems = Array.from({ length: N * 2 }, (_, k) => items[(k < N ? k : k - N + 3) % items.length])

  return (
    <section
      ref={rootRef}
      className={"tg-root" + (className ? " " + className : "")}
      style={{ height, ["--tg-fg" as string]: foreground }}
      aria-label={title || "Gallery"}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={viewRef} className="tg-view">
        <div ref={sceneRef} className="tg-scene">
          {cardItems.map((it, k) => (
            <div key={k} className="tg-card" style={{ visibility: "hidden" }}>
              <img src={it.src} alt={it.title} draggable={false} decoding="async" />
              <div className="tg-tag">{it.title}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="tg-center">{title && <h2 className="tg-title">{title}</h2>}</div>
      {caption && (
        <div className="tg-foot">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          <span>{caption}</span>
        </div>
      )}
      <button type="button" className="tg-arrow l" aria-label="Previous" onClick={() => stepRef.current(-1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button type="button" className="tg-arrow r" aria-label="Next" onClick={() => stepRef.current(1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </section>
  )
}
