"use client"

import * as React from "react"

export interface SilkBannerProps {
  kicker?: string
  /** Headline, one entry per line. */
  lines?: string[]
  subtitle?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
  /** Stage height; must be a definite length. */
  height?: string
  /** Supporting columns along the bottom: a label, one line, and a short list. */
  details?: { label: string; text: string; items: string[] }[]
  className?: string
}

/**
 * A banner over a slowly drifting satin: folds of cloth catch a single light and
 * run across a dark field. Drawn by one fragment shader, loops every 12 s with no
 * seam, sleeps while off screen and holds a still frame under reduced motion.
 */

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"

// All motion is a function of sin/cos of whole multiples of u_t, so u_t = 0 and u_t = 2*PI are identical.
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_t;
const float TAU = 6.28318530718;

// slow, bending warp: periodic in u_t so the loop has no seam
vec2 warp(vec2 p){
  float t = u_t;
  p += 0.30 * vec2(sin(p.y * 0.9 + t), cos(p.x * 0.8 - t));
  p += 0.16 * vec2(sin(p.y * 1.9 - t + 1.3), cos(p.x * 1.7 + t + 0.4));
  return p;
}

// one fold of cloth: a hard edge with a thin dark seam in front of it, then a soft falloff
float fold(vec2 q, vec2 dir, float k, float shift, float falloff){
  float f = dot(q, dir) * k + shift;
  float s = fract(f);
  float seam = smoothstep(0.0, 0.03, s);
  return seam * pow(1.0 - s, falloff);
}

vec3 ramp(float b){
  vec3 c0 = vec3(0.043, 0.043, 0.047);
  vec3 c1 = vec3(0.200, 0.035, 0.030);
  vec3 c2 = vec3(0.898, 0.192, 0.165);
  vec3 c3 = vec3(1.000, 0.560, 0.480);
  vec3 c4 = vec3(1.000, 0.953, 0.925);
  vec3 c = mix(c0, c1, smoothstep(0.00, 0.25, b));
  c = mix(c, c2, smoothstep(0.22, 0.60, b));
  c = mix(c, c3, smoothstep(0.58, 0.90, b));
  c = mix(c, c4, smoothstep(0.88, 1.02, b));
  return c;
}

float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (uv - 0.5) * vec2(u_res.x / u_res.y, 1.0) * 2.0;
  vec2 q = warp(p);
  float drift = u_t / TAU; // one band-width per loop

  // a broad fold, a narrower one crossing it, and a faint far fold
  float b1 = fold(q, normalize(vec2(0.62, 0.78)), 0.42, drift, 2.1);
  float b2 = fold(q, normalize(vec2(-0.35, 0.94)), 0.30, -drift + 0.37, 3.0) * 0.55;
  float b3 = fold(q, normalize(vec2(0.88, 0.47)), 0.62, drift * 2.0 + 0.7, 2.6) * 0.28;
  float b = max(b1, max(b2, b3));

  // keep the left, where the words sit, calm and dark
  float side = smoothstep(0.10, 0.95, uv.x * 0.95 + uv.y * 0.22);
  b *= mix(0.10, 1.0, side);

  vec3 col = ramp(b);
  col *= 1.0 - 0.30 * smoothstep(0.6, 1.25, length((uv - 0.5) * vec2(1.1, 1.0)));
  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`

const CSS = `
.sk-root{position:relative;width:100%;min-height:var(--sk-h,100svh);overflow:hidden;background:#0b0b0c;color:#f7f3ee;isolation:isolate;font-family:inherit}
.sk-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sk-copy{position:relative;z-index:2;min-height:var(--sk-h,100svh);display:flex;flex-direction:column;justify-content:center;align-items:stretch;padding:clamp(88px,12vh,128px) 0 clamp(48px,8vh,96px)}
.sk-inner{display:flex;flex-direction:column;align-items:flex-start}
.sk-kicker{margin:0 0 clamp(14px,2vh,24px);font-size:clamp(13px,1.1vw,16px);font-weight:600;letter-spacing:.01em;color:#f7f3ee;opacity:.8}
.sk-h{margin:0;font-family:inherit !important;font-weight:700 !important;line-height:1.04;letter-spacing:-0.035em !important;font-size:clamp(32px,min(4.8vw,8.6vh),84px)}
.sk-line{display:block;overflow:hidden;padding-bottom:.06em}
.sk-line>span{display:block}
.sk-sub{margin:clamp(14px,2vh,22px) 0 0;max-width:40em;font-size:clamp(14px,min(1.15vw,2vh),18px);line-height:1.55;color:#f7f3ee;opacity:.78}
.sk-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(18px,2.6vh,28px)}
.sk-details{width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:clamp(20px,2.4vw,40px);margin-top:clamp(28px,5vh,56px);padding-top:clamp(18px,2.4vh,26px);border-top:1px solid rgba(247,243,238,.2)}
.sk-dh{margin:0;font-size:13px;font-weight:600;color:#f7f3ee}
.sk-dt{margin:6px 0 0;font-size:13px;line-height:1.5;color:#f7f3ee;opacity:.62}
.sk-dl{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:5px;font-size:13px;line-height:1.35;color:#f7f3ee;opacity:.9}
.sk-dl li::before{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:#E5312A;margin-right:9px;vertical-align:middle;position:relative;top:-1px}
.sk-btn{display:inline-flex;align-items:center;height:48px;padding:0 26px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;transition:background-color .2s,color .2s}
.sk-btn.p{background:#f7f3ee;color:#161513}
.sk-btn.p:hover{background:#fff}
.sk-btn.s{color:#f7f3ee;box-shadow:inset 0 0 0 1px rgba(247,243,238,.35)}
.sk-btn.s:hover{background:rgba(247,243,238,.1)}
.sk-line>span{animation:sk-rise .95s cubic-bezier(.2,.75,.2,1) both}
.sk-kicker{animation:sk-fade .8s ease-out .1s both}
.sk-sub{animation:sk-fade .9s ease-out .95s both}
.sk-cta{animation:sk-fade .9s ease-out 1.15s both}
.sk-details{animation:sk-fade .9s ease-out 1.35s both}
@keyframes sk-rise{from{transform:translateY(108%);filter:blur(10px)}to{transform:none;filter:blur(0)}}
@keyframes sk-fade{from{opacity:0;transform:translateY(12px)}to{opacity:var(--o,1);transform:none}}
.sk-kicker{--o:.8}.sk-sub{--o:.72}
@media (prefers-reduced-motion:reduce){.sk-line>span,.sk-kicker,.sk-sub,.sk-cta,.sk-details{animation:none}}
`

export default function SilkBanner({
  kicker = "",
  lines = ["Headline"],
  subtitle = "",
  primary = { label: "Get started", href: "#" },
  secondary,
  height = "100svh",
  details,
  className,
}: SilkBannerProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const rootRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    if (!canvas || !root) return
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh))
      return sh
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "a")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(prog, "u_res")
    const uT = gl.getUniformLocation(prog, "u_t")

    const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const PERIOD = 12 // seconds
    const resize = () => {
      // render below native resolution: the picture is soft anyway, and it keeps weak GPUs cool
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.7
      const w = Math.max(2, Math.round(root.clientWidth * scale))
      const h = Math.max(2, Math.round(root.clientHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uRes, w, h)
    }
    const draw = (sec: number) => {
      gl.uniform1f(uT, ((sec % PERIOD) / PERIOD) * Math.PI * 2)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let raf = 0
    let visible = true
    const t0 = performance.now()
    const tick = (now: number) => {
      draw((now - t0) / 1000 + 1.5)
      raf = visible && !reduced ? requestAnimationFrame(tick) : 0
    }
    const ro = new ResizeObserver(() => {
      resize()
      if (reduced) draw(2.5)
    })
    ro.observe(root)
    resize()
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf && !reduced) raf = requestAnimationFrame(tick)
    })
    io.observe(root)
    if (reduced) draw(2.5)
    else raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      // do not lose the context here: React re-runs this effect on the same canvas in dev
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className={"sk-root" + (className ? " " + className : "")}
      style={{ ["--sk-h" as string]: height }}
      aria-label={lines.join(" ")}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <canvas ref={canvasRef} className="sk-canvas" aria-hidden="true" />
      <div className="sk-copy">
        <div className="site-wrap sk-inner">
        {kicker && <p className="sk-kicker">{kicker}</p>}
        <h1 className="sk-h">
          {lines.map((l, i) => (
            <span key={i} className="sk-line">
              <span style={{ animationDelay: 0.2 + i * 0.12 + "s" }}>{l}</span>
            </span>
          ))}
        </h1>
        {subtitle && <p className="sk-sub">{subtitle}</p>}
        <div className="sk-cta">
          <a className="sk-btn p" href={primary.href}>
            {primary.label}
          </a>
          {secondary && (
            <a className="sk-btn s" href={secondary.href}>
              {secondary.label}
            </a>
          )}
        </div>
        </div>
        {details && details.length > 0 && (
          <div className="sk-details">
            {details.map((d) => (
              <div key={d.label}>
                <h3 className="sk-dh">{d.label}</h3>
                <p className="sk-dt">{d.text}</p>
                <ul className="sk-dl">
                  {d.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
