'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { MotionValue } from 'framer-motion';

/**
 * The Podversal podcast set as a small 3D room: two armchairs, a side table, the slatted
 * feature wall with its three frames, shelves, plants, two softbox lights, two microphones and
 * the camera on its tripod. The whole room turns on its axis as `progress` (0 to 1) moves, so
 * scrolling the page turns it.
 *
 * Everything is built from primitives (no model file). Units are metres; the floor is 4.7 x 4.3.
 */

const START = -0.2 * Math.PI;
const TURNS = 2 * Math.PI;

const C = {
  oak: '#caa476',
  rug: '#b8aa99',
  wall: '#efe3cd',
  slat: '#7c4a29',
  led: '#ffc980',
  chair: '#4b3023',
  pillow: '#d0bba0',
  black: '#151515',
  metal: '#8f8f93',
  white: '#f2efe9',
  green: '#3f7a44',
  leaf: '#2f6b3c',
};

/* ───────────── shared geometry and materials ───────────── */

const geoCache = new Map<string, THREE.BufferGeometry>();
function box(w: number, h: number, d: number, r = 0): THREE.BufferGeometry {
  const key = `b${w}/${h}/${d}/${r}`;
  let g = geoCache.get(key);
  if (!g) {
    g = r > 0 ? new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d);
    geoCache.set(key, g);
  }
  return g;
}

const matCache = new Map<string, THREE.Material>();
function mat(color: string, rough = 0.8, metal = 0, extra?: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  const key = `${color}/${rough}/${metal}/${extra ? JSON.stringify(Object.keys(extra)) : ''}`;
  let m = matCache.get(key) as THREE.MeshStandardMaterial | undefined;
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
    if (!extra?.map && !extra?.bumpMap) matCache.set(key, m);
  }
  return m;
}
const glow = (color: string, intensity = 1.6) =>
  new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.6, toneMapped: false });

/* ───────────── generated textures ───────────── */

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

function useTextures() {
  const tex = useMemo(() => {
    // soft loop-pile bump for the bouclé chairs
    const boucle = canvasTex(
      256,
      256,
      (g) => {
        g.fillStyle = '#808080';
        g.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 5200; i++) {
          const v = 90 + Math.random() * 120;
          g.fillStyle = `rgb(${v},${v},${v})`;
          g.beginPath();
          g.arc(Math.random() * 256, Math.random() * 256, 1.2 + Math.random() * 2.2, 0, Math.PI * 2);
          g.fill();
        }
      },
      [3, 3],
    );
    boucle.colorSpace = THREE.NoColorSpace;

    const planks = canvasTex(512, 512, (g) => {
      g.fillStyle = C.oak;
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 8; i++) {
        g.fillStyle = `rgba(${90 + Math.random() * 40},${60 + Math.random() * 30},30,0.12)`;
        g.fillRect(0, i * 64, 512, 64);
        g.fillStyle = 'rgba(60,35,15,0.35)';
        g.fillRect(0, i * 64, 512, 2);
      }
    });

    const rug = canvasTex(
      512,
      512,
      (g) => {
        g.fillStyle = C.rug;
        g.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 9000; i++) {
          const v = 150 + Math.random() * 70;
          g.fillStyle = `rgba(${v},${v - 8},${v - 18},0.5)`;
          g.fillRect(Math.random() * 512, Math.random() * 512, 6 + Math.random() * 26, 1.5);
        }
      },
      [1, 1],
    );

    const poster = (lines: string[]) =>
      canvasTex(256, 340, (g) => {
        g.fillStyle = '#f2e9d8';
        g.fillRect(0, 0, 256, 340);
        g.fillStyle = '#2a211a';
        g.textAlign = 'center';
        g.font = '700 31px Inter, system-ui, sans-serif';
        lines.forEach((l, i) => g.fillText(l, 128, 118 + i * 38));
        g.fillRect(104, 118 + lines.length * 38 + 6, 48, 2);
      });

    return {
      boucle,
      planks,
      rug,
      posters: [poster(['Create', 'Engage', 'Inspire']), poster(['Good', 'Content', 'Builds', 'Brands']), poster(['Small', 'Steps', 'Big', 'Impact'])],
    };
  }, []);
  useEffect(
    () => () => {
      [tex.boucle, tex.planks, tex.rug, ...tex.posters].forEach((t) => t.dispose());
    },
    [tex],
  );
  return tex;
}

/* ───────────── small building blocks ───────────── */

type V3 = [number, number, number];

function Part({
  size,
  r = 0,
  pos,
  rot,
  material,
  cast = true,
  receive = false,
}: {
  size: V3;
  r?: number;
  pos: V3;
  rot?: V3;
  material: THREE.Material;
  cast?: boolean;
  receive?: boolean;
}) {
  return <mesh geometry={box(size[0], size[1], size[2], r)} material={material} position={pos} rotation={rot} castShadow={cast} receiveShadow={receive} />;
}

function Cyl({ r, h, pos, rot, material, seg = 20, cast = true }: { r: number; h: number; pos: V3; rot?: V3; material: THREE.Material; seg?: number; cast?: boolean }) {
  return (
    <mesh position={pos} rotation={rot} material={material} castShadow={cast}>
      <cylinderGeometry args={[r, r, h, seg]} />
    </mesh>
  );
}

/* ───────────── the furniture ───────────── */

function Armchair({ pos, rotY, tex }: { pos: V3; rotY: number; tex: ReturnType<typeof useTextures> }) {
  const fabric = useMemo(() => mat(C.chair, 1, 0, { bumpMap: tex.boucle, bumpScale: 2.2 }), [tex]);
  const pillow = useMemo(() => mat(C.pillow, 1, 0, { bumpMap: tex.boucle, bumpScale: 1.4 }), [tex]);
  const foot = mat(C.black, 0.5);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {[
        [-0.38, -0.32],
        [0.38, -0.32],
        [-0.38, 0.32],
        [0.38, 0.32],
      ].map(([x, z], i) => (
        <Cyl key={i} r={0.03} h={0.1} pos={[x, 0.05, z]} material={foot} seg={12} />
      ))}
      <Part size={[1.0, 0.34, 0.92]} r={0.15} pos={[0, 0.27, 0]} material={fabric} receive />
      <Part size={[0.8, 0.2, 0.64]} r={0.1} pos={[0, 0.54, 0.1]} material={fabric} receive />
      <Part size={[1.02, 0.58, 0.3]} r={0.15} pos={[0, 0.62, -0.34]} material={fabric} receive />
      <Part size={[0.92, 0.24, 0.26]} r={0.11} pos={[0, 0.98, -0.32]} material={fabric} receive />
      {[-1, 1].map((s) => (
        <Part key={s} size={[0.27, 0.46, 0.88]} r={0.12} pos={[s * 0.52, 0.56, 0]} material={fabric} receive />
      ))}
      <Part size={[0.46, 0.4, 0.15]} r={0.07} pos={[-0.18, 0.8, -0.08]} rot={[-0.35, 0.12, 0.18]} material={pillow} />
    </group>
  );
}

function SideTable() {
  const wood = mat('#7a4a2a', 0.55);
  const black = mat(C.black, 0.4, 0.3);
  const white = mat(C.white, 0.7);
  const green = mat(C.green, 0.9);
  const mug = mat('#1b1b1b', 0.3);
  return (
    <group position={[0, 0, -0.5]}>
      <Cyl r={0.31} h={0.035} pos={[0, 0.66, 0]} material={wood} seg={40} />
      <Cyl r={0.27} h={0.03} pos={[0, 0.27, 0]} material={wood} seg={40} />
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        return <Cyl key={i} r={0.012} h={0.68} pos={[Math.cos(a) * 0.22, 0.34, Math.sin(a) * 0.22]} material={black} seg={8} />;
      })}
      {/* on the top: two mugs, a small potted plant */}
      <Cyl r={0.034} h={0.08} pos={[-0.13, 0.72, 0.06]} material={mug} seg={16} />
      <Cyl r={0.034} h={0.08} pos={[0.02, 0.72, 0.14]} material={mug} seg={16} />
      <Cyl r={0.055} h={0.07} pos={[0.1, 0.72, -0.08]} material={white} seg={16} />
      <mesh position={[0.1, 0.8, -0.08]} material={green} castShadow>
        <sphereGeometry args={[0.085, 14, 12]} />
      </mesh>
      {/* on the lower shelf: books and a black knot */}
      <Part size={[0.2, 0.025, 0.14]} pos={[0.06, 0.298, 0.02]} material={mat('#3b2a20', 0.8)} />
      <Part size={[0.18, 0.025, 0.13]} pos={[0.06, 0.323, 0.02]} rot={[0, 0.2, 0]} material={mat('#c9b99f', 0.8)} />
      <mesh position={[-0.06, 0.4, -0.04]} material={black} castShadow>
        <torusKnotGeometry args={[0.05, 0.016, 80, 10]} />
      </mesh>
    </group>
  );
}

function Palm({ pos }: { pos: V3 }) {
  const leaf = mat(C.leaf, 0.7);
  const pot = mat('#d9d3c8', 0.6);
  const leaves = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => ({
        yaw: (i / 13) * Math.PI * 2 + Math.sin(i * 2.1) * 0.3,
        tilt: 0.35 + ((i * 37) % 10) / 14,
        len: 0.7 + ((i * 53) % 10) / 22,
      })),
    [],
  );
  return (
    <group position={pos}>
      <Cyl r={0.17} h={0.34} pos={[0, 0.17, 0]} material={pot} seg={24} />
      {leaves.map((l, i) => (
        <group key={i} rotation={[0, l.yaw, 0]} position={[0, 0.34, 0]}>
          <group rotation={[0, 0, l.tilt]}>
            <mesh position={[0, l.len / 2, 0]} scale={[0.085, l.len / 2, 0.018]} material={leaf} castShadow>
              <sphereGeometry args={[1, 10, 8]} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

function Softbox({ pos, rotY }: { pos: V3; rotY: number }) {
  const black = mat(C.black, 0.6);
  const faceMat = useMemo(() => glow('#fff3dc', 1.4), []);
  const edgeMat = useMemo(() => glow(C.led, 2.2), []);
  const bodyGeo = useMemo(() => {
    // square frustum, wide end facing +z
    const g = new THREE.CylinderGeometry(0.4, 0.2, 0.42, 4, 1);
    g.rotateY(Math.PI / 4);
    g.rotateX(Math.PI / 2);
    return g;
  }, []);
  useEffect(() => () => bodyGeo.dispose(), [bodyGeo]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <group key={i} position={[0, 0.5, 0]} rotation={[0, a, 0]}>
            <Cyl r={0.012} h={0.75} pos={[0, -0.05, 0.2]} rot={[0.46, 0, 0]} material={black} seg={8} />
          </group>
        );
      })}
      <Cyl r={0.016} h={1.5} pos={[0, 1.0, 0]} material={black} seg={10} />
      <group position={[0, 1.85, 0]} rotation={[0.12, 0, 0]}>
        <mesh geometry={bodyGeo} material={black} position={[0, 0, 0]} castShadow />
        <mesh position={[0, 0, 0.212]} material={faceMat}>
          <planeGeometry args={[0.56, 0.56]} />
        </mesh>
        <mesh position={[0.29, 0, 0.215]} material={edgeMat}>
          <planeGeometry args={[0.03, 0.58]} />
        </mesh>
      </group>
      <pointLight position={[0, 1.85, 0.9]} intensity={4} distance={4} color="#ffd9a3" />
    </group>
  );
}

function MicStand({ pos, rotY }: { pos: V3; rotY: number }) {
  const black = mat(C.black, 0.5, 0.2);
  const metal = mat(C.metal, 0.35, 0.8);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <group key={i} position={[0, 0.04, 0]} rotation={[0, a, 0]}>
            <Cyl r={0.011} h={0.4} pos={[0, 0, 0.2]} rot={[Math.PI / 2 - 0.08, 0, 0]} material={black} seg={8} />
          </group>
        );
      })}
      <Cyl r={0.012} h={1.05} pos={[0, 0.55, 0]} material={black} seg={8} />
      {/* boom arm reaching toward the chair */}
      <Cyl r={0.01} h={0.62} pos={[0.26, 1.12, 0.08]} rot={[0.12, 0, -1.15]} material={black} seg={8} />
      <group position={[0.5, 1.02, 0.14]} rotation={[0, 0, -1.15]}>
        <Cyl r={0.03} h={0.17} pos={[0, 0.02, 0]} material={black} seg={16} />
        <Cyl r={0.033} h={0.025} pos={[0, 0.11, 0]} material={metal} seg={16} />
      </group>
    </group>
  );
}

function CameraRig({ pos }: { pos: V3 }) {
  const black = mat(C.black, 0.5, 0.2);
  const metal = mat(C.metal, 0.3, 0.8);
  const screen = useMemo(() => glow('#9bb6c9', 0.5), []);
  return (
    <group position={pos}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
        return (
          <group key={i} position={[0, 1.08, 0]} rotation={[0, a, 0]}>
            <Cyl r={0.016} h={1.14} pos={[0, -0.5, 0.17]} rot={[0.3, 0, 0]} material={black} seg={8} />
          </group>
        );
      })}
      <Part size={[0.12, 0.07, 0.12]} r={0.02} pos={[0, 1.1, 0]} material={black} />
      <group position={[0, 1.26, 0]}>
        <Part size={[0.3, 0.2, 0.15]} r={0.03} pos={[0, 0, 0]} material={black} />
        <Cyl r={0.062} h={0.13} pos={[0, 0, -0.13]} rot={[Math.PI / 2, 0, 0]} material={black} seg={24} />
        <Cyl r={0.04} h={0.02} pos={[0, 0, -0.2]} rot={[Math.PI / 2, 0, 0]} material={metal} seg={24} />
        <Part size={[0.08, 0.05, 0.07]} r={0.012} pos={[0.07, 0.12, 0]} material={black} />
        <mesh position={[0, 0, 0.077]} material={screen}>
          <planeGeometry args={[0.16, 0.1]} />
        </mesh>
      </group>
    </group>
  );
}

function Shelves() {
  const wood = mat('#8a5a35', 0.55);
  const ledMat = useMemo(() => glow(C.led, 2), []);
  const vase = useMemo(() => {
    const pts = [
      [0, 0],
      [0.045, 0],
      [0.06, 0.05],
      [0.075, 0.1],
      [0.06, 0.15],
      [0.03, 0.19],
      [0.03, 0.24],
      [0.04, 0.26],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 24);
  }, []);
  useEffect(() => () => vase.dispose(), [vase]);
  const green = mat(C.green, 0.9);
  return (
    <group position={[-2.17, 0, -0.85]} rotation={[0, 0, 0]}>
      {[1.52, 1.12].map((y, k) => (
        <group key={k}>
          <Part size={[0.3, 0.04, 1.2]} r={0.01} pos={[0, y, 0]} material={wood} receive />
          <mesh position={[0.13, y - 0.03, 0]} material={ledMat}>
            <boxGeometry args={[0.012, 0.012, 1.18]} />
          </mesh>
        </group>
      ))}
      {/* top shelf: black vase, a diffuser, a stack of books, a hanging plant */}
      <mesh geometry={vase} material={mat('#151515', 0.35, 0.2)} position={[0.0, 1.54, 0.35]} castShadow />
      <Cyl r={0.035} h={0.08} pos={[0, 1.58, 0.1]} material={mat(C.white, 0.6)} seg={14} />
      <Part size={[0.2, 0.04, 0.15]} pos={[0.0, 1.56, -0.18]} material={mat('#c9b99f', 0.8)} />
      <Part size={[0.2, 0.04, 0.15]} pos={[0.0, 1.6, -0.18]} rot={[0, 0.2, 0]} material={mat('#3b2a20', 0.8)} />
      <Cyl r={0.07} h={0.1} pos={[0, 1.6, -0.5]} material={mat('#d9d3c8', 0.6)} seg={18} />
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.sin(i * 1.3) * 0.06, 1.72 + (i % 2) * 0.06, -0.5 + Math.cos(i * 1.3) * 0.06]} material={green} castShadow>
          <sphereGeometry args={[0.07, 10, 8]} />
        </mesh>
      ))}
      {/* lower shelf: books and a small object */}
      <Part size={[0.2, 0.045, 0.15]} pos={[0, 1.165, 0.4]} material={mat('#c9b99f', 0.8)} />
      <Part size={[0.2, 0.04, 0.14]} pos={[0, 1.205, 0.4]} rot={[0, -0.15, 0]} material={mat('#3b2a20', 0.8)} />
      <Cyl r={0.05} h={0.09} pos={[0, 1.18, -0.1]} material={mat('#e5d9c3', 0.7)} seg={14} />
    </group>
  );
}

function Room({
  tex,
  backRef,
  leftRef,
}: {
  tex: ReturnType<typeof useTextures>;
  backRef: React.RefObject<THREE.Group>;
  leftRef: React.RefObject<THREE.Group>;
}) {
  const wall = mat(C.wall, 0.95);
  const ledMat = useMemo(() => glow(C.led, 2.4), []);
  const slatMat = useMemo(() => mat(C.slat, 0.55), []);
  const frameMat = mat(C.black, 0.5);
  const floorMat = useMemo(() => mat('#ffffff', 0.55, 0, { map: tex.planks }), [tex]);
  const rugMat = useMemo(() => mat('#ffffff', 1, 0, { map: tex.rug, bumpMap: tex.boucle, bumpScale: 0.8 }), [tex]);

  // slatted panel: one instanced mesh, each slat a touch different in tone
  const slats = useRef<THREE.InstancedMesh>(null);
  const N = 44;
  useEffect(() => {
    const m = slats.current;
    if (!m) return;
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      d.position.set(-1.05 + (i / (N - 1)) * 2.6 - 0.25, 1.28, -1.935);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      col.set(C.slat).offsetHSL(0, 0, (Math.sin(i * 12.9898) * 0.5) * 0.05);
      m.setColorAt(i, col);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);
  useEffect(
    () => () => {
      floorMat.dispose();
      rugMat.dispose();
    },
    [floorMat, rugMat],
  );

  return (
    <group>
      {/* floor slab and rug */}
      <mesh geometry={box(4.7, 0.14, 4.3, 0.02)} material={floorMat} position={[0, -0.07, 0]} receiveShadow />
      <mesh geometry={box(3.5, 0.014, 2.7, 0.006)} material={rugMat} position={[0, 0.007, 0.15]} receiveShadow />

      {/* Each wall, with what hangs on it, is hidden while the camera is outside it, so the
          room never turns its back on you and the set stays in view all the way round. */}
      <group ref={backRef}>
      <mesh geometry={box(4.7, 2.55, 0.12)} material={wall} position={[0, 1.275, -2.09]} receiveShadow castShadow />

      {/* slatted feature wall with warm edge lights */}
      <instancedMesh ref={slats} args={[undefined, undefined, N]} material={slatMat} castShadow receiveShadow>
        <boxGeometry args={[0.052, 2.4, 0.06]} />
      </instancedMesh>
      {[-1.34, 1.34].map((x, i) => (
        <mesh key={i} position={[x, 1.28, -1.9]} material={ledMat}>
          <boxGeometry args={[0.03, 2.4, 0.03]} />
        </mesh>
      ))}
      <pointLight position={[-1.3, 1.4, -1.6]} intensity={5} distance={4} color="#ffb869" />
      <pointLight position={[1.3, 1.4, -1.6]} intensity={5} distance={4} color="#ffb869" />

      {/* three framed posters */}
      {[-0.45, 0.25, 0.95].map((x, i) => (
        <group key={i} position={[x - 0.25, 1.62, -1.88]}>
          <Part size={[0.6, 0.78, 0.035]} pos={[0, 0, 0]} material={frameMat} />
          <mesh position={[0, 0, 0.019]}>
            <planeGeometry args={[0.52, 0.7]} />
            <meshStandardMaterial map={tex.posters[i]} roughness={0.9} />
          </mesh>
        </group>
      ))}
      </group>

      <group ref={leftRef}>
        <mesh geometry={box(0.12, 2.55, 4.3)} material={wall} position={[-2.29, 1.275, 0]} receiveShadow castShadow />
        <Shelves />
      </group>
    </group>
  );
}

type WallRefs = { back: React.RefObject<THREE.Group>; left: React.RefObject<THREE.Group> };

function Set({ walls }: { walls: WallRefs }) {
  const tex = useTextures();
  return (
    <group>
      <Room tex={tex} backRef={walls.back} leftRef={walls.left} />
      <Armchair pos={[-1.2, 0, -0.35]} rotY={0.55} tex={tex} />
      <Armchair pos={[1.2, 0, -0.35]} rotY={-0.55} tex={tex} />
      <SideTable />
      <Palm pos={[-0.55, 0, -1.5]} />
      <Softbox pos={[-1.95, 0, 0.75]} rotY={0.95} />
      <Softbox pos={[1.95, 0, 0.75]} rotY={-0.95} />
      <MicStand pos={[-1.55, 0, 0.55]} rotY={0.1} />
      <MicStand pos={[1.55, 0, 0.55]} rotY={Math.PI - 0.1} />
      <CameraRig pos={[0, 0, 1.55]} />
    </group>
  );
}

/* ───────────── stage ───────────── */

function ContactShadow() {
  const tex = useMemo(
    () =>
      canvasTex(256, 256, (g) => {
        const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        gr.addColorStop(0, 'rgba(0,0,0,0.55)');
        gr.addColorStop(0.5, 'rgba(0,0,0,0.22)');
        gr.addColorStop(0.8, 'rgba(0,0,0,0.04)');
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 256, 256);
      }),
    [],
  );
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.16, 0]}>
      <planeGeometry args={[7.6, 7.2]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.32;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Turntable({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const walls: WallRefs = { back: useRef<THREE.Group>(null), left: useRef<THREE.Group>(null) };
  const angle = useRef(START);
  const cam = useRef(new THREE.Vector3());
  useFrame(({ camera }, dt) => {
    const target = START + THREE.MathUtils.clamp(progress.get(), 0, 1) * TURNS;
    // ease toward the scroll position so the turn glides rather than snaps
    angle.current = reduced ? target : angle.current + (target - angle.current) * (1 - Math.exp(-dt * 7));
    const g = ref.current;
    if (!g) return;
    g.rotation.y = angle.current;
    // where the camera is, in the room's own coordinates: hide a wall while it is on the camera's side
    g.updateMatrixWorld();
    cam.current.copy(camera.position);
    g.worldToLocal(cam.current);
    if (walls.back.current) walls.back.current.visible = cam.current.z > -2.1;
    if (walls.left.current) walls.left.current.visible = cam.current.x > -2.3;
  });
  return (
    <group ref={ref}>
      <Set walls={walls} />
    </group>
  );
}

export default function StudioSetScene({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className}>
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 4.8, 10.8], fov: 29, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, camera }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          camera.lookAt(0, 0.85, 0);
        }}
      >
        <Environment />
        <hemisphereLight args={['#ffe9cf', '#2a1d14', 0.7]} />
        <directionalLight
          position={[3.5, 6, 4.5]}
          intensity={2.2}
          color="#ffe2bb"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-near={1}
          shadow-camera-far={20}
          shadow-camera-left={-4.2}
          shadow-camera-right={4.2}
          shadow-camera-top={4.2}
          shadow-camera-bottom={-4.2}
          shadow-bias={-0.0006}
          shadow-radius={4}
        />
        <directionalLight position={[-4, 3, 3]} intensity={0.5} color="#b8c6ff" />
        <ContactShadow />
        <Turntable progress={progress} reduced={reduced} />
      </Canvas>
    </div>
  );
}
