"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import type { Project, PropertyUnit } from "@/data/types";
import { statusMeta } from "@/lib/status";
import { formatArea } from "@/lib/format";

// Maqueta 3D de IMANA, modelada a partir de las FOTOS REALES de obra (nov. 2026):
// · muros de panel metálico acanalado gris claro, con remate (parapeto) plano;
// · techo blanco a dos aguas con franjas de tragaluz;
// · franjas azules verticales en las esquinas del frente;
// · ventanal angular (trapecio) con marco gris y dos filas de ventanas:
//   oficina abajo y mezzanine arriba;
// · portón enrollable gris y puerta peatonal;
// · panel azul inclinado con marco gris en los costados;
// · plaza de concreto con juntas, garita con talanqueras y tótem IMANA.
// La geometría sale de los polígonos del plano oficial.

const S = 0.02; // escala plano → mundo
const WALL_H = 1.75; // altura a alero (≈ 8 m reales, en proporción al frente)
const PITCH = 0.1; // pendiente del techo

const C = {
  wall: "#E7EAEE",
  wallShade: "#D9DDE2",
  blue: "#1B4FB0",
  frame: "#8C939B",
  roof: "#F1F2F3",
  skylight: "#BFD3E6",
  door: "#A9AFB6",
  concrete: "#CFCDC6",
  asphalt: "#8E8F8C",
  grass: "#7FA25A",
  trunk: "#6B5133",
  leaf: "#4F7F3A",
  leaf2: "#5E9245",
  gold: "#E9A13C",
};

function parsePoly(points?: string): [number, number][] {
  if (!points) return [];
  return points.trim().split(/\s+/).map((p) => {
    const [x, y] = p.split(",").map(Number);
    return [x, y] as [number, number];
  });
}
function bbox(pts: [number, number][]) {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

// ── Texturas procedurales (canvas) ─────────────────────────────
function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function useTextures() {
  return useMemo(() => {
    // Panel acanalado vertical
    const corrugated = canvasTexture(64, 8, (ctx) => {
      ctx.fillStyle = C.wall;
      ctx.fillRect(0, 0, 64, 8);
      for (let x = 0; x < 64; x += 8) {
        ctx.fillStyle = "rgba(60,70,85,0.10)";
        ctx.fillRect(x, 0, 2, 8);
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillRect(x + 3, 0, 1, 8);
      }
    });
    corrugated.wrapS = corrugated.wrapT = THREE.RepeatWrapping;

    // Panel azul acanalado
    const blueRib = canvasTexture(32, 8, (ctx) => {
      ctx.fillStyle = C.blue;
      ctx.fillRect(0, 0, 32, 8);
      for (let x = 0; x < 32; x += 8) {
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.fillRect(x, 0, 2, 8);
        ctx.fillStyle = "rgba(255,255,255,0.15)";
        ctx.fillRect(x + 4, 0, 1, 8);
      }
    });
    blueRib.wrapS = blueRib.wrapT = THREE.RepeatWrapping;

    // Ventanal: vidrio oscuro con perfilería blanca, 2 filas (oficina + mezzanine)
    const windows = canvasTexture(512, 256, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, "#5C6B7A");
      g.addColorStop(1, "#2F3A46");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 256);
      // reflejo diagonal
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      ctx.beginPath();
      ctx.moveTo(60, 0); ctx.lineTo(200, 0); ctx.lineTo(80, 256); ctx.lineTo(-60, 256);
      ctx.fill();
      ctx.strokeStyle = "#F4F5F6";
      ctx.lineWidth = 7;
      // franja ciega entre niveles (losa del mezzanine)
      ctx.fillStyle = "#7D858E";
      ctx.fillRect(0, 108, 512, 34);
      for (let x = 0; x <= 512; x += 512 / 10) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 108); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, 142); ctx.lineTo(x, 256); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(0, 54); ctx.lineTo(512, 54); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 252); ctx.lineTo(512, 252); ctx.stroke();
    });

    // Portón enrollable
    const rollup = canvasTexture(16, 64, (ctx) => {
      ctx.fillStyle = C.door;
      ctx.fillRect(0, 0, 16, 64);
      for (let y = 0; y < 64; y += 4) {
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.fillRect(0, y, 16, 1);
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.fillRect(0, y + 2, 16, 1);
      }
    });

    // Concreto con juntas
    const concrete = canvasTexture(128, 128, (ctx) => {
      ctx.fillStyle = C.concrete;
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.04})`;
        ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
      }
      ctx.fillStyle = "rgba(70,70,65,0.28)";
      ctx.fillRect(0, 0, 128, 1.5);
      ctx.fillRect(0, 0, 1.5, 128);
    });
    concrete.wrapS = concrete.wrapT = THREE.RepeatWrapping;

    // Tótem IMANA
    const totem = canvasTexture(128, 512, (ctx) => {
      ctx.fillStyle = "#F4F5F6";
      ctx.fillRect(0, 0, 128, 512);
      ctx.fillStyle = C.blue;
      ctx.fillRect(0, 0, 128, 110);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "italic bold 34px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("IMANA", 64, 68);
      ctx.fillStyle = "#1B2A4A";
      ctx.font = "bold 15px sans-serif";
      for (let i = 1; i <= 12; i++) ctx.fillText(`BODEGA ${i}`, 64, 130 + i * 29);
    });

    return { corrugated, blueRib, windows, rollup, concrete, totem };
  }, []);
}
type Tex = ReturnType<typeof useTextures>;

function repeated(base: THREE.Texture, rx: number, ry = 1) {
  const t = base.clone();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

// Trapecio (más ancho abajo), con origen en el centro de la base.
function trapezoid(wBottom: number, wTop: number, h: number, shiftTop = 0) {
  const s = new THREE.Shape();
  s.moveTo(-wBottom / 2, 0);
  s.lineTo(wBottom / 2, 0);
  s.lineTo(wTop / 2 + shiftTop, h);
  s.lineTo(-wTop / 2 + shiftTop, h);
  s.closePath();
  return s;
}

// ── Bodega ─────────────────────────────────────────────────────
function BodegaBuilding({
  unit,
  W,
  H,
  tex,
  dim,
  selected,
  onSelect,
}: {
  unit: PropertyUnit;
  W: number;
  H: number;
  tex: Tex;
  dim: boolean;
  selected: boolean;
  onSelect: (u: PropertyUnit) => void;
}) {
  const [hover, setHover] = useState(false);
  const pts = useMemo(() => parsePoly(unit.polygonPoints), [unit.polygonPoints]);
  const b = pts.length >= 3 ? bbox(pts) : null;
  const m = statusMeta(unit.status);
  const selectable = m.selectable;

  const fw = b ? (b.maxX - b.minX) * S : 3;
  const fd = b ? (b.maxY - b.minY) * S : 3;
  const bw = fw * 0.94;
  const bd = fd * 0.8;
  const rise = (bw / 2) * Math.tan(PITCH);
  const hp = WALL_H + rise + 0.1; // altura del parapeto

  // Ventanal y portón en proporción al frente
  const gW = Math.min(bw * 0.42, 2.3);
  const gH = WALL_H * 0.78;
  const gX = -bw * 0.06;
  const dW = Math.min(bw * 0.2, 1.1);
  const dX = bw * 0.3;
  const sidePanel = Math.min(bd * 0.45, 2.2);

  const parts = useMemo(() => {
    const outer = trapezoid(gW + 0.16, gW * 0.62 + 0.16, gH + 0.1, gW * 0.06);
    const inner = trapezoid(gW, gW * 0.62, gH, gW * 0.06);
    const frameShape = outer.clone();
    frameShape.holes = [new THREE.Path(inner.getPoints())];

    const glassGeo = new THREE.ShapeGeometry(inner);
    // UV de ShapeGeometry = coordenadas del shape → normalizar a 0..1
    const uv = glassGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / gW + 0.5, uv.getY(i) / gH);

    const side = trapezoid(sidePanel, sidePanel * 0.55, WALL_H * 0.82, -sidePanel * 0.18);
    const sideOuter = trapezoid(sidePanel + 0.14, sidePanel * 0.55 + 0.14, WALL_H * 0.82 + 0.08, -sidePanel * 0.18);

    return {
      frameShape,
      glassGeo,
      side,
      sideOuter,
      front: repeated(tex.corrugated, bw * 3.2, 1),
      sideWall: repeated(tex.corrugated, bd * 3.2, 1),
      blue: repeated(tex.blueRib, 1.5, 1),
    };
  }, [gW, gH, sidePanel, bw, bd, tex]);

  if (!b) return null;

  const wx = ((b.minX + b.maxX) / 2 - W / 2) * S;
  const wz = ((b.minY + b.maxY) / 2 - H / 2) * S;
  // El frente mira al patio central (z = 0): Norte (wz < 0) mira +z, Sur mira −z.
  const rot = wz < 0 ? 0 : Math.PI;

  const raised = (hover || selected) && selectable;
  const lift = raised ? 0.22 : 0;
  const wallTint = dim ? C.wallShade : "#ffffff";

  return (
    <group
      position={[wx, lift, wz]}
      onPointerOver={(e) => {
        if (!selectable) return;
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        if (!selectable) return;
        e.stopPropagation();
        onSelect(unit);
      }}
    >
      {/* Pad de estado (disponibilidad) */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[fw + 0.15, fd + 0.15]} />
        <meshStandardMaterial
          color={m.color}
          transparent
          opacity={dim ? 0.08 : raised ? 0.55 : 0.28}
          emissive={m.color}
          emissiveIntensity={raised ? 0.4 : 0.1}
        />
      </mesh>

      <group rotation={[0, rot, 0]}>
        {/* Cuerpo hasta el alero: panel acanalado, frente/fondo y costados con su propia repetición */}
        <mesh position={[0, WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[bw, WALL_H, bd]} />
          <meshStandardMaterial attach="material-0" map={parts.sideWall} color={wallTint} roughness={0.7} metalness={0.15} />
          <meshStandardMaterial attach="material-1" map={parts.sideWall} color={wallTint} roughness={0.7} metalness={0.15} />
          <meshStandardMaterial attach="material-2" color={C.roof} roughness={0.8} />
          <meshStandardMaterial attach="material-3" color={C.wall} />
          <meshStandardMaterial attach="material-4" map={parts.front} color={wallTint} roughness={0.7} metalness={0.15} />
          <meshStandardMaterial attach="material-5" map={parts.front} color={wallTint} roughness={0.7} metalness={0.15} />
        </mesh>

        {/* Parapeto: remate plano que oculta el techo desde la calle (como en la foto) */}
        {[1, -1].map((sz) => (
          <mesh key={`pz${sz}`} position={[0, WALL_H + (hp - WALL_H) / 2, (sz * (bd - 0.06)) / 2]} castShadow>
            <boxGeometry args={[bw, hp - WALL_H, 0.06]} />
            <meshStandardMaterial map={parts.front} color={wallTint} roughness={0.7} metalness={0.15} />
          </mesh>
        ))}
        {[1, -1].map((sx) => (
          <mesh key={`px${sx}`} position={[(sx * (bw - 0.06)) / 2, WALL_H + (hp - WALL_H) / 2, 0]} castShadow>
            <boxGeometry args={[0.06, hp - WALL_H, bd]} />
            <meshStandardMaterial color={wallTint === "#ffffff" ? C.wall : C.wallShade} roughness={0.7} />
          </mesh>
        ))}

        {/* Techo blanco a dos aguas (cumbrera de frente a fondo), dentro del parapeto */}
        {[-1, 1].map((sx) => (
          <group key={sx} position={[(sx * bw) / 4, WALL_H + rise / 2, 0]} rotation={[0, 0, -sx * PITCH]}>
            <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[bw / 2 / Math.cos(PITCH) - 0.04, 0.04, bd - 0.1]} />
              <meshStandardMaterial color={C.roof} roughness={0.55} metalness={0.25} />
            </mesh>
            {/* Tragaluces */}
            {[-0.32, -0.1, 0.12, 0.34].map((f) => (
              <mesh key={f} position={[0, 0.045, f * bd]}>
                <boxGeometry args={[bw / 2 - 0.25, 0.01, 0.08]} />
                <meshStandardMaterial color={C.skylight} roughness={0.2} metalness={0.1} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Franjas azules verticales en las esquinas del frente */}
        {[
          { x: -bw / 2 + bw * 0.08, w: bw * 0.16 },
          { x: bw / 2 - bw * 0.035, w: bw * 0.07 },
        ].map((p, i) => (
          <mesh key={i} position={[p.x, hp / 2 + 0.02, bd / 2 - 0.05]} castShadow>
            <boxGeometry args={[p.w, hp + 0.04, 0.16]} />
            <meshStandardMaterial map={parts.blue} roughness={0.5} metalness={0.25} />
          </mesh>
        ))}

        {/* Ventanal angular: marco gris + vidrio con 2 niveles (oficina / mezzanine) */}
        <group position={[gX, 0.01, bd / 2]}>
          <mesh position={[0, 0, 0]} castShadow>
            <extrudeGeometry args={[parts.frameShape, { depth: 0.12, bevelEnabled: false }]} />
            <meshStandardMaterial color={C.frame} roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.02]} geometry={parts.glassGeo}>
            <meshStandardMaterial map={tex.windows} roughness={0.15} metalness={0.4} />
          </mesh>
        </group>

        {/* Portón enrollable + puerta peatonal */}
        <mesh position={[dX, (WALL_H * 0.66) / 2, bd / 2 + 0.012]}>
          <planeGeometry args={[dW, WALL_H * 0.66]} />
          <meshStandardMaterial map={tex.rollup} roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[dX, WALL_H * 0.66 + 0.04, bd / 2 + 0.04]}>
          <boxGeometry args={[dW + 0.06, 0.08, 0.08]} />
          <meshStandardMaterial color={C.frame} />
        </mesh>
        <mesh position={[dX - dW / 2 - 0.16, 0.2, bd / 2 + 0.012]}>
          <planeGeometry args={[0.16, 0.4]} />
          <meshStandardMaterial color="#5E666F" roughness={0.6} />
        </mesh>

        {/* Panel azul inclinado con marco gris en ambos costados */}
        {[-1, 1].map((sx) => (
          <group key={sx} position={[(sx * bw) / 2, 0.01, bd / 2 - sidePanel / 2 - 0.35]} rotation={[0, (sx * Math.PI) / 2, 0]}>
            <mesh position={[0, 0, 0.005]}>
              <shapeGeometry args={[parts.sideOuter]} />
              <meshStandardMaterial color={C.frame} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0.04, 0.012]}>
              <shapeGeometry args={[parts.side]} />
              <meshStandardMaterial color={C.blue} roughness={0.5} metalness={0.2} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}

        {/* Parqueo frente a la bodega: líneas de estacionamiento */}
        {[-0.3, -0.1, 0.1].map((f) => (
          <mesh key={f} position={[f * bw - bw * 0.06, 0.012, bd / 2 + 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.03, 0.5]} />
            <meshBasicMaterial color="#F2F2EE" />
          </mesh>
        ))}
      </group>

      {/* Etiqueta flotante */}
      {selectable && !dim && (
        <Html position={[0, hp + 0.8, 0]} center distanceFactor={22} occlude={false}>
          <div
            style={{
              padding: "3px 9px",
              borderRadius: 999,
              background: selected ? C.gold : "rgba(8,5,62,0.92)",
              color: selected ? "#08053E" : "#fff",
              fontSize: 11,
              fontWeight: 700,
              fontFamily: "var(--font-sans),sans-serif",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 14px rgba(8,5,62,0.4)",
              pointerEvents: "none",
            }}
          >
            {unit.code.replace("Bodega ", "B")}
            {unit.constructionArea ? ` · ${formatArea(unit.constructionArea)}` : ""}
          </div>
        </Html>
      )}
    </group>
  );
}

// Talanquera (barrera): poste + brazo horizontal que cruza el carril.
function Talanquera({ position, dir = 1 }: { position: [number, number, number]; dir?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.16, 0.7, 0.16]} />
        <meshStandardMaterial color="#F2C230" />
      </mesh>
      <mesh position={[0, 0.62, dir * 0.85]} castShadow>
        <boxGeometry args={[0.06, 0.06, 1.7]} />
        <meshStandardMaterial color="#E23B3B" />
      </mesh>
    </group>
  );
}

// Garita: mismo lenguaje que las bodegas (blanco + azul + vidrio).
function Garita({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color={C.wall} roughness={0.8} />
      </mesh>
      <mesh position={[0.62, 0.6, 0]} castShadow>
        <boxGeometry args={[0.06, 1.2, 1.2]} />
        <meshStandardMaterial color={C.blue} />
      </mesh>
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 1.5]} />
        <meshStandardMaterial color={C.roof} />
      </mesh>
      <mesh position={[0, 0.75, 0.61]}>
        <boxGeometry args={[0.8, 0.45, 0.03]} />
        <meshStandardMaterial color="#3C4855" metalness={0.4} roughness={0.2} />
      </mesh>
    </group>
  );
}

// Tótem de ingreso con el listado de bodegas (como en el render oficial).
function Totem({ position, tex }: { position: [number, number, number]; tex: Tex }) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.7, 2.8, 0.14]} />
        <meshStandardMaterial attach="material-0" color={C.gold} />
        <meshStandardMaterial attach="material-1" color={C.gold} />
        <meshStandardMaterial attach="material-2" color={C.blue} />
        <meshStandardMaterial attach="material-3" color={C.blue} />
        <meshStandardMaterial attach="material-4" map={tex.totem} />
        <meshStandardMaterial attach="material-5" color={C.blue} />
      </mesh>
    </group>
  );
}

// Árbol de hoja ancha (vegetación de Petén).
function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1.1, 6]} />
        <meshStandardMaterial color={C.trunk} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color={C.leaf} roughness={1} flatShading />
      </mesh>
      <mesh position={[0.35, 1.15, 0.2]} castShadow>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial color={C.leaf2} roughness={1} flatShading />
      </mesh>
      <mesh position={[-0.3, 1.2, -0.25]} castShadow>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color={C.leaf2} roughness={1} flatShading />
      </mesh>
    </group>
  );
}

// Libera el contexto WebGL al desmontar (evita que se acumulen contextos
// al alternar entre Plano 2D y Maqueta 3D).
function ContextDisposer() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    return () => {
      try {
        gl.forceContextLoss();
        gl.dispose();
      } catch {
        /* noop */
      }
    };
  }, [gl]);
  return null;
}

function Scene({
  project,
  selectedId,
  matchedIds,
  onSelect,
}: {
  project: Project;
  selectedId?: string;
  matchedIds: Set<string>;
  onSelect: (u: PropertyUnit) => void;
}) {
  const tex = useTextures();
  const W = project.masterplanWidth ?? 1332;
  const H = project.masterplanHeight ?? 665;
  const worldW = W * S;
  const worldH = H * S;

  const plaza = useMemo(() => repeated(tex.concrete, (worldW + 3) / 1.2, (worldH + 3) / 1.2), [tex, worldW, worldH]);

  // Borde oeste del complejo (donde está el ingreso, según el plano)
  const entranceX = useMemo(() => {
    const xs = project.units
      .map((u) => parsePoly(u.polygonPoints))
      .filter((p) => p.length >= 3)
      .map((p) => (bbox(p).minX - W / 2) * S);
    return xs.length ? Math.min(...xs) : -worldW / 2;
  }, [project.units, W, worldW]);

  const trees = useMemo(() => {
    const arr: { pos: [number, number, number]; s: number }[] = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 26; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = -worldW / 2 - 2 + rnd() * (worldW + 4);
      const z = side * (worldH / 2 + 1.4 + rnd() * 3);
      arr.push({ pos: [x, 0, z], s: 0.9 + rnd() * 0.8 });
    }
    return arr;
  }, [worldW, worldH]);

  return (
    <>
      <color attach="background" args={["#B9D0E8"]} />
      <fog attach="fog" args={["#CFDCEB", 32, 75]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#EEF4FF", "#8A9A70", 0.65]} />
      <directionalLight
        position={[14, 22, 12]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
      />

      {/* Césped perimetral */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[worldW + 18, worldH + 18]} />
        <meshStandardMaterial color={C.grass} roughness={1} />
      </mesh>
      {/* Plaza de concreto con juntas */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[worldW + 3, worldH + 3]} />
        <meshStandardMaterial map={plaza} roughness={0.95} />
      </mesh>
      {/* Rejilla de drenaje a lo largo del patio */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[worldW - 3, 0.12]} />
        <meshStandardMaterial color="#3A3D40" />
      </mesh>
      {/* Carretera CA-13 (frente oeste) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-worldW / 2 - 6, -0.03, 0]} receiveShadow>
        <planeGeometry args={[3.2, worldH + 18]} />
        <meshStandardMaterial color={C.asphalt} roughness={1} />
      </mesh>

      {project.units.map((u) => (
        <BodegaBuilding
          key={u.id}
          unit={u}
          W={W}
          H={H}
          tex={tex}
          dim={!matchedIds.has(u.id)}
          selected={selectedId === u.id}
          onSelect={onSelect}
        />
      ))}

      {/* Ingreso: garita entre carriles con talanqueras y tótem */}
      <Garita position={[entranceX - 2.1, 0, 0]} />
      <Talanquera position={[entranceX - 1.2, 0, 1.6]} dir={-1} />
      <Talanquera position={[entranceX - 1.2, 0, -1.6]} dir={1} />
      <Totem position={[entranceX - 3.6, 0, 3.4]} tex={tex} />

      {trees.map((t, i) => (
        <Tree key={i} position={t.pos} scale={t.s} />
      ))}
    </>
  );
}

export default function Masterplan3D(props: {
  project: Project;
  selectedId?: string;
  matchedIds: Set<string>;
  onSelect: (u: PropertyUnit) => void;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [-6, 14, 18], fov: 40 }}
      resize={{ offsetSize: true }}
      gl={{ powerPreference: "default", failIfMajorPerformanceCaveat: false, antialias: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault(), false);
      }}
      style={{ width: "100%", height: "100%", borderRadius: 12 }}
    >
      <ContextDisposer />
      <Scene {...props} />
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        minDistance={6}
        maxDistance={55}
        minPolarAngle={0.15}
        maxPolarAngle={1.45}
        target={[0, 0.8, 0]}
      />
    </Canvas>
  );
}
