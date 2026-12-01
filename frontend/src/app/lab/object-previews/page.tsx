"use client";

import { useEffect, useRef, useState } from "react";
import { buildProps, PROP_NAMES, type PropMesh } from "@/components/ui/lycoris-props";

/* Temporary sheet: the six props, one per hero frame, in the hero's red chrome. Drag to turn. */

const VERT = "attribute vec3 p;attribute vec3 n;uniform mat4 vp;uniform mat4 md;varying vec3 vn;varying vec3 vw;void main(){vec4 w=md*vec4(p,1.);vw=w.xyz;vn=(md*vec4(n,0.)).xyz;gl_Position=vp*w;}";
const FRAG = `precision highp float;uniform vec3 eye;uniform vec3 red;varying vec3 vn;varying vec3 vw;
float studio(vec3 r){float key=pow(max(dot(r,normalize(vec3(-0.45,0.85,0.35))),0.0),14.0)*2.6;float strip=smoothstep(0.55,0.8,r.x)*smoothstep(-0.7,0.3,r.y)*1.4;float rim=smoothstep(0.55,0.95,-r.z)*smoothstep(-0.2,0.5,r.y)*0.9;float hz=exp(-abs(r.y-0.05)*7.0)*0.4;return key+strip+rim+hz;}
void main(){vec3 n=normalize(vn);vec3 v=normalize(eye-vw);if(dot(n,v)<0.0)n=-n;vec3 r=reflect(-v,n);float e=studio(r);float fr=pow(1.0-max(dot(n,v),0.0),3.0);float dif=max(dot(n,normalize(vec3(-0.3,0.8,0.6))),0.0);vec3 col=red*(0.04+0.22*dif);col+=red*e*1.15;col+=vec3(1.0,0.7,0.65)*pow(e,3.0)*0.3;col+=red*fr*1.1;col=col/(1.0+col);col=pow(col,vec3(1.0/2.2));gl_FragColor=vec4(col,1.0);}`;

type M4 = Float32Array;
const mul = (a: M4, b: M4): M4 => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const persp = (f: number, a: number, n: number, fa: number): M4 => { const t = 1 / Math.tan(f / 2), m = new Float32Array(16); m[0] = t / a; m[5] = t; m[10] = (fa + n) / (n - fa); m[11] = -1; m[14] = (2 * fa * n) / (n - fa); return m; };
const lookAt = (e: [number, number, number]): M4 => { const l = Math.hypot(...e); const z = [e[0] / l, e[1] / l, e[2] / l]; const cx = z[2], cz = -z[0]; const cl = Math.hypot(cx, cz) || 1; const x = [cx / cl, 0, cz / cl]; const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]]; const m = new Float32Array(16); m[0] = x[0]; m[4] = x[1]; m[8] = x[2]; m[1] = y[0]; m[5] = y[1]; m[9] = y[2]; m[2] = z[0]; m[6] = z[1]; m[10] = z[2]; m[12] = -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]); m[13] = -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]); m[14] = -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]); m[15] = 1; return m; };
const rY = (t: number): M4 => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };

function Card({ title, mesh }: { title: string; mesh: PropMesh }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) return;
    const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);
    for (const [nm, off] of [["p", 0], ["n", 3]] as const) { const a = gl.getAttribLocation(pr, nm); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 52, off * 4); }
    const U = (n: string) => gl.getUniformLocation(pr, n);
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    let drag = 0, vel = 0, down = false, lx = 0, raf = 0, vis = true;
    const pd = (e: PointerEvent) => { down = true; lx = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (down) { vel += (e.clientX - lx) * 0.004; lx = e.clientX; } };
    const pu = () => { down = false; };
    canvas.addEventListener("pointerdown", pd); canvas.addEventListener("pointermove", pm); canvas.addEventListener("pointerup", pu);
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(canvas);
    const t0 = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!vis) return;
      const W = canvas.clientWidth, H = canvas.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      const t = (performance.now() - t0) / 1000;
      vel *= 0.94; drag += vel;
      const dist = (mesh.radius * 1.15) / Math.tan((30 * Math.PI) / 360);
      const eye: [number, number, number] = [0, Math.sin(0.14) * dist, Math.cos(0.14) * dist];
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(U("vp"), false, mul(persp((30 * Math.PI) / 180, W / H, 0.1, dist + 12), lookAt(eye)));
      gl.uniformMatrix4fv(U("md"), false, rY(Math.sin(t * 0.6) * 0.55 + drag));
      gl.uniform3f(U("eye"), eye[0], eye[1], eye[2]);
      gl.uniform3f(U("red"), Math.pow(229 / 255, 2.2) * 2.2, Math.pow(49 / 255, 2.2) * 2.2, Math.pow(42 / 255, 2.2) * 2.2);
      gl.drawElements(gl.TRIANGLES, mesh.index.length, gl.UNSIGNED_SHORT, 0);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [mesh]);
  return (
    <div className="border border-[#efe9de]/10 bg-[#100f0e]">
      <canvas ref={ref} className="block w-full aspect-[4/3] cursor-grab" />
      <div className="p-4 border-t border-[#efe9de]/10 text-[#efe9de]">{title}</div>
    </div>
  );
}

export default function ObjectPreviews() {
  const [list, setList] = useState<PropMesh[]>([]);
  useEffect(() => { setList(buildProps()); }, []);
  return (
    <div className="min-h-screen bg-[#0c0b0a] text-[#efe9de] p-6 lg:p-10">
      <h1 className="text-3xl lg:text-5xl mb-6">One prop per frame</h1>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map((m, i) => <Card key={i} title={`${i + 1} · ${PROP_NAMES[i]}`} mesh={m} />)}
      </div>
    </div>
  );
}
