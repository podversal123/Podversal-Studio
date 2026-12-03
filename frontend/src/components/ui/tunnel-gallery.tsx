"use client"

import * as React from "react"

export type TunnelItem = {
  /** Image, shown whole (the card follows its shape). */
  src: string
  /** Label on the card. */
  title: string
  /** Width / height of the picture. Cards take this shape, so nothing is cropped. If left out it is read from the image once it loads. */
  ratio?: number
}

export interface TunnelGalleryProps {
  items: TunnelItem[]
  /** Heading above the cards. */
  title?: string
  /** One line under the heading. */
  caption?: string
  foreground?: string
  /** Stage height; must be a definite length. */
  height?: string
  className?: string
}

/**
 * A 3D carousel. One card stands in front, full size and bright; the ones next to it turn
 * away, sit a little further back and fade, so the picture in front is always the clear one.
 * It moves on by itself every few seconds (it waits while the pointer is over it or the
 * section is off screen), and also by swipe, arrows, dots, or a click on a neighbouring card.
 * The stage is transparent, so whatever sits behind the section shows through.
 */

// how the cards fall away from the front one: sideways (in card widths), depth, turn, size, opacity
const SLOT = {
  desktop: { x: [0, 0.66, 1.12], z: [0, -150, -300], turn: [0, 34, 40], scale: [1, 0.86, 0.72], alpha: [1, 0.55, 0.22] },
  mobile: { x: [0, 0.72, 1.05], z: [0, -110, -220], turn: [0, 32, 40], scale: [1, 0.84, 0.7], alpha: [1, 0.5, 0] },
}
const SHOWN = 2 // cards shown each side of the front one
const EVERY = 3800 // ms between automatic moves

const CSS = `
.tg-root{position:relative;width:100%;overflow:hidden;color:var(--tg-fg);font-family:inherit;isolation:isolate;display:flex;flex-direction:column;align-items:center}
.tg-head{flex:none;text-align:center;padding:clamp(28px,6vh,64px) 24px 0;z-index:3}
.tg-title{margin:0;font-family:inherit !important;font-weight:600 !important;letter-spacing:-0.01em !important;font-size:clamp(26px,3.2vw,44px);line-height:1.1}
.tg-cap{margin:10px auto 0;max-width:34em;font-size:clamp(13px,1.05vw,15px);line-height:1.55;opacity:.62}
.tg-stage{position:relative;flex:1 1 auto;width:100%;min-height:0;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.tg-view{position:absolute;inset:0}
.tg-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.tg-card{position:absolute;left:0;top:0;overflow:hidden;border-radius:18px;background:#1a1816;backface-visibility:hidden;will-change:transform,opacity;cursor:pointer;
  transition:transform .8s cubic-bezier(.22,.8,.24,1),opacity .6s ease;box-shadow:0 30px 70px -28px rgba(0,0,0,.8);outline:none}
.tg-card[data-front=true]{cursor:default}
.tg-card:focus-visible{box-shadow:0 0 0 2px #E5312A}
.tg-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;max-width:none;pointer-events:none}
.tg-card::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0) 42%);opacity:var(--tg-shade,1);transition:opacity .6s ease;pointer-events:none}
.tg-tag{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:clamp(14px,2vw,22px);font-size:clamp(13px,1.1vw,16px);font-weight:600;line-height:1.25;color:#f7f3ee;opacity:var(--tg-tag,0);transform:translateY(var(--tg-tag-y,8px));transition:opacity .5s ease .15s,transform .5s ease .15s}
.tg-bar{flex:none;display:flex;align-items:center;justify-content:center;gap:16px;padding:0 24px clamp(24px,5vh,48px);z-index:3}
.tg-btn{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(247,243,238,.18);background:rgba(247,243,238,.06);color:var(--tg-fg);cursor:pointer;transition:background-color .2s,border-color .2s,opacity .2s}
.tg-btn:hover{background:rgba(247,243,238,.14);border-color:rgba(247,243,238,.3)}
.tg-btn:focus-visible{outline:2px solid #E5312A;outline-offset:2px}
.tg-dots{display:flex;align-items:center;gap:8px}
.tg-dot{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:rgba(247,243,238,.28);cursor:pointer;transition:width .35s ease,background-color .35s ease}
.tg-dot[aria-current=true]{width:22px;background:#E5312A}
.tg-count{display:none;min-width:64px;text-align:center;font-size:13px;font-weight:600;letter-spacing:.06em;font-variant-numeric:tabular-nums;opacity:.8}
@media (max-width:719px){
  .tg-dots{display:none}
  .tg-count{display:block}
  .tg-card{border-radius:14px}
}
@media (prefers-reduced-motion:reduce){.tg-card,.tg-tag,.tg-card::after{transition:none}}
`

export default function TunnelGallery({
  items,
  title = "",
  caption = "",
  foreground = "#f7f3ee",
  height = "100svh",
  className,
}: TunnelGalleryProps) {
  const n = items.length
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const [index, setIndex] = React.useState(0)
  // the box every card has to fit inside; each card is the picture's own shape within it
  const [lay, setLay] = React.useState({ bw: 0, bh: 0, mobile: false, persp: 1200 })
  const [measured, setMeasured] = React.useState<Record<number, number>>({})
  const ratioOf = (k: number) => items[k].ratio ?? measured[k] ?? 4 / 3
  const hold = React.useRef(false) // pointer over the stage: do not auto-advance
  const onScreen = React.useRef(true)
  const drag = React.useRef<{ x: number; id: number } | null>(null)

  const go = React.useCallback(
    (by: number) => setIndex((v) => (((v + by) % n) + n) % n),
    [n],
  )

  // size the cards from the stage
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      const mobile = W < 720
      // the largest a picture may be: most of the width on a phone, about half on a laptop
      const bh = Math.max(180, Math.min(H * 0.94, mobile ? 560 : 600))
      const bw = Math.min(W * (mobile ? 0.84 : W < 1024 ? 0.62 : 0.44), mobile ? 520 : 760)
      setLay({ bw, bh, mobile, persp: Math.max(900, Math.min(W * 1.1, 1500)) })
    }
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    measure()
    return () => ro.disconnect()
  }, [])

  // move on by itself
  React.useEffect(() => {
    const root = rootRef.current
    if (!root || n < 2) return
    const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    const io = new IntersectionObserver((es) => {
      onScreen.current = es[es.length - 1].isIntersecting
    })
    io.observe(root)
    const t = window.setInterval(() => {
      if (!hold.current && onScreen.current && !document.hidden) go(1)
    }, EVERY)
    return () => {
      io.disconnect()
      window.clearInterval(t)
    }
  }, [n, go])

  // a sideways swipe on a trackpad (or shift + wheel) moves the cards, no arrow needed
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage || n < 2) return
    let acc = 0
    let lastStep = 0
    const onWheel = (e: WheelEvent) => {
      const dx = e.deltaMode === 1 ? e.deltaX * 16 : e.deltaX
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 2) return // up/down scrolls the page as usual
      e.preventDefault()
      acc += dx
      const now = performance.now()
      if (Math.abs(acc) > 40 && now - lastStep > 420) {
        go(acc > 0 ? 1 : -1)
        lastStep = now
        acc = 0
      }
    }
    stage.addEventListener("wheel", onWheel, { passive: false })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [n, go])

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, id: e.pointerId }
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1)
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1)
    else if (e.key === "ArrowLeft") go(-1)
  }

  const slot = lay.mobile ? SLOT.mobile : SLOT.desktop

  return (
    <section
      ref={rootRef}
      className={"tg-root" + (className ? " " + className : "")}
      style={{ height, ["--tg-fg" as string]: foreground }}
      aria-label={title || "Gallery"}
      aria-roledescription="carousel"
      onKeyDown={onKey}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {(title || caption) && (
        <div className="tg-head">
          {title && <h2 className="tg-title">{title}</h2>}
          {caption && <p className="tg-cap">{caption}</p>}
        </div>
      )}

      <div
        ref={stageRef}
        className="tg-stage"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hold.current = true
        }}
        onPointerLeave={() => {
          hold.current = false
          drag.current = null
        }}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <div className="tg-view" style={{ perspective: lay.persp + "px" }}>
          <div className="tg-scene">
            {lay.bw > 0 &&
              items.map((it, k) => {
                // signed distance from the front card, the short way round
                let d = k - index
                if (d > n / 2) d -= n
                if (d < -n / 2) d += n
                const a = Math.abs(d)
                const sign = d < 0 ? -1 : 1
                const shown = a <= SHOWN
                const j = Math.min(a, SHOWN)
                const front = d === 0
                // the picture's own shape, as large as fits the box: never cropped
                const r = ratioOf(k)
                const cw = Math.min(lay.bw, lay.bh * r)
                const ch = cw / r
                const style: React.CSSProperties = {
                  width: cw,
                  height: ch,
                  marginLeft: -cw / 2,
                  marginTop: -ch / 2,
                  transform:
                    "translate3d(" + sign * slot.x[j] * lay.bw + "px,0," + slot.z[j] + "px) rotateY(" + -sign * slot.turn[j] + "deg) scale(" + slot.scale[j] + ")",
                  opacity: shown ? slot.alpha[j] : 0,
                  pointerEvents: shown && slot.alpha[j] > 0 ? "auto" : "none",
                  zIndex: 10 - a,
                  ["--tg-tag" as string]: front ? 1 : 0,
                  ["--tg-tag-y" as string]: front ? "0px" : "8px",
                  ["--tg-shade" as string]: front ? 1 : 0.55,
                }
                return (
                  <div
                    key={k}
                    className="tg-card"
                    data-front={front}
                    style={style}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={it.title + ", " + (k + 1) + " of " + n}
                    aria-hidden={shown ? undefined : true}
                    tabIndex={front ? 0 : -1}
                    onClick={() => {
                      if (!front && shown) setIndex(k)
                    }}
                  >
                    <img
                      src={it.src}
                      alt={front ? it.title : ""}
                      draggable={false}
                      decoding="async"
                      onLoad={(e) => {
                        const im = e.currentTarget
                        if (im.naturalWidth && im.naturalHeight) setMeasured((m) => (m[k] ? m : { ...m, [k]: im.naturalWidth / im.naturalHeight }))
                      }}
                    />
                    <div className="tg-tag">{it.title}</div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>

      <div className="tg-bar">
        <button type="button" className="tg-btn" aria-label="Previous" onClick={() => go(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="tg-dots">
          {items.map((it, k) => (
            <button key={k} type="button" className="tg-dot" aria-label={"Show " + it.title} aria-current={k === index} onClick={() => setIndex(k)} />
          ))}
        </div>
        <span className="tg-count" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button type="button" className="tg-btn" aria-label="Next" onClick={() => go(1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  )
}
