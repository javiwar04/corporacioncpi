import type { PropertyUnit } from "./types";
import { imanaAvailableUnit } from "./imana";
import { formatArea, formatUsd } from "@/lib/format";

// ─────────────────────────────────────────────────────────────
// IMANA — 12 bodegas industriales. Complejo real en Santa Elena, Flores, Petén.
// Geometría tomada del PLANO OFICIAL (imana.gt → PLANO-IMANA_v2); los polígonos
// se dibujan sobre la imagen real del plano (viewBox 1332×665).
//
// DISPONIBILIDAD, ÁREAS Y PRECIOS salen de `imana.ts` (propuesta de noviembre
// 2026): una bodega está disponible si y solo si aparece en `imanaAvailable`.
// Hoy: disponibles 4, 5, 6, 8, 9 · vendidas 1, 2, 3, 7, 10, 11, 12.
// De las vendidas no hay áreas oficiales, así que no se publican.
// ─────────────────────────────────────────────────────────────

type Seed = {
  n: number;
  points: string;
  cx: number;
  cy: number;
  phase: "norte" | "sur";
  /** El plano oficial ya trae impresa la banda «VENDIDO» sobre esta bodega. */
  printedSoldBand?: boolean;
};

const seeds: Seed[] = [
  // Frente Norte (fila superior)
  { n: 1, points: "183,45 472,45 472,148 183,148", cx: 327, cy: 96, phase: "norte", printedSoldBand: true },
  { n: 2, points: "183,150 472,150 472,235 183,235", cx: 327, cy: 192, phase: "norte", printedSoldBand: true },
  { n: 3, points: "480,88 692,88 692,235 480,235", cx: 586, cy: 161, phase: "norte" },
  { n: 4, points: "700,88 906,88 906,235 700,235", cx: 803, cy: 161, phase: "norte" },
  { n: 5, points: "915,88 1120,88 1120,235 915,235", cx: 1017, cy: 161, phase: "norte" },
  { n: 6, points: "1128,88 1216,88 1216,235 1128,235", cx: 1172, cy: 161, phase: "norte" },
  { n: 7, points: "1220,88 1322,88 1322,235 1220,235", cx: 1271, cy: 161, phase: "norte" },
  // Frente Sur (fila inferior)
  { n: 8, points: "1128,430 1322,430 1322,638 1128,638", cx: 1225, cy: 534, phase: "sur" },
  { n: 9, points: "915,430 1120,430 1120,638 915,638", cx: 1017, cy: 534, phase: "sur" },
  { n: 10, points: "700,430 906,430 906,638 700,638", cx: 803, cy: 534, phase: "sur", printedSoldBand: true },
  { n: 11, points: "480,430 692,430 692,638 480,638", cx: 586, cy: 534, phase: "sur", printedSoldBand: true },
  { n: 12, points: "183,430 472,430 472,638 183,638", cx: 327, cy: 534, phase: "sur", printedSoldBand: true },
];

const m2 = (n: number) => formatArea(n)!;
const usd = formatUsd;

export const imanaUnits: PropertyUnit[] = seeds.map((s): PropertyUnit => {
  const code = `Bodega ${s.n}`;
  const a = imanaAvailableUnit(s.n);
  const base = {
    id: `imana-b${s.n}`,
    projectId: "imana",
    code,
    name: code,
    phase: s.phase === "norte" ? "Frente Norte" : "Frente Sur",
    currency: "USD",
    coverImage: "/imana/render-1.webp",
    polygonPoints: s.points,
    position: { x: s.cx, y: s.cy },
    printedSoldBand: s.printedSoldBand,
  };

  if (!a) {
    return { ...base, status: "sold", priceConfirmed: false, description: "Bodega vendida." };
  }

  return {
    ...base,
    status: "available",
    // Construcción = nave + oficina + mezzanine (el parqueo es área exterior).
    constructionArea: a.bodega + a.oficina + a.mezzanine,
    officeArea: a.oficina,
    price: a.venta.precio,
    priceConfirmed: true,
    featured: true,
    description:
      `Nave de ${m2(a.bodega)} + oficina de ${m2(a.oficina)} + mezzanine de ${m2(a.mezzanine)} + parqueo de ${m2(a.parqueo)}: ` +
      `${m2(a.total)} de área cobrable. Venta a ${usd(a.venta.precioM2)}/m² (más impuestos y gastos legales). ` +
      `Renta: ${usd(a.renta.mensual, true)} al mes + IVA (${usd(a.renta.tarifaM2, true)}/m² sobre ${m2(a.renta.areaSinParqueo)} + parqueo a US$1.50/m²).`,
    gallery: ["/imana/render-1.webp", "/imana/interior-bodega.webp", "/imana/oficina-mezzanine.webp", "/imana/fachada.webp"],
  };
});
