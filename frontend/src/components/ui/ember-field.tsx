"use client"

import * as React from "react"

export interface EmberFieldProps {
  /** Streak colour as "r,g,b". Default: the brand red. */
  color?: string
  /** Number of streaks on screen. */
  count?: number
  className?: string
}

type Ember = { x: number; y: number; len: number; vx: number; vy: number; ph: number; sp: number; peak: number }

/**
 * A near-black field in which a few very faint red streaks appear, drift a little and go out
 * again. It is meant to sit quietly behind other sections. One canvas the size of the
 * viewport; it sleeps while off screen and shows a still frame under reduced motion.
 */
export default function EmberField({ color = "229,49,42", count = 70, className = "" }: EmberFieldProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  React.useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let W = 0
    let H = 0
    let embers: Ember[] = []
    const make = (): Ember => ({
      x: Math.random() * W,
      y: Math.random() * H,
      len: 8 + Math.random() * 22,
      vx: (Math.random() - 0.3) * 6,
      vy: -2 - Math.random() * 7,
      ph: Math.random() * Math.PI * 2,
      sp: 0.25 + Math.random() * 0.6,
      peak: 0.12 + Math.random() * 0.3,
    })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = wrap.clientWidth
      H = wrap.clientHeight
      canvas.width = Math.max(2, Math.round(W * dpr))
      canvas.height = Math.max(2, Math.round(H * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      embers = Array.from({ length: count }, make)
      draw(0)
    }

    const ANGLE = -0.62 // radians: the streaks lean up and to the right
    const dx = Math.cos(ANGLE)
    const dy = Math.sin(ANGLE)
    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H)
      ctx.lineCap = "round"
      ctx.lineWidth = 1.3
      for (const e of embers) {
        // each streak fades in and out on its own slow cycle, brightest at the middle of it
        const a = Math.max(0, Math.sin(e.ph + t * e.sp)) * e.peak
        if (a < 0.01) continue
        ctx.strokeStyle = "rgba(" + color + "," + a.toFixed(3) + ")"
        ctx.beginPath()
        ctx.moveTo(e.x, e.y)
        ctx.lineTo(e.x + dx * e.len, e.y + dy * e.len)
        ctx.stroke()
      }
    }

    let raf = 0
    let visible = true
    let last = performance.now()
    let t = 0
    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      t += dt
      for (const e of embers) {
        e.x += e.vx * dt
        e.y += e.vy * dt
        // when a streak leaves, it comes back somewhere else, unseen
        if (e.y < -40 || e.x > W + 40 || e.x < -40) {
          e.x = Math.random() * W
          e.y = H + 10 + Math.random() * 40
        }
      }
      draw(t)
      raf = visible && !reduced ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf && !reduced) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    resize()
    if (!reduced) raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [color, count])

  return (
    <div ref={wrapRef} className={"pointer-events-none " + className} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
