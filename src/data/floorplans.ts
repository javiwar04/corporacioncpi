// Planos interactivos de las casas nuevas (dic. 2026).
// Coordenadas en el sistema del propio plano (viewBox = width × height de cada nivel).
// Cada ambiente es un rectángulo x1,y1 → x2,y2 trazado sobre la imagen.

import type { FloorplanLevel, FloorplanRoom } from "./types";

type Kind = NonNullable<FloorplanRoom["kind"]>;

function room(id: string, name: string, kind: Kind, x1: number, y1: number, x2: number, y2: number): FloorplanRoom {
  return { id, name, kind, polygonPoints: `${x1},${y1} ${x2},${y1} ${x2},${y2} ${x1},${y2}` };
}

// ── Casa Fuego ────────────────────────────────────────────────
export const casaFuegoFloorplan: FloorplanLevel[] = [
  {
    id: "cf-nivel-1",
    name: "Primer nivel",
    image: "/projects/casa-fuego/int-nivel-1.webp",
    width: 1308,
    height: 936,
    rooms: [
      room("cf-garaje", "Garaje", "garage", 235, 690, 325, 860),
      room("cf-bodega", "Bodega", "service", 230, 652, 325, 690),
      room("cf-lavanderia", "Lavandería y patio de servicio", "service", 130, 740, 230, 862),
      room("cf-dorm3", "Dormitorio 03", "bedroom", 375, 725, 475, 856),
      room("cf-bano2", "Baño 02", "bath", 328, 765, 375, 856),
      room("cf-familiar", "Sala familiar", "social", 478, 728, 585, 856),
      room("cf-bano1", "Baño 01", "bath", 585, 765, 630, 856),
      room("cf-dorm2", "Dormitorio 02", "bedroom", 630, 725, 735, 856),
      room("cf-visitas", "Baño de visitas", "bath", 735, 725, 785, 782),
      room("cf-despensa", "Despensa", "service", 735, 790, 790, 856),
      room("cf-cocina", "Cocina", "kitchen", 790, 695, 905, 856),
      room("cf-comedor", "Comedor", "social", 905, 695, 1010, 856),
      room("cf-sala", "Sala de estar con chimenea", "social", 1010, 695, 1135, 856),
      room("cf-dorm1", "Dormitorio 01", "bedroom", 1180, 718, 1280, 862),
      room("cf-master", "Dormitorio máster", "bedroom", 465, 535, 600, 686),
      room("cf-closet", "Clóset máster", "service", 465, 465, 540, 532),
      room("cf-banomaster", "Baño máster", "bath", 540, 420, 600, 532),
      room("cf-patio-master", "Patio privado del máster", "outdoor", 600, 415, 740, 602),
      room("cf-cava", "Cava", "social", 770, 200, 920, 282),
      room("cf-churrasquera", "Área churrasquera", "outdoor", 752, 290, 940, 410),
      room("cf-sala-outdoor", "Sala outdoor", "outdoor", 752, 410, 940, 550),
      room("cf-comedor-outdoor", "Comedor outdoor", "outdoor", 752, 550, 940, 682),
      room("cf-jardin", "Jardín", "outdoor", 945, 290, 1105, 640),
      room("cf-piscina", "Piscina y jacuzzi", "outdoor", 1118, 290, 1258, 650),
      room("cf-multiple", "Salón múltiple", "social", 970, 20, 1085, 100),
      room("cf-sauna", "Sauna", "bath", 1090, 20, 1140, 100),
      room("cf-bano-ext", "Baño exterior", "bath", 1140, 20, 1220, 100),
      room("cf-bombeo", "Cuarto de bombeo", "service", 1225, 20, 1285, 100),
    ],
  },
  {
    id: "cf-mezzanine",
    name: "Mezzanine",
    image: "/projects/casa-fuego/int-mezzanine.webp",
    width: 1284,
    height: 900,
    rooms: [
      room("cf-m-terraza", "Terraza con jardinera", "outdoor", 740, 265, 930, 672),
      room("cf-m-dormserv1", "Dormitorio de servicio 1", "bedroom", 200, 670, 322, 722),
      room("cf-m-estar", "Estar de servicio", "social", 200, 725, 300, 850),
      room("cf-m-banoserv", "Baño de servicio", "bath", 300, 705, 372, 752),
      room("cf-m-dormserv2", "Dormitorio de servicio 2", "bedroom", 300, 755, 372, 848),
      room("cf-m-dorm4", "Dormitorio 04", "bedroom", 1165, 698, 1265, 800),
      room("cf-m-bano4", "Baño 04", "bath", 1165, 800, 1265, 852),
    ],
  },
];

// ── Casa Tierra y Casa Aire (mismo diseño) ────────────────────
export const casaTierraAireFloorplan: FloorplanLevel[] = [
  {
    id: "ta-planta-baja",
    name: "Planta baja",
    image: "/projects/casa-tierra-y-casa-aire/plan-planta-baja.webp",
    width: 1142,
    height: 2000,
    rooms: [
      room("ta-bano-m2", "Baño del máster 2", "bath", 205, 200, 285, 402),
      room("ta-closet-m2", "Walk-in clóset del máster 2", "service", 285, 200, 370, 402),
      room("ta-master2", "Dormitorio máster 2", "bedroom", 370, 200, 555, 405),
      room("ta-vestibulo", "Vestíbulo con muro llorón", "circulation", 555, 200, 660, 410),
      room("ta-bano-m1", "Baño del máster 1 (lavabo doble y ducha)", "bath", 660, 200, 945, 276),
      room("ta-master1", "Dormitorio máster 1", "bedroom", 660, 280, 855, 486),
      room("ta-closet-m1", "Walk-in clóset del máster 1", "service", 855, 280, 945, 486),
      room("ta-dorm2", "Dormitorio 2", "bedroom", 660, 490, 855, 692),
      room("ta-bano-d2", "Baño y clóset del dormitorio 2", "bath", 855, 490, 945, 692),
      room("ta-dorm1", "Dormitorio 1", "bedroom", 660, 700, 855, 902),
      room("ta-bano-d1", "Baño y clóset del dormitorio 1", "bath", 855, 700, 945, 902),
      room("ta-patio", "Patio", "outdoor", 212, 415, 545, 895),
      room("ta-corredor", "Corredor", "circulation", 545, 415, 660, 1400),
      room("ta-caseta", "Caseta de equipo de piscina", "service", 205, 905, 290, 985),
      room("ta-bano-social", "Baño social", "bath", 205, 990, 290, 1145),
      room("ta-piscina", "Piscina 6 × 3 m", "outdoor", 390, 975, 545, 1280),
      room("ta-estar", "Estar abierto con barra y horno de pizza", "outdoor", 210, 1150, 388, 1340),
      room("ta-cocina", "Cocina", "kitchen", 665, 910, 945, 1150),
      room("ta-comedor", "Comedor", "social", 665, 1160, 945, 1345),
      room("ta-sala", "Sala social con chimenea", "social", 665, 1350, 945, 1695),
      room("ta-lavanderia", "Lavandería", "service", 205, 1415, 300, 1510),
      room("ta-bano-serv", "Baño de servicio", "bath", 205, 1515, 300, 1582),
      room("ta-dorm-serv", "Dormitorio de servicio", "bedroom", 205, 1585, 300, 1695),
      room("ta-zaguan", "Zaguán (garaje)", "garage", 300, 1420, 465, 1695),
      room("ta-pozo", "Pozo de luz", "outdoor", 465, 1420, 560, 1552),
      room("ta-visitas", "Baño de visitas", "bath", 465, 1555, 578, 1632),
    ],
  },
];

// ── Casa Dos Calles ───────────────────────────────────────────
export const casaDosCallesFloorplan: FloorplanLevel[] = [
  {
    id: "dc-nivel-1",
    name: "Primer nivel",
    image: "/projects/casa-dos-calles/plan-primer-nivel.webp",
    width: 826,
    height: 1430,
    rooms: [
      room("dc-garage", "Garaje", "garage", 160, 120, 395, 275),
      room("dc-bodega", "Bodega", "service", 590, 120, 660, 236),
      room("dc-lavanderia", "Lavandería", "service", 570, 240, 660, 330),
      room("dc-ss", "Baño de visitas", "bath", 470, 240, 570, 330),
      room("dc-cocina", "Cocina", "kitchen", 160, 285, 390, 496),
      room("dc-sala-ext", "Sala exterior", "outdoor", 400, 335, 660, 496),
      room("dc-comedor", "Comedor", "social", 160, 500, 390, 770),
      room("dc-sala", "Sala social", "social", 160, 775, 375, 985),
      room("dc-corredor", "Corredor español", "circulation", 395, 500, 500, 886),
      room("dc-jardin", "Jardín", "outdoor", 500, 515, 660, 785),
      room("dc-pergola", "Comedor exterior", "outdoor", 500, 785, 660, 886),
      room("dc-master", "Dormitorio máster", "bedroom", 380, 890, 660, 1140),
      room("dc-closet", "Walk-in clóset", "service", 265, 995, 375, 1140),
      room("dc-ss-master", "Baño máster", "bath", 160, 995, 265, 1140),
    ],
  },
  {
    id: "dc-nivel-2",
    name: "Segundo nivel",
    image: "/projects/casa-dos-calles/plan-segundo-nivel.webp",
    width: 1026,
    height: 1438,
    rooms: [
      room("dc-ss2", "Baño del dormitorio 2", "bath", 240, 115, 400, 236),
      room("dc-closet2", "Clóset", "service", 405, 115, 505, 236),
      room("dc-bodega2", "Bodega", "service", 510, 115, 595, 185),
      room("dc-dorm2", "Dormitorio 2", "bedroom", 240, 240, 510, 550),
      room("dc-ss3", "Baño del dormitorio 3", "bath", 590, 255, 795, 350),
      room("dc-dorm3", "Dormitorio 3", "bedroom", 590, 355, 795, 550),
      room("dc-terraza", "Terraza", "outdoor", 245, 560, 645, 1005),
    ],
  },
];
