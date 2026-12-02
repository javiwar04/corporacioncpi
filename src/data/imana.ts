// ─────────────────────────────────────────────────────────────
// IMANA — contenido comercial y de mercado.
// Fuente: «IMANA_Noviembre_2026_Areas_Corregidas.pdf» (propuesta de inversión,
// noviembre 2026). Se usan las ÁREAS CORREGIDAS que muestra el documento
// (721 / 94 / 94 / 139 = 1,048 m², etc.); el PDF conserva debajo una capa con
// las áreas anteriores (727.56 m²…) que NO deben usarse.
// Todas las filas fueron verificadas: bodega + oficina + mezzanine + parqueo =
// área cobrable; venta = cobrable × US$/m²; renta = (cobrable − parqueo) ×
// tarifa + parqueo × US$1.50.
// ─────────────────────────────────────────────────────────────

import type { IconName } from "@/components/ui/Icon";

export interface ImanaAvailableUnit {
  n: number;
  /** m² de nave de bodega */
  bodega: number;
  oficina: number;
  mezzanine: number;
  parqueo: number;
  /** área cobrable = bodega + oficina + mezzanine + parqueo */
  total: number;
  venta: { precioM2: number; precio: number };
  renta: { areaSinParqueo: number; tarifaM2: number; parqueo: number; mensual: number };
}

export const imanaAvailable: ImanaAvailableUnit[] = [
  {
    n: 4, bodega: 721, oficina: 94, mezzanine: 94, parqueo: 139, total: 1048,
    venta: { precioM2: 800, precio: 838400 },
    renta: { areaSinParqueo: 909, tarifaM2: 6, parqueo: 208.5, mensual: 5662.5 },
  },
  {
    n: 5, bodega: 721, oficina: 94, mezzanine: 94, parqueo: 139, total: 1048,
    venta: { precioM2: 800, precio: 838400 },
    renta: { areaSinParqueo: 909, tarifaM2: 6, parqueo: 208.5, mensual: 5662.5 },
  },
  {
    n: 6, bodega: 360, oficina: 48, mezzanine: 48, parqueo: 70, total: 526,
    venta: { precioM2: 900, precio: 473400 },
    renta: { areaSinParqueo: 456, tarifaM2: 6.5, parqueo: 105, mensual: 3069 },
  },
  {
    n: 8, bodega: 621, oficina: 94, mezzanine: 94, parqueo: 122, total: 931,
    venta: { precioM2: 800, precio: 744800 },
    renta: { areaSinParqueo: 809, tarifaM2: 6, parqueo: 183, mensual: 5037 },
  },
  {
    n: 9, bodega: 721, oficina: 94, mezzanine: 94, parqueo: 139, total: 1048,
    venta: { precioM2: 800, precio: 838400 },
    renta: { areaSinParqueo: 909, tarifaM2: 6, parqueo: 208.5, mensual: 5662.5 },
  },
];

export function imanaAvailableUnit(n: number) {
  return imanaAvailable.find((u) => u.n === n);
}

/** Totales del inventario disponible (fila TOTAL del documento). */
export const imanaTotals = imanaAvailable.reduce(
  (t, u) => ({
    bodega: t.bodega + u.bodega,
    oficina: t.oficina + u.oficina,
    mezzanine: t.mezzanine + u.mezzanine,
    parqueo: t.parqueo + u.parqueo,
    total: t.total + u.total,
  }),
  { bodega: 0, oficina: 0, mezzanine: 0, parqueo: 0, total: 0 }
);

export const imanaPricing = {
  ventaDesdeM2: Math.min(...imanaAvailable.map((u) => u.venta.precioM2)),
  rentaDesdeM2: Math.min(...imanaAvailable.map((u) => u.renta.tarifaM2)),
  parqueoRentaM2: 1.5,
  reserva: 10000,
  vigencia: "Noviembre 2026",
  notasVenta: "Precios de referencia, más impuestos y gastos legales correspondientes.",
  notasRenta: [
    "Renta mensual sobre bodega, oficina y mezzanine; el parqueo se cobra aparte a US$1.50/m².",
    "Valores mensuales más IVA. Mantenimiento, servicios, seguros y consumos adicionales según el contrato definitivo.",
  ],
  // En el documento la reserva figura dentro del modelo de RENTA; no se afirma para venta.
  disclaimer:
    "Precios y disponibilidad referenciales hasta la formalización contractual. No constituye oferta irrevocable ni garantía de rentabilidad o plusvalía.",
};

// ── El complejo en cifras ────────────────────────────────────
export const imanaFacts = [
  { value: "20,000 v²", label: "área del complejo" },
  { value: "84 m", label: "de frente a la CA-13" },
  { value: "166 m", label: "de fondo" },
  { value: "15 m", label: "de boulevard interno" },
  { value: "8 m", label: "de altura al hombro" },
  { value: "7 min", label: "del casco urbano" },
];

// ── Ubicación ────────────────────────────────────────────────
export const imanaLocation = {
  colindancias: ["Pepsi", "Brigada de Infantería", "Multiperfiles"],
  usoSuelo: "Expansión urbana · uso mixto comercio-industria (PDM-OT)",
  puntos: [
    "Sobre la Carretera CA-13, la ruta hacia Melchor de Mencos y Belice",
    "A 5 minutos del Aeropuerto Internacional Mundo Maya",
    "A 7 minutos del casco urbano de Flores – Santa Elena",
  ],
  corredores: [
    { name: "Flores – Santa Elena", desc: "Núcleo de consumo y servicios" },
    { name: "Poptún", desc: "Corredor sur" },
    { name: "Melchor de Mencos", desc: "Corredor este · Belice" },
    { name: "Sur de México", desc: "Conexión hacia Chiapas y Tabasco" },
  ],
};

// ── Por qué Petén (tesis de inversión) ───────────────────────
// Cifras del estudio de mercado de CABI Data Analytics citado en el documento.
export const imanaMarketSource = "CABI Data Analytics, octubre 2026.";

export const imanaMarket = {
  ranking: { value: "#1 de 340", label: "municipios del país en Demografía y Mercado", detail: "Flores obtiene 79.8 / 100 puntos" },
  conurbacion: {
    title: "La ciudad real es la conurbación",
    text: "Flores, Santa Elena, San Benito y San Andrés funcionan como una sola área económica. Con apenas 21% de la población departamental concentran cerca del 43% del consumo familiar de Petén.",
    stats: [
      { value: "138,424", label: "habitantes" },
      { value: "33,367", label: "familias" },
      { value: "Q1,803 MM", label: "consumo familiar anual" },
      { value: "43%", label: "del consumo de Petén" },
    ],
  },
  pillars: [
    {
      kicker: "Momento demográfico",
      title: "Años de mayor formación de hogares",
      text: "Población joven → nuevos hogares → equipamiento → consumo recurrente. Los primeros años del hogar concentran compras de bienes durables que requieren inventario, reposición y distribución.",
      stats: [
        { value: "27.1 años", label: "edad promedio en Petén" },
        { value: "2026 – 2035", label: "ventana de captura de consumo" },
      ],
    },
    {
      kicker: "Demanda latente",
      title: "El hogar petenero todavía se está equipando",
      text: "Más categorías en expansión significan más inventario y mayor necesidad de almacenamiento profesional cerca del consumidor: electrodomésticos, muebles y bienes voluminosos.",
      stats: [
        { value: "20,414", label: "hogares sin lavadora" },
        { value: "10,802", label: "hogares sin refrigeradora" },
      ],
    },
    {
      kicker: "Geografía comercial",
      title: "Inventario centralizado + ruta",
      text: "Petén es enorme, pero su mercado está concentrado: dentro de 5 km viven unas 60,368 personas. Para productos voluminosos conviene tener stock cerca del núcleo y despachar hacia el resto del corredor.",
      stats: [
        { value: "35,854 km²", label: "extensión de Petén" },
        { value: "75%", label: "del mercado de Flores en 5 km" },
      ],
    },
    {
      kicker: "Plataforma regional",
      title: "Nodo logístico del norte, Belice y el sur de México",
      text: "CABI identifica la logística y distribución regional como una oportunidad concreta para Petén. IMANA no crea artificialmente un mercado: desarrolla infraestructura formal dentro del nodo que los datos señalan como base natural de distribución.",
      stats: [
        { value: "2026 – 2027", label: "ventana de posicionamiento" },
        { value: "2028 – 2035", label: "expansión de retail y consumo" },
      ],
    },
  ],
  disclaimer:
    "La hoja de ruta de CABI es una lectura de mercado y no una promesa de apreciación de un inmueble específico.",
};

// ── Avance de obra (fotos reales, la más reciente primero) ───
export const imanaProgressGallery = [
  "/imana/avance-9.webp", // dron · noviembre 2026
  "/imana/fachada.webp", // fachada exterior · noviembre 2026
  "/imana/interior-bodega.webp", // interior de bodega · noviembre 2026
  "/imana/avance-7.webp", // dron · julio 2026
  "/imana/avance-8.webp", // dron · julio 2026
  "/imana/avance-1.webp",
  "/imana/avance-2.webp",
  "/imana/avance-3.webp",
  "/imana/avance-4.webp",
  "/imana/avance-5.webp",
  "/imana/avance-6.webp",
];

// ── Especificaciones del producto ────────────────────────────
export const imanaSpecs: { icon: IconName; title: string; text: string }[] = [
  { icon: "ruler", title: "Altura", text: "8 m de altura al hombro" },
  { icon: "building", title: "Estructura", text: "Marcos principales de acero WF y lámina troquelada calibre 24" },
  { icon: "grid", title: "Muros", text: "Block reforzado hasta 2 m de altura y cerramientos industriales" },
  { icon: "layers", title: "Pavimento", text: "Concreto industrial de 4,000 psi para cargas pesadas" },
  { icon: "truck", title: "Acceso de carga", text: "Portón tipo cortina industrial con acceso peatonal" },
  { icon: "road", title: "Circulación", text: "Boulevard interno de 15 m y áreas de maniobra para transporte de hasta 53 pies" },
  { icon: "workflow", title: "Oficina y mezzanine", text: "Área administrativa integrada en cada bodega, con dos baños" },
  { icon: "water", title: "Servicios", text: "Pozo propio de agua potable, biodigestor e instalaciones hidrosanitarias y eléctricas" },
  { icon: "shield", title: "Seguridad", text: "Circuito cerrado, garita de ingreso y control de acceso digital" },
];
