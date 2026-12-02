import { casaFuegoFloorplan, casaTierraAireFloorplan, casaDosCallesFloorplan } from "./floorplans";
import type { Project } from "./types";
import { imanaUnits } from "./units";

// ─────────────────────────────────────────────────────────────
// PROYECTOS — Corporación CPI
// Fuente: brochures oficiales (source-documents/) + artifact IMANA (preliminar).
// Coordenadas marcadas `approximate` = derivadas del texto, NO confirmadas
// (ver CONTENT_TODO.md). Los precios sin confirmar usan priceConfirmed:false.
// ─────────────────────────────────────────────────────────────

// ── Casa Tierra y Casa Aire · Paseo Antigua ─────────────────────
// Fuente: «Casa tierra y Casa Aire.pdf» (presentación «Casa 3 · Paseo Antigua»,
// proyecto 2026) + renders sueltos. Son dos casas con el MISMO diseño; cada una
// tiene su propia ficha y su propio pin para que el cliente las vea como dos opciones.
const TA = "/projects/casa-tierra-y-casa-aire";
function casaPaseoAntigua(n: "Tierra" | "Aire"): Project {
  const slug = `casa-${n.toLowerCase()}`;
  const other = n === "Tierra" ? "Casa Aire" : "Casa Tierra";
  const cover = n === "Tierra" ? `${TA}/cover.webp` : `${TA}/patio-central.webp`;
  const gallery = [
    `${TA}/cover.webp`,
    `${TA}/patio-central.webp`,
    `${TA}/sala-comedor.webp`,
    `${TA}/cocina.webp`,
    `${TA}/dormitorio-master.webp`,
    `${TA}/zaguan-patio.webp`,
    `${TA}/corredor.webp`,
    `${TA}/jardin-posterior.webp`,
    `${TA}/piscina.webp`,
    `${TA}/estar-exterior.webp`,
    `${TA}/dormitorio-2.webp`,
    `${TA}/corredor-privado.webp`,
  ].sort((x, y) => (x === cover ? -1 : y === cover ? 1 : 0));
  return {
    id: slug,
    slug,
    name: `Casa ${n}`,
    tagline: "Vivir Antigua, en Paseo Antigua",
    location: "Residencial Paseo Antigua · Santa Inés del Monte Pulciano, Antigua Guatemala",
    city: "Antigua Guatemala",
    // Aproximadas: las dos casas están en el mismo condominio; se separan unos metros para que cada una tenga su pin.
    coordinates:
      n === "Tierra"
        ? { latitude: 14.5557, longitude: -90.7198, approximate: true }
        : { latitude: 14.5551, longitude: -90.7190, approximate: true },
    status: "en-preventa",
    category: "residencial",
    shortDescription:
      "4 dormitorios (2 máster), piscina, patio central y 413 m² de construcción sobre 450 m² de terreno.",
    description: `Casa ${n} está pensada para vivir Antigua. La sala social tiene chimenea y artesonado de madera, con arcos y acabados tipo estuco veneciano que la conectan al patio; el comedor recibe de 8 a 10 personas. La cocina tiene isla-desayunador con nicho para vinera, espacio para refrigerador twin, torre de hornos y alacena, bajo una linternilla con iluminación cenital. Son 4 dormitorios: dos máster con walk-in closet y tocador, y dos adicionales con baño y clóset, con ducha exterior en el área máster y jardín posterior. Afuera, piscina de 6 × 3 m, estar exterior con barra, horno de pizza y parrilla, corredores, jardín, patio y elementos de calicanto. Comparte diseño con ${other}, también disponible en el mismo condominio.`,
    highlights: [
      "450 m² de terreno · 413 m² de construcción",
      "4 dormitorios: 2 máster con walk-in closet y tocador",
      "Sala con chimenea y artesonado de madera; comedor para 8 a 10 personas",
      "Cocina con isla, vinera y linternilla con luz cenital",
      "Piscina de 6 × 3 m, barra, horno de pizza y parrilla",
      "Condominio con calles de adoquín, garita 24/7 y plaza comercial al ingreso",
    ],
    coverImage: cover,
    gallery,
    amenities: [
      { label: "Calles de adoquín estilo antigüeño", icon: "road" },
      { label: "Garita de seguridad 24/7", icon: "shield" },
      { label: "Pozo propio", icon: "water" },
      { label: "Plaza comercial al ingreso", icon: "building" },
    ],
    hasInteractiveMasterplan: false,
    priceNote: "Más info para precio",
    sourceDocuments: ["Casa tierra y Casa Aire.pdf"],
    units: [
      {
        id: slug,
        projectId: slug,
        code: `Casa ${n}`,
        status: "available",
        bedrooms: 4,
        bathrooms: 4.5,
        levels: 1,
        lotArea: 450,
        constructionArea: 413,
        currency: "USD",
        featured: true,
        description:
          "Construcción de 377 m² en el primer nivel + 40 m² de terraza utilizable; 73 m² de área libre. 4 dormitorios (2 máster), 4 baños privados, baño de visitas, cuarto de servicio, lavandería, garaje, piscina y jardín.",
        coverImage: cover,
        gallery: gallery.slice(1, 8),
        floorPlans: [`${TA}/plan-planta-baja.webp`, `${TA}/plan-techos.webp`],
        interactiveFloorplan: casaTierraAireFloorplan,
      },
    ],
  };
}

export const projects: Project[] = [  // ── RESIDENCIAL: Refugio de la Condesa ───────────────────────
  {
    id: "refugio-de-la-condesa",
    slug: "refugio-de-la-condesa",
    name: "Refugio de la Condesa",
    tagline: "Residencia de autor en el corazón de Antigua",
    location: "Antigua Guatemala · Ingreso por calle Tetuán",
    city: "Antigua Guatemala",
    coordinates: { latitude: 14.5701, longitude: -90.7305, approximate: true },
    status: "en-venta",
    category: "residencial",
    shortDescription:
      "Casa de 4 habitaciones con baño privado, doble altura y mezzanine, a 4 minutos de la plaza Telares.",
    description:
      "Refugio de la Condesa reinterpreta la arquitectura antigüeña con espacios abiertos de doble altura, viga antigua e iluminación arquitectónica. Cada una de sus 4 habitaciones cuenta con baño privado y walk-in closet. La zona social se conecta con una pérgola equipada y un jardín con fuente y búcaro tradicional.",
    highlights: [
      "4 habitaciones con baño privado y walk-in closet",
      "Sala/comedor de doble altura con viga antigua",
      "Pérgola con barra y espacio para churrasquera",
      "Jardín con fuente y búcaro tradicional",
      "A 4 minutos de la plaza comercial Telares",
    ],
    coverImage: "/projects/refugio-de-la-condesa/cover.webp",
    gallery: [
      "/projects/refugio-de-la-condesa/recamara.webp",
      "/projects/refugio-de-la-condesa/sala.webp",
      "/projects/refugio-de-la-condesa/comedor.webp",
      "/projects/refugio-de-la-condesa/cocina.webp",
      "/projects/refugio-de-la-condesa/pergola.webp",
      "/projects/refugio-de-la-condesa/jardin.webp",
      "/projects/refugio-de-la-condesa/obra-aerea.webp",
      "/projects/refugio-de-la-condesa/obra-1.webp",
      "/projects/refugio-de-la-condesa/obra-2.webp",
    ],
    amenities: [
      { label: "Calles de adoquín estilo antigüeño", icon: "road" },
      { label: "Garita de seguridad 24/7", icon: "shield" },
      { label: "Parque con fuente", icon: "tree" },
      { label: "Ubicación privilegiada", icon: "pin" },
    ],
    hasInteractiveMasterplan: false,
    sourceDocuments: [
      "Casa Refugio de la Condesa - CPI - Presentacion Julio - Agosto 2026.pdf",
    ],
    units: [
      {
        id: "rc-modelo",
        projectId: "refugio-de-la-condesa",
        code: "RC-01",
        model: "Refugio de la Condesa",
        status: "available",
        bedrooms: 4,
        bathrooms: 5,
        levels: 2,
        lotArea: 180.7,
        constructionArea: 233,
        price: 575000,
        currency: "USD",
        priceConfirmed: true,
        featured: true,
        description:
          "Precio con impuestos incluidos (vigencia Julio/Agosto 2026). Construcción total 233 m²: primer nivel 145 m² + mezzanine 93 m². Área libre 35.70 m².",
        // Pendiente (CONTENT_TODO): la suma por niveles (238 m²) difiere del total declarado (233 m²).
        coverImage: "/projects/refugio-de-la-condesa/cover.webp",
        gallery: [
          "/projects/refugio-de-la-condesa/recamara.webp",
          "/projects/refugio-de-la-condesa/sala.webp",
          "/projects/refugio-de-la-condesa/comedor.webp",
          "/projects/refugio-de-la-condesa/cocina.webp",
          "/projects/refugio-de-la-condesa/pergola.webp",
          "/projects/refugio-de-la-condesa/jardin.webp",
        ],
        floorPlans: ["/projects/refugio-de-la-condesa/plan-plano-arquitectonico.webp"],
        interactiveFloorplan: [
          {
            id: "rc-nivel-1",
            name: "Planta baja",
            image: "/projects/refugio-de-la-condesa/plan-baja.webp",
            width: 560,
            height: 840,
            rooms: [
              { id: "rc-b-master1", name: "Dormitorio máster 1", kind: "bedroom", polygonPoints: "95,85 255,85 255,220 95,220" },
              { id: "rc-b-simple", name: "Dormitorio simple", kind: "bedroom", polygonPoints: "335,95 495,95 495,235 335,235" },
              { id: "rc-b-patiomec", name: "Patio mecánico", kind: "service", polygonPoints: "260,90 325,90 325,220 260,220" },
              { id: "rc-b-lavanderia", name: "Lavandería + bodega", kind: "service", polygonPoints: "100,240 285,240 285,325 100,325" },
              { id: "rc-b-sala", name: "Sala social", kind: "social", polygonPoints: "90,330 285,330 285,495 90,495" },
              { id: "rc-b-comedor", name: "Comedor", kind: "social", polygonPoints: "95,500 285,500 285,590 95,590" },
              { id: "rc-b-cocina", name: "Cocina", kind: "kitchen", polygonPoints: "90,600 285,600 285,735 90,735" },
              { id: "rc-b-patio", name: "Patio principal", kind: "outdoor", polygonPoints: "300,235 480,235 480,545 300,545" },
              { id: "rc-b-vestibulo", name: "Vestíbulo semi abierto", kind: "circulation", polygonPoints: "280,595 365,595 365,715 280,715" },
              { id: "rc-b-garaje", name: "Garaje", kind: "garage", polygonPoints: "370,555 500,555 500,735 370,735" },
            ],
          },
          {
            id: "rc-nivel-2",
            name: "Planta alta",
            image: "/projects/refugio-de-la-condesa/plan-alta.webp",
            width: 555,
            height: 840,
            rooms: [
              { id: "rc-a-master2", name: "Dormitorio máster 2", kind: "bedroom", polygonPoints: "110,88 260,88 260,210 110,210" },
              { id: "rc-a-estar", name: "Estar semi abierto tipo pérgola", kind: "outdoor", polygonPoints: "360,85 475,85 475,215 360,215" },
              { id: "rc-a-corredor", name: "Corredor techado", kind: "circulation", polygonPoints: "285,195 365,195 365,265 285,265" },
              { id: "rc-a-closet", name: "Walk in closet", kind: "service", polygonPoints: "115,345 190,345 190,415 115,415" },
              { id: "rc-a-bano", name: "Servicio sanitario", kind: "bath", polygonPoints: "195,345 272,345 272,420 195,420" },
              { id: "rc-a-doble", name: "Dormitorio doble", kind: "bedroom", polygonPoints: "110,425 272,425 272,525 110,525" },
            ],
          },
        ],
      },
    ],
  },

  // ── RESIDENCIAL: Villa Armonía (antes «Antigua Gardens») ─────
  // La casa se llama Villa Armonía; está en el condominio Residencial Antigua Gardens.
  {
    id: "antigua-gardens",
    slug: "villa-armonia",
    name: "Villa Armonía",
    tagline: "Arquitectura, arte y bienestar",
    location: "Residencial Antigua Gardens · sobre la R-14, camino a La Reunión",
    city: "Ciudad Vieja, Sacatepéquez",
    coordinates: { latitude: 14.5418, longitude: -90.7642, approximate: true },
    status: "en-venta",
    category: "residencial",
    shortDescription:
      "Casa terminada de 180 m² y 3 habitaciones en Antigua Gardens, con patio interior, terraza con pérgola y obra de arte de Álvaro Tzaj. A 15 minutos de Antigua Guatemala.",
    description:
      "Villa Armonía es una casa con identidad: carácter colonial, luz natural y funcionalidad contemporánea. Tiene 3 habitaciones (una en planta baja), sala social con baño privado que también puede funcionar como estudio, cocina-comedor equipada con línea blanca y área de servicio para lavadora, secadora y pila. La arquitectura se vive en sus detalles: terraza con pérgola, circulaciones abiertas con madera y hierro forjado, y un patio interior con pileta y búcaro. Una obra del artista Álvaro Tzaj está integrada como protagonista del espacio. Está en Antigua Gardens Residencial, con seguridad 24/7, casa club con piscina, canchas de tenis y pozo propio.",
    highlights: [
      "3 habitaciones, una de ellas en planta baja",
      "Sala social con baño privado, también funciona como estudio",
      "Obra de arte de Álvaro Tzaj integrada en la casa",
      "Terraza con pérgola y vistas únicas",
      "Patio interior con pileta y búcaro",
      "Casa club con piscina y canchas de tenis",
      "A 400 m de una nueva plaza de conveniencia",
    ],
    coverImage: "/projects/antigua-gardens/cover.webp",
    gallery: [
      "/projects/antigua-gardens/real-patio-fuente.webp",
      "/projects/antigua-gardens/real-corredor.webp",
      "/projects/antigua-gardens/real-arte-escalera.webp",
      "/projects/antigua-gardens/real-sala.webp",
      "/projects/antigua-gardens/real-muro-agua.webp",
      "/projects/antigua-gardens/exterior.webp",
      "/projects/antigua-gardens/terraza-pergola.webp",
      "/projects/antigua-gardens/patio-interno.webp",
      "/projects/antigua-gardens/cocina-comedor.webp",
      "/projects/antigua-gardens/sala.webp",
      "/projects/antigua-gardens/obra-1.webp",
      "/projects/antigua-gardens/obra-aerea.webp",
      "/projects/antigua-gardens/obra-2.webp",
    ],
    amenities: [
      { label: "Calles de adoquín estilo antigüeño", icon: "road" },
      { label: "Garita de seguridad 24/7", icon: "shield" },
      { label: "Pozo propio", icon: "water" },
      { label: "Casa club, piscina y canchas de tenis", icon: "pool" },
    ],
    maintenanceFee: { amount: 30, currency: "USD", period: "mes" },
    hasInteractiveMasterplan: false,
    sourceDocuments: ["antigua gardens - cpi 2026.pdf", "Villa Armonía 4 Septiembre.pdf"],
    units: [
      {
        id: "ag-modelo-2",
        projectId: "antigua-gardens",
        code: "AG-02",
        model: "Villa Armonía",
        status: "available",
        bedrooms: 3,
        levels: 2,
        lotArea: 104.78,
        constructionArea: 180,
        price: 350000,
        currency: "USD",
        priceConfirmed: true,
        featured: true,
        description:
          "US$350,000 + impuestos. Construcción 180 m² (93 m² primer nivel + 87 m² segundo nivel incluyendo pérgola techada) sobre terreno de 104.78 m². Mantenimiento US$30/mes.",
        // Pendiente (CONTENT_TODO): nº de baños y conteo de habitaciones.
        coverImage: "/projects/antigua-gardens/cover.webp",
        gallery: [
          "/projects/antigua-gardens/real-patio-fuente.webp",
          "/projects/antigua-gardens/real-corredor.webp",
          "/projects/antigua-gardens/real-arte-escalera.webp",
          "/projects/antigua-gardens/real-sala.webp",
          "/projects/antigua-gardens/exterior.webp",
          "/projects/antigua-gardens/terraza-pergola.webp",
          "/projects/antigua-gardens/patio-interno.webp",
          "/projects/antigua-gardens/cocina-comedor.webp",
          "/projects/antigua-gardens/sala.webp",
        ],
        floorPlans: ["/projects/antigua-gardens/plan-plantas.webp"],
        interactiveFloorplan: [
          {
            id: "ag-nivel-1",
            name: "Planta baja",
            image: "/projects/antigua-gardens/plan-baja.webp",
            width: 565,
            height: 1235,
            rooms: [
              { id: "ag-b-dorm1", name: "Dormitorio 1", kind: "bedroom", polygonPoints: "300,30 545,30 545,190 300,190" },
              { id: "ag-b-ss", name: "Servicio sanitario", kind: "bath", polygonPoints: "130,30 290,30 290,190 130,190" },
              { id: "ag-b-pozo", name: "Pozo de luz", kind: "outdoor", polygonPoints: "18,15 128,15 128,155 18,155" },
              { id: "ag-b-lavanderia", name: "Lavandería", kind: "service", polygonPoints: "20,195 195,195 195,310 20,310" },
              { id: "ag-b-ssvisitas", name: "S.S. visitas", kind: "bath", polygonPoints: "200,195 310,195 310,310 200,310" },
              { id: "ag-b-bodega", name: "Bodega bajo gradas", kind: "service", polygonPoints: "20,330 185,330 185,470 20,470" },
              { id: "ag-b-sala", name: "Sala social", kind: "social", polygonPoints: "55,480 315,480 315,725 55,725" },
              { id: "ag-b-corredor", name: "Corredor", kind: "circulation", polygonPoints: "318,350 410,350 410,725 318,725" },
              { id: "ag-b-patio", name: "Patio central", kind: "outdoor", polygonPoints: "420,330 548,330 548,690 420,690" },
              { id: "ag-b-comedor", name: "Comedor", kind: "social", polygonPoints: "28,755 300,755 300,880 28,880" },
              { id: "ag-b-cocina", name: "Cocina", kind: "kitchen", polygonPoints: "28,885 300,885 300,1130 28,1130" },
              { id: "ag-b-garaje", name: "Garaje / zaguán", kind: "garage", polygonPoints: "318,755 548,755 548,1130 318,1130" },
            ],
          },
          {
            id: "ag-nivel-2",
            name: "Planta alta",
            image: "/projects/antigua-gardens/plan-alta.webp",
            width: 610,
            height: 1235,
            rooms: [
              { id: "ag-a-master", name: "Dormitorio máster", kind: "bedroom", polygonPoints: "330,20 585,20 585,320 330,320" },
              { id: "ag-a-closet", name: "Walk in closet", kind: "service", polygonPoints: "175,90 325,90 325,195 175,195" },
              { id: "ag-a-ssmaster", name: "Servicio sanitario", kind: "bath", polygonPoints: "175,200 330,200 330,320 175,320" },
              { id: "ag-a-doble", name: "Doble altura", kind: "circulation", polygonPoints: "38,330 335,330 335,660 38,660" },
              { id: "ag-a-corredor", name: "Corredor", kind: "circulation", polygonPoints: "340,330 445,330 445,805 340,805" },
              { id: "ag-a-ss2", name: "Servicio sanitario 2", kind: "bath", polygonPoints: "120,675 330,675 330,805 120,805" },
              { id: "ag-a-dorm2", name: "Dormitorio 2", kind: "bedroom", polygonPoints: "30,810 335,810 335,1080 30,1080" },
              { id: "ag-a-pergola", name: "Área social tipo pérgola", kind: "outdoor", polygonPoints: "400,820 595,820 595,1015 400,1015" },
              { id: "ag-a-balcon", name: "Balcón", kind: "outdoor", polygonPoints: "30,1090 335,1090 335,1180 30,1180" },
            ],
          },
        ],
      },
    ],
  },

  // ── RESIDENCIAL: Casa Fuego · Paseo Antigua ──────────────────
  // Fuente: «Casa Fuego.pdf» (Paliare Diseño & Arquitectura, proyecto «Castellanos»,
  // planta de áreas 23-05-2025). Solo renders y planos; sin precio ni área de terreno.
  {
    id: "casa-fuego",
    slug: "casa-fuego",
    name: "Casa Fuego",
    tagline: "Casa de un nivel con piscina, terraza mirador y vista al volcán",
    location: "Condominio Paseo Antigua · Antigua Guatemala",
    city: "Antigua Guatemala",
    coordinates: { latitude: 14.5575, longitude: -90.7215, approximate: true },
    status: "en-preventa",
    category: "residencial",
    shortDescription:
      "Residencia de estilo colonial con 4 dormitorios, piscina con jacuzzi, área de churrasquera y terraza mirador con vista al volcán. 546 m² techados.",
    description:
      "Casa Fuego es una residencia de estilo colonial —teja de barro, muros claros y herrería tradicional— organizada alrededor de un gran jardín con piscina. La zona social reúne sala, comedor y sala de estar bajo techos de madera, con conexión directa a una galería exterior con área de churrasquera, sala y comedor al aire libre y una cava. Tiene 4 dormitorios con baño, entre ellos el máster con walk-in closet, además de sala familiar, cocina con isla, sauna y baño exterior. En el mezzanine, una terraza mirador de 122 m² ofrece vista abierta al volcán.",
    highlights: [
      "4 dormitorios con baño; máster con walk-in closet",
      "Piscina con jacuzzi, deck y fogata",
      "Galería exterior: churrasquera, sala y comedor al aire libre",
      "Terraza mirador de 122 m² en el mezzanine con vista al volcán",
      "Cava, sauna, sala familiar y cocina con isla",
      "764 m² de área total (546 m² techados)",
    ],
    coverImage: "/projects/casa-fuego/cover.webp",
    gallery: [
      "/projects/casa-fuego/fachada-calle.webp",
      "/projects/casa-fuego/sala-comedor.webp",
      "/projects/casa-fuego/sala-arte.webp",
      "/projects/casa-fuego/sala-corredor.webp",
      "/projects/casa-fuego/comedor-jardin.webp",
      "/projects/casa-fuego/cocina.webp",
      "/projects/casa-fuego/cocina-isla.webp",
      "/projects/casa-fuego/piscina-fuego.webp",
      "/projects/casa-fuego/piscina-volcan.webp",
      "/projects/casa-fuego/jardin-piscina.webp",
      "/projects/casa-fuego/sala-outdoor.webp",
      "/projects/casa-fuego/churrasquera.webp",
      "/projects/casa-fuego/fuente-muro.webp",
      "/projects/casa-fuego/terraza-mezzanine.webp",
      "/projects/casa-fuego/terraza-volcan.webp",
      "/projects/casa-fuego/dormitorio.webp",
      "/projects/casa-fuego/dormitorio-2.webp",
      "/projects/casa-fuego/vista-aerea.webp",
      "/projects/casa-fuego/fachada-aerea.webp",
    ],
    amenities: [
      { label: "Piscina con jacuzzi", icon: "pool" },
      { label: "Área de churrasquera", icon: "star" },
      { label: "Terraza mirador", icon: "layers" },
      { label: "Condominio Paseo Antigua", icon: "shield" },
    ],
    hasInteractiveMasterplan: false,
    priceNote: "Más info para precio",
    sourceDocuments: ["Casa Fuego.pdf"],
    units: [
      {
        id: "casa-fuego",
        projectId: "casa-fuego",
        code: "Casa Fuego",
        status: "available",
        bedrooms: 4,
        levels: 2,
        constructionArea: 546.78,
        currency: "USD",
        featured: true,
        description:
          "Primer nivel: 482.78 m² techados, deck de 21 m² y piscina de 74.20 m². Mezzanine: 64 m² techados y terraza de 122.32 m² sin techar. Área total: 764.30 m².",
        coverImage: "/projects/casa-fuego/cover.webp",
        gallery: [
          "/projects/casa-fuego/sala-comedor.webp",
          "/projects/casa-fuego/cocina-isla.webp",
          "/projects/casa-fuego/piscina-volcan.webp",
          "/projects/casa-fuego/churrasquera.webp",
          "/projects/casa-fuego/terraza-volcan.webp",
          "/projects/casa-fuego/dormitorio.webp",
          "/projects/casa-fuego/fachada-calle.webp",
          "/projects/casa-fuego/vista-aerea.webp",
        ],
        floorPlans: ["/projects/casa-fuego/plan-primer-nivel.webp", "/projects/casa-fuego/plan-mezzanine.webp"],
        interactiveFloorplan: casaFuegoFloorplan,
      },
    ],
  },

  // ── RESIDENCIAL: Casa Tierra y Casa Aire · Paseo Antigua (una ficha cada una) ─
  ...(["Tierra", "Aire"] as const).map(casaPaseoAntigua),

  // ── RESIDENCIAL: Casa Dos Calles · Portal de Antigua ─────────
  // Fuente: «Casa_Dos_Calles_CPI.pdf» (renders y planos; sin áreas ni precio).
  {
    id: "casa-dos-calles",
    slug: "casa-dos-calles",
    name: "Casa Dos Calles",
    tagline: "Una casa de autor, abierta a dos calles",
    location: "Condominio Portal de Antigua · Antigua Guatemala, ingreso por calle Chipilapa",
    city: "Antigua Guatemala",
    coordinates: { latitude: 14.5615, longitude: -90.7345, approximate: true },
    status: "en-preventa",
    category: "residencial",
    shortDescription:
      "Arquitectura colonial con una forma contemporánea de habitar: 3 dormitorios, 3.5 baños, jardín central y terraza con vista al volcán.",
    description:
      "Casa Dos Calles combina arquitectura colonial con una forma contemporánea de habitar. Su fachada se define por teja de barro, volúmenes blancos y detalles de madera. El corredor español y el jardín —corazón de la casa— conectan la sala y el comedor integrados con el exterior, y la cocina con isla favorece la convivencia. En el primer nivel están la suite principal con walk-in closet y baño, la zona social, una sala exterior, garaje, lavandería, bodega y baño de visitas; en el segundo, dos dormitorios con baño completo y una amplia terraza para disfrutar Antigua. A 11 minutos del Parque Central y a 600 m de la plaza Parador Santa Clara.",
    highlights: [
      "3 dormitorios · 3 baños completos + baño de visitas · 2 niveles",
      "Suite principal en el primer nivel con walk-in closet",
      "Jardín central con corredor español y sala exterior",
      "Amplia terraza en el segundo nivel con vista al volcán",
      "Cocina con isla y sala-comedor integrados",
      "A 11 min del Parque Central y 600 m de Parador Santa Clara",
    ],
    coverImage: "/projects/casa-dos-calles/cover.webp",
    gallery: [
      "/projects/casa-dos-calles/fachada-garaje.webp",
      "/projects/casa-dos-calles/fachada-noche.webp",
      "/projects/casa-dos-calles/corredor-jardin.webp",
      "/projects/casa-dos-calles/jardin.webp",
      "/projects/casa-dos-calles/sala.webp",
      "/projects/casa-dos-calles/comedor.webp",
      "/projects/casa-dos-calles/sala-tv.webp",
      "/projects/casa-dos-calles/suite-principal.webp",
      "/projects/casa-dos-calles/dormitorio-2.webp",
      "/projects/casa-dos-calles/dormitorio-3.webp",
      "/projects/casa-dos-calles/dormitorio-jardin.webp",
      "/projects/casa-dos-calles/terraza.webp",
      "/projects/casa-dos-calles/terraza-volcan.webp",
      "/projects/casa-dos-calles/vista-aerea.webp",
      "/projects/casa-dos-calles/condominio.webp",
    ],
    amenities: [
      { label: "Calles amplias", icon: "road" },
      { label: "Piscina", icon: "pool" },
      { label: "Garita de seguridad", icon: "shield" },
      { label: "Casa club para eventos", icon: "building" },
    ],
    hasInteractiveMasterplan: false,
    priceNote: "Más info para precio",
    sourceDocuments: ["Casa_Dos_Calles_CPI.pdf"],
    units: [
      {
        id: "casa-dos-calles",
        projectId: "casa-dos-calles",
        code: "Casa Dos Calles",
        status: "available",
        bedrooms: 3,
        bathrooms: 3.5,
        levels: 2,
        parkingSpaces: 1,
        currency: "USD",
        featured: true,
        description:
          "Primer nivel: suite principal con walk-in closet y baño; sala, comedor y cocina; corredor español, jardín y sala exterior; garaje, lavandería, bodega y baño de visitas. Segundo nivel: dos dormitorios, dos baños completos, bodega y amplia terraza.",
        coverImage: "/projects/casa-dos-calles/cover.webp",
        gallery: [
          "/projects/casa-dos-calles/corredor-jardin.webp",
          "/projects/casa-dos-calles/sala.webp",
          "/projects/casa-dos-calles/comedor.webp",
          "/projects/casa-dos-calles/suite-principal.webp",
          "/projects/casa-dos-calles/terraza-volcan.webp",
          "/projects/casa-dos-calles/fachada-noche.webp",
        ],
        floorPlans: ["/projects/casa-dos-calles/plan-primer-nivel.webp", "/projects/casa-dos-calles/plan-segundo-nivel.webp"],
        interactiveFloorplan: casaDosCallesFloorplan,
      },
    ],
  },

  // ── RESIDENCIAL: Casa Elgin · Ciudad de Guatemala ────────────
  // Fuente: «Casa Elgin.zip» (Informacion.txt + imágenes de propuesta de remodelación).
  {
    id: "casa-elgin",
    slug: "casa-elgin",
    name: "Casa Elgin",
    tagline: "Tranquilidad, seguridad y cercanía a todo",
    location: "Colonia Elgin · final de Av. Las Américas, Ciudad de Guatemala",
    city: "Ciudad de Guatemala",
    coordinates: { latitude: 14.5805, longitude: -90.5255, approximate: true },
    status: "en-venta",
    category: "residencial",
    shortDescription:
      "Casa en condominio de 175 m² con 3 habitaciones, 2.5 baños y 2 parqueos, al final de la Av. Las Américas.",
    description:
      "Ubicada al final de la Av. Las Américas, esta propiedad en condominio ofrece tranquilidad, seguridad y cercanía a todo. Ideal para quienes buscan comodidad en una excelente zona residencial. Tiene 175 m² de construcción, 3 habitaciones —la principal con walk-in closet y baño privado—, 2.5 baños, cocina equipada con desayunador, área de lavandería con patio, bodega privada y 2 parqueos.",
    highlights: [
      "175 m² de construcción",
      "3 habitaciones; principal con walk-in closet y baño privado",
      "2.5 baños",
      "Cocina equipada con desayunador",
      "Lavandería con patio y bodega privada",
      "2 parqueos",
    ],
    coverImage: "/projects/casa-elgin/cover.webp",
    gallery: [
      "/projects/casa-elgin/patio-churrasquera.webp",
      "/projects/casa-elgin/cocina.webp",
      "/projects/casa-elgin/comedor.webp",
      "/projects/casa-elgin/bar.webp",
      "/projects/casa-elgin/bano.webp",
    ],
    amenities: [
      { label: "Condominio con seguridad", icon: "shield" },
      { label: "2 parqueos", icon: "car" },
      { label: "Bodega privada", icon: "building" },
      { label: "Cerca de todo", icon: "pin" },
    ],
    hasInteractiveMasterplan: false,
    sourceDocuments: ["Casa Elgin.zip"],
    units: [
      {
        id: "casa-elgin",
        projectId: "casa-elgin",
        code: "Casa Elgin",
        status: "available",
        bedrooms: 3,
        bathrooms: 2.5,
        parkingSpaces: 2,
        constructionArea: 175,
        price: 495000,
        currency: "USD",
        priceConfirmed: true,
        featured: true,
        description:
          "Las imágenes corresponden a una propuesta de remodelación de la casa.",
        coverImage: "/projects/casa-elgin/cover.webp",
        gallery: [
          "/projects/casa-elgin/patio-churrasquera.webp",
          "/projects/casa-elgin/cocina.webp",
          "/projects/casa-elgin/comedor.webp",
          "/projects/casa-elgin/bar.webp",
          "/projects/casa-elgin/bano.webp",
        ],
      },
    ],
  },

  // ── INDUSTRIAL: IMANA (masterplan interactivo) ───────────────
  {
    id: "imana",
    slug: "imana",
    name: "IMANA",
    tagline: "Complejo de bodegas industriales · Petén",
    location: "Santa Elena, Flores, Petén · sobre Carretera CA-13",
    city: "Santa Elena, Petén",
    coordinates: { latitude: 16.9202, longitude: -89.8905, approximate: true },
    status: "en-construccion",
    category: "industrial",
    // Contenido comercial detallado (tablas, mercado, specs): ver `imana.ts`.
    shortDescription:
      "Bodegas industriales con oficina y mezzanine sobre la CA-13, en el principal nodo urbano de Petén. 5 disponibles de 526 a 1,048 m², en venta o renta.",
    description:
      "IMANA es infraestructura industrial formal dentro del principal nodo urbano y comercial de Petén. Un complejo de 20,000 v² sobre la Carretera CA-13, a 7 minutos del casco urbano de Flores – Santa Elena y a 5 del Aeropuerto Internacional Mundo Maya, rodeado de empresas como Pepsi y Multiperfiles. Cada bodega integra nave industrial, oficina, mezzanine y parqueo, con boulevard interno de 15 m, pozo propio, biodigestor y control de acceso, pensada para empresas que necesitan operación formal, continuidad y capacidad de distribución hacia el norte del país, Belice y el sur de México.",
    highlights: [
      "5 bodegas disponibles de 526 a 1,048 m² de área cobrable",
      "Venta desde US$800/m² o renta desde US$6.00/m² al mes",
      "Nave + oficina + mezzanine + parqueo en cada unidad",
      "84 m de frente a la CA-13, hacia Belice y el sur de México",
      "Boulevard interno de 15 m para transporte de hasta 53 pies",
    ],
    coverImage: "/imana/render-1.webp",
    logo: "/brand/logoimana.jpg",
    // Renders del proyecto. El avance de obra va aparte en `imanaProgressGallery`.
    gallery: [
      "/imana/render-1.webp",
      "/imana/render-2.webp",
      "/imana/oficina-mezzanine.webp",
      "/imana/interior.webp",
      "/imana/render-3.webp",
      "/imana/render-4.webp",
      "/imana/side.webp",
    ],
    aerialImage: "/imana/plano.webp",
    masterplanImage: "/imana/plano.webp",
    rentNote: "Desde US$6.00 / m² al mes",
    amenities: [
      { label: "Garita con control de acceso digital", icon: "shield" },
      { label: "Circuito cerrado de vigilancia", icon: "shield" },
      { label: "Boulevard interno de 15 m", icon: "truck" },
      { label: "Parqueos operativos, comerciales y administrativos", icon: "car" },
      { label: "Pozo propio de agua potable", icon: "water" },
      { label: "Biodigestor del proyecto", icon: "tree" },
      { label: "Salón de amenidades", icon: "building" },
    ],
    hasInteractiveMasterplan: true,
    masterplanWidth: 1332,
    masterplanHeight: 665,
    phases: [
      { id: "norte", name: "Frente Norte (1–7)" },
      { id: "sur", name: "Frente Sur (8–12)" },
    ],
    sourceDocuments: [
      "IMANA_Noviembre_2026_Areas_Corregidas.pdf (propuesta de inversión)",
      "imana.gt",
      "PLANO-IMANA_v2 (plano oficial)",
    ],
    units: imanaUnits,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
