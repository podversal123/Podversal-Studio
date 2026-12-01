"use client"

import * as React from "react"

type TubesApp = {
  tubes: {
    setColors: (colors: string[]) => void
    setLightsColors: (colors: string[]) => void
  }
  dispose?: () => void
}

export interface TubesCursorProps {
  /** Content shown over the canvas. */
  children?: React.ReactNode
  className?: string
  /** Colours the tubes cycle through on click. Defaults to the brand ramp. */
  palette?: string[]
  /** Initial tube colours (3). */
  tubeColors?: string[]
  /** Initial light colours (4). */
  lightColors?: string[]
}

const BRAND = ["#E5312A", "#f7f3ee", "#161513", "#ff7a6e", "#ffffff", "#8a1511"]

function pick(palette: string[], count: number) {
  const pool = [...palette]
  const out: string[] = []
  while (out.length < count) {
    if (!pool.length) pool.push(...palette)
    out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
  }
  return out
}

/**
 * A glowing tube trail that follows the pointer, rendered on a canvas that fills
 * its container (not the window). Click to change the colours.
 */
export default function TubesCursor({
  children,
  className = "",
  palette = BRAND,
  tubeColors = ["#E5312A", "#f7f3ee", "#8a1511"],
  lightColors = ["#E5312A", "#ffffff", "#ff7a6e", "#f7f3ee"],
}: TubesCursorProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const appRef = React.useRef<TubesApp | null>(null)

  React.useEffect(() => {
    let cancelled = false
    // Delay so the canvas has its final size: initialising earlier can give
    // "Computed radius is NaN" from the library.
    const timer = window.setTimeout(() => {
      import("threejs-components/build/cursors/tubes1.min.js")
        .then((mod) => {
          if (cancelled || !canvasRef.current) return
          appRef.current = mod.default(canvasRef.current, {
            tubes: {
              colors: tubeColors,
              lights: { intensity: 200, colors: lightColors },
            },
          })
        })
        .catch((err) => console.error("Failed to load TubesCursor:", err))
    }, 100)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      if (appRef.current && typeof appRef.current.dispose === "function") appRef.current.dispose()
      appRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onClick = () => {
    const app = appRef.current
    if (!app) return
    app.tubes.setColors(pick(palette, 3))
    app.tubes.setLightsColors(pick(palette, 4))
  }

  return (
    <div onClick={onClick} className={"relative overflow-hidden bg-[#161513] cursor-pointer " + className}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
