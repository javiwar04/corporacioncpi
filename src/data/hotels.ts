// ─────────────────────────────────────────────────────────────
// HOTELERÍA — Hoteles de Petén (marca hotelera de Corporación CPI).
// Contenido tomado literal de https://www.hotelesdepeten.com/hotels (dic. 2026).
// Las fotos se sirven desde hotelesdepeten.com (ver src/lib/hotelImage.ts).
// ─────────────────────────────────────────────────────────────
import { HOTEL_IMAGE_ORIGIN } from "@/lib/hotelImage";

export const hotelBrand = {
  name: "Hoteles de Petén",
  tagline: "Hospitalidad, Aventura y Momentos Inolvidables",
  phone: "+502 4218 2300",
  whatsapp: "50242182300",
  email: "reservaciones@hotelesdepeten.com",
  location: "Isla de Flores, Petén, Guatemala",
  website: "https://www.hotelesdepeten.com",
  marketplace: "https://marketplace.hotelesdepeten.com",
  tours: "https://www.viajestotalpeten.com/es/tours/",
  logo: "/brand/logo-hoteles-peten.webp",
  checkIn: "15:00",
  checkOut: "12:00",
};

export type HotelKind = "hotel" | "hostel" | "apartments" | "residence";

export interface HotelRoom {
  name: string;
  description: string;
}

export interface HotelPlace {
  name: string;
  distance: string;
  tour?: boolean;
}

export interface HotelPhoto {
  src: string;
  category?: string;
}

export interface Hotel {
  slug: string;
  name: string;
  location: string;
  kind: HotelKind;
  /** Frase corta para la tarjeta del listado. */
  summary: string;
  /** Párrafos de "Descripción y Amenidades", literales. */
  description: string[];
  amenities: string[];
  /** "Habitaciones" u "Opciones" en el sitio original. */
  roomsTitle: "Habitaciones" | "Opciones";
  rooms: HotelRoom[];
  /** Dato clave de capacidad para la ficha (p. ej. 46 habitaciones). */
  capacity?: { value: number; label: string };
  /** Calificación de parejas citada en la descripción. */
  couplesRating?: string;
  features: string[];
  restaurant?: { name: string; href: string };
  places: HotelPlace[];
  contact: {
    email: string;
    phone: string;
    whatsapp?: string;
    instagram?: string;
    address: string;
    maps: string;
  };
  reserveUrl: string;
  /** Portada local (rápida) para tarjetas, home y mapa. */
  image: string;
  photos: HotelPhoto[];
}

// ── Fotos ────────────────────────────────────────────────────
// Categoría según la subcarpeta (o el prefijo del archivo) en hotelesdepeten.com.
const categoryOf: Record<string, string> = {
  habitaciones: "Habitaciones",
  hab: "Habitaciones",
  habitacion: "Habitaciones",
  "bañohabitacion": "Habitaciones",
  piscina: "Piscina",
  exteriores: "Exteriores",
  exterior: "Exteriores",
  "areas-comunes": "Áreas comunes",
  areas: "Áreas comunes",
  area: "Áreas comunes",
  areacomun: "Áreas comunes",
  gastronomia: "Restaurante y bar",
  desayunos: "Área de desayunos",
  terrazas: "Terrazas",
  cafe: "Área de café",
};

function photos(folder: string, files: string[]): HotelPhoto[] {
  return files.map((f) => {
    const parts = f.split("/");
    const key = parts.length > 1 ? parts[0] : (f.match(/^([a-zñ-]+?)\d*\.\w+$/)?.[1] ?? "");
    return { src: `${HOTEL_IMAGE_ORIGIN}/hotels/${folder}/${f}`, category: categoryOf[key] };
  });
}

const tikal: HotelPlace = { name: "Parque Nacional Tikal", distance: "1 h 30 min", tour: true };
const aeropuerto3km: HotelPlace = { name: "Aeropuerto Mundo Maya", distance: "3 km" };
const islaEn: HotelPlace = { name: "Isla de Flores", distance: "En la isla", tour: true };
const lagoFrente: HotelPlace = { name: "Lago Petén Itzá", distance: "Frente al lago" };
const placesIsla = [aeropuerto3km, tikal, islaEn, lagoFrente];
const placesCasas: HotelPlace[] = [
  tikal,
  { name: "Aeropuerto Mundo Maya", distance: "10 min" },
  { name: "Isla de Flores", distance: "0 min", tour: true },
  { name: "Ruinas de Yaxhá", distance: "1 h 30 min", tour: true },
];

const contactCasonaIsla = {
  email: "casonadelaisla@hotelesdepeten.com",
  phone: "+502 7867 5200",
  whatsapp: "50278675200",
  instagram: "https://www.instagram.com/hotelcasonadelaislapeten/",
  address: "Isla de Flores, Petén, Guatemala",
  maps: "https://maps.app.goo.gl/5zMztVgp7LDteHjV8",
};
const contactPeten = {
  email: "hotelpeten@hotelesdepeten.com",
  phone: "+502 7867 5203",
  whatsapp: "50278675203",
  instagram: "https://www.instagram.com/hotelpeten/",
  address: "Calle 30 de Junio, Isla de Flores, Petén",
  maps: "https://maps.app.goo.gl/M88dpvSqAVweTSyh7",
};

const reserve = (pos: string) =>
  `https://${pos.toLowerCase()}.reservadirecto.com/lp.html?pos=${pos}&webcache=off&tag=PmsLink`;
const reserveCasas = "https://hotelvilladellago4be.reservadirecto.com/lp.html?pos=HotelVilladelLago4be&lng=es&cur=USD&webcache=off&tag=PmsLink";

export const hotels: Hotel[] = [
  {
    slug: "casona-del-lago",
    name: "Hotel Casona del Lago",
    location: "Frente al Lago, Flores",
    kind: "hotel",
    summary: "Elegancia colonial frente a la isla de Flores, con piscina, jacuzzi y salones de eventos.",
    description: [
      "Situado a orillas del lago Petén Itzá, frente a la isla de Flores, el Hotel Casona del Lago combina elegancia colonial con un entorno natural privilegiado. Los huéspedes disfrutan de piscina al aire libre, bañera de hidromasaje, Wi-Fi gratuito y estacionamiento gratuito.",
      "Todas las habitaciones tienen aire acondicionado y ofrecen vistas al lago o a la piscina. Incluyen caja fuerte y baño privado con ducha y artículos de aseo de cortesía.",
      "El bar restaurante del hotel, climatizado, ofrece una selección de cocina local e internacional, con servicio de habitaciones disponible para mayor comodidad.",
      "Además, el hotel cuenta con guardaequipaje, servicio de lavandería y mostrador de información turística. El aeropuerto internacional Mundo Maya está a solo 15 minutos, y el parque nacional Tikal a aproximadamente hora y media en auto.",
    ],
    amenities: [
      "Estacionamiento",
      "6 salones de eventos (20 a 400 personas)",
      "4 salas ejecutivas (2 a 10 personas)",
      "Piscina y Jacuzzi",
      "Restaurante Las Ninfas",
      "Bar Las Terrazas",
      "1 terraza con vista al Lago Petén Itzá",
      "2 Pérgolas",
      "Wi-Fi Gratis",
      "Planta eléctrica",
      "Servicio de lavandería",
      "Desayuno Incluido",
      "Agencia de viajes en el Hotel",
      "Agencia de eventos",
      "Elevador",
      "Traslado al aeropuerto incluido",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Estándar (Sencilla, Doble, Triple)",
        description:
          "Contamos con 46 cómodas habitaciones disponibles en formato sencilla, doble y triple. Todas equipadas con baño privado, aire acondicionado, caja fuerte, Wi-Fi y TV.",
      },
    ],
    capacity: { value: 46, label: "Habitaciones" },
    features: ["Piscina y Jacuzzi", "Restaurante y Bar", "Salones de Eventos", "Vista al Lago", "Traslado al Aeropuerto Gratis"],
    restaurant: { name: "Restaurante Las Ninfas", href: "https://www.hotelesdepeten.com/restaurants/las-ninfas" },
    places: [
      tikal,
      { name: "Aeropuerto Mundo Maya", distance: "10 min" },
      { name: "Isla de Flores", distance: "10 min", tour: true },
      { name: "Ruinas de Yaxhá", distance: "1 h 30 min", tour: true },
    ],
    contact: {
      email: "casonadellago@hotelesdepeten.com",
      phone: "+502 7952 8700",
      whatsapp: "50279528700",
      instagram: "https://www.instagram.com/hotelcasonadellagopeten/",
      address: "W4F4+GHQ, Flores, Guatemala",
      maps: "https://maps.app.goo.gl/efsqJ3otBb1DMUir6",
    },
    reserveUrl: "https://hotelcasonadellago.reservadirecto.com/lp.html?pos=HotelCasonadelLago&webcache=off&tag=PmsLink",
    image: "/hoteles/casona-del-lago.webp",
    photos: photos("Casona del Lago", [
      "piscina/piscina-y-jacuzzi-nocturno.jpg",
      "exteriores/hotel-desde-el-lago.jpg",
      "habitaciones/habitacion-vista-general.jpg",
      "piscina/piscina-dia.jpg",
      "gastronomia/terraza-frente-al-lago.jpg",
      "piscina/piscina-patio-dia.jpg",
      "areas-comunes/lobby.jpg",
      "areas-comunes/terraza-lounge.jpg",
      "habitaciones/habitacion-familiar.jpg",
      "habitaciones/habitacion-camas.jpg",
      "habitaciones/estancia-familiar.jpg",
      "exteriores/terraza-vista-lago.jpg",
      "gastronomia/restaurante-vista-patio.jpg",
      "gastronomia/cocteles-vista-lago.jpg",
      "gastronomia/gastronomia-frente-al-lago.jpg",
      "gastronomia/restaurante-nocturno.jpg",
      "areas-comunes/sala-junto-al-patio.jpg",
      "areas-comunes/recepcion.jpg",
      "exteriores/fachada-nocturna.jpg",
      "exteriores/acceso-hotel.jpg",
      "exteriores/entrada-principal.jpg",
      "exteriores/pasillo-exterior.jpg",
      "piscina/piscina-noche.jpg",
      "piscina/jacuzzi-dia.jpg",
      "piscina/jacuzzi-vista-patio.jpg",
      "piscina/piscina-y-terraza-noche.jpg",
    ]),
  },
  {
    slug: "hotel-peten",
    name: "Hotel Petén",
    location: "Isla de Flores",
    kind: "hotel",
    summary: "En el corazón de la isla, con vistas al lago, dos piscinas y el Restaurante La Chaya.",
    description: [
      "Ubicado en el corazón de la Isla de Flores, el Hotel Petén ofrece una escapada tranquila con impresionantes vistas al lago Petén Itzá. Los huéspedes disfrutan de piscina cubierta, recepción 24 horas, Wi-Fi gratuito y un acogedor ambiente tropical, todo a pasos de las pintorescas calles de la isla.",
      "Cada habitación está cuidadosamente equipada con aire acondicionado, piso de baldosa, escritorio y TV LED de pantalla plana de 32\". El baño privado incluye artículos de aseo de cortesía para una estancia confortable.",
      "Comience el día con un generoso desayuno y, luego, relájese en el bar restaurante, con espacios al aire libre e interiores, y una carta de cocina local e internacional.",
      "El hotel cuenta además con servicio de lavandería, consigna de equipaje, información turística y traslado gratuito al aeropuerto. El parque nacional Tikal está a hora y media, y el aeropuerto internacional Mundo Maya se encuentra a solo 3 km del hotel.",
    ],
    amenities: [
      "2 piscinas",
      "Restaurante La Chaya",
      "Bar",
      "Desayuno incluido",
      "Wifi",
      "Planta eléctrica",
      "Servicio de lavandería",
      "Servicio de Tours",
      "Traslado gratuito desde el aeropuerto",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Sencillas, Dobles y Triples",
        description:
          "24 habitaciones disponibles (sencillas, dobles y triples). Todas equipadas con baño privado, aire acondicionado, Wi-Fi y TV.",
      },
    ],
    capacity: { value: 24, label: "Habitaciones" },
    features: ["Frente al Lago", "2 Piscinas", "Restaurante", "Ubicación Central"],
    restaurant: { name: "Restaurante La Chaya", href: "https://www.hotelesdepeten.com/restaurants/la-chaya" },
    places: [aeropuerto3km, tikal, islaEn, lagoFrente],
    contact: contactPeten,
    reserveUrl: reserve("HotelPeten"),
    image: "/hoteles/hotel-peten.webp",
    photos: photos("Hotel Peten", [
      "hero.jpg",
      "piscina.jpg",
      "hab5.jpg",
      "area6.jpg",
      "areas-comunes/recepcion.jpg",
      "exteriores/vista-al-lago.jpg",
      "hab1.jpg",
      "hab4.jpg",
      "hab6.jpg",
      "hab7.jpg",
      "hab8.jpg",
      "hab3.jpg",
      "hab2.jpg",
      "hab.jpg",
      "habitaciones/estancia-familiar.jpg",
      "habitaciones/descanso-en-habitacion.jpg",
      "habitaciones/momento-en-familia.jpg",
      "habitaciones/disfrutando-el-balcon.jpg",
      "piscina1.jpg",
      "piscina2.jpg",
      "piscina4.jpg",
      "piscina/piscina-nocturna.jpg",
      "piscina5.jpg",
      "exterior2.jpg",
      "exteriores/fachada-nocturna.jpg",
      "exteriores/entrada-nocturna.jpg",
      "exteriores/calle-del-hotel-nocturna.jpg",
      "areas.jpg",
      "area3.jpg",
      "area4.jpg",
      "areas-comunes/sala-y-balcones.jpg",
      "areas-comunes/rincon-peten.jpg",
      "area2.jpg",
      "area1.jpg",
      "gastronomia/terraza-restaurante.jpg",
      "gastronomia/comedor-interior.jpg",
      "area7.jpg",
      "area8.jpg",
      "area9.jpg",
    ]),
  },
  {
    slug: "casona-de-la-isla",
    name: "Hotel Casona de la Isla",
    location: "Isla de Flores",
    kind: "hotel",
    summary: "A orillas del lago, con piscina al aire libre, Restaurante Isla Bonita y Bar K´iin.",
    description: [
      "El Hotel Casona de la Isla está situado en la Isla de Flores, directamente a orillas del lago Petén Itzá. El hotel cuenta con piscina al aire libre y recepción las 24 horas, así como Wi-Fi gratuito en todas las instalaciones.",
      "Todas las habitaciones tienen aire acondicionado y ofrecen vistas al patio del hotel, al lago o a la piscina. Cada una incluye televisor de pantalla plana y baño privado con ducha y artículos de aseo gratuitos.",
      "El complejo alberga el Restaurante Isla Bonita y el Bar K´iin. También hay varios restaurantes y bares salón en los alrededores.",
      "El hotel ofrece servicios de lavandería, información turística y traslado gratuito al aeropuerto. El Aeropuerto Internacional Mundo Maya se encuentra a solo 3 km.",
      "A las parejas les encanta la ubicación — valorada con 9,2 sobre 10 para viajes de dos personas.",
    ],
    amenities: [
      "Piscina al Aire Libre",
      "Restaurante Isla Bonita",
      "Bar K´iin",
      "Wi-Fi Gratis",
      "Aire Acondicionado",
      "Servicio de Habitaciones",
      "Servicio de Lavandería",
      "Información Turística",
      "Traslado Gratuito al Aeropuerto",
      "Desayuno",
      "Recepción 24 Horas",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Estándar (Sencilla, Doble, Triple)",
        description:
          "Habitaciones confortables con aire acondicionado y vistas al patio, al lago o a la piscina. Equipadas con TV de pantalla plana y baño privado con ducha y artículos de aseo gratuitos.",
      },
    ],
    couplesRating: "9,2",
    features: ["Piscina al Aire Libre", "Restaurante Isla Bonita", "Bar K´iin", "Vista al Lago", "Wi-Fi Gratis"],
    restaurant: { name: "Restaurante Isla Bonita", href: "https://www.hotelesdepeten.com/restaurants/isla-bonita" },
    places: [aeropuerto3km, tikal, lagoFrente, islaEn],
    contact: contactCasonaIsla,
    reserveUrl: reserve("HotelCasonadelaIsla"),
    image: "/hoteles/casona-de-la-isla.webp",
    photos: photos("Casona de la Isla", [
      "piscina/patio-y-piscina-nocturno.jpg",
      "exteriores/balcones-y-patio-nocturno.jpg",
      "habitaciones/habitacion-doble.jpg",
      "piscina/piscina-y-balcones-dia.jpg",
      "piscina/coctel-junto-a-la-piscina.webp",
      "piscina/descanso-en-piscina-y-patio.webp",
      "gastronomia/bebida-en-el-patio.webp",
      "habitaciones/habitacion-familiar.jpg",
      "areas-comunes/sala-lounge.jpg",
      "habitaciones/habitacion-con-familia.jpg",
      "areas-comunes/lobby-decorado.jpg",
      "gastronomia/comedor-restaurante.jpg",
      "piscina/piscina-nocturna.jpg",
      "habitaciones/estancia-en-familia.jpg",
      "habitaciones/experiencia-familiar.jpg",
      "habitaciones/momento-familiar-cama.jpg",
      "habitaciones/bano-habitacion.jpg",
      "areas-comunes/sala-interior.jpg",
      "areas-comunes/detalle-decoracion-lobby.jpg",
      "exteriores/pasillo-y-balcones.jpg",
      "piscina/diversion-en-piscina.jpg",
      "piscina/descanso-junto-a-piscina.jpg",
      "gastronomia/equipo-bar-kiin.webp",
      "gastronomia/mesa-restaurante.jpg",
      "gastronomia/buffet-restaurante.jpg",
      "gastronomia/coctel-junto-a-piscina.jpg",
      "gastronomia/ambiente-restaurante.jpg",
      "gastronomia/musica-en-restaurante.jpg",
    ]),
  },
  {
    slug: "casa-turquesa",
    name: "Hotel Casa Turquesa",
    location: "Isla de Flores",
    kind: "hotel",
    summary: "Hotel 3 estrellas con terraza, piscina al aire libre y buen desayuno.",
    description: [
      "El Hotel Casa Turquesa se encuentra en la Isla de Flores y ofrece una terraza. Este hotel de 3 estrellas cuenta con piscina al aire libre y habitaciones con aire acondicionado y baño privado.",
      "El alojamiento cuenta con recepción 24 horas y mostrador de información turística. Las habitaciones están equipadas con TV de pantalla plana.",
      "El Aeropuerto Internacional Mundo Maya se encuentra a solo 3 km del hotel. El traslado gratuito al aeropuerto está incluido para los huéspedes.",
      "A las parejas les encanta la ubicación — le han puesto un 8,5 para viajes de dos personas.",
    ],
    amenities: [
      "Piscina al aire libre",
      "Wi-Fi gratis",
      "Aire acondicionado",
      "Baño privado",
      "TV de pantalla plana",
      "Recepción 24 horas",
      "Mostrador de información turística",
      "Traslado gratuito al aeropuerto",
      "Buen desayuno",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Estándar (Sencilla, Doble, Triple)",
        description: "16 cómodas habitaciones con aire acondicionado, baño privado, Wi-Fi y TV de pantalla plana.",
      },
    ],
    capacity: { value: 16, label: "Habitaciones" },
    couplesRating: "8,5",
    features: ["Piscina al Aire Libre", "Wi-Fi Gratis", "Traslado Gratuito al Aeropuerto", "Desayuno"],
    places: placesIsla,
    contact: {
      email: "casaturquesa@hotelesdepeten.com",
      phone: "+502 7867 5164",
      whatsapp: "50278675164",
      instagram: "https://www.instagram.com/casaturquesapeten/",
      address: "Flores, Petén, Guatemala",
      maps: "https://maps.app.goo.gl/w2R5D9Z6mLMb4SuG8",
    },
    reserveUrl: reserve("HotelCasaTurquesa40a"),
    image: "/hoteles/casa-turquesa.webp",
    photos: photos("Casa Turquesa", [
      "areas-comunes/terraza-al-atardecer.jpg",
      "exteriores/fachada-dia.jpg",
      "exteriores/balcones-frente-al-lago-dia.jpg",
      "habitaciones/habitacion-doble-vista-general.jpg",
      "piscina/piscina-nocturna.jpg",
      "areas-comunes/recepcion.jpg",
      "desayunos/comedor-vista-general.jpg",
      "exteriores/balcones-y-lago-al-atardecer.jpg",
      "habitaciones/habitacion-cama-doble.jpg",
      "habitaciones/habitacion-dos-camas.jpg",
      "habitaciones/habitacion-doble-ventanas.jpg",
      "habitaciones/detalle-cama-y-toallas.jpg",
      "habitaciones/detalle-de-bienvenida.jpg",
      "habitaciones/bano-con-ducha.jpg",
      "habitaciones/bano-vista-general.jpg",
      "piscina/piscina-desde-el-balcon.jpg",
      "piscina/jardin-junto-a-piscina.jpg",
      "exteriores/fachada-nocturna.jpg",
      "exteriores/escaleras-y-balcones.jpg",
      "exteriores/patio-y-hamaca.jpg",
      "areas-comunes/terraza-frente-al-lago-noche.jpg",
      "areas-comunes/pasillo-y-mural.jpg",
      "areas-comunes/detalle-recepcion.jpg",
      "areas-comunes/rincon-de-recuerdos.jpg",
      "desayunos/mesas-area-de-desayunos.jpg",
      "desayunos/sala-y-mesas.jpg",
    ]),
  },
  {
    slug: "villa-del-lago",
    name: "Hotel Villa del Lago",
    location: "Isla de Flores",
    kind: "hotel",
    summary: "Frente al lago, con piscina, dos terrazas, área de café y desayuno incluido.",
    description: [
      "Hotel Villa del Lago ofrece una estadía cómoda frente al lago con servicios prácticos para viajes cortos o largos. Los huéspedes disfrutan de Wi-Fi gratis, restaurante, servicio de lavandería, asistencia de tours, área de café, dos terrazas, desayuno incluido y traslado gratuito al aeropuerto.",
      "La propiedad cuenta con 24 habitaciones distribuidas entre opciones sencillas, dobles y triples, además de camas individuales. Todas están equipadas con baño privado, aire acondicionado, caja fuerte, Wi-Fi y TV.",
    ],
    amenities: [
      "Piscina",
      "Wifi",
      "Restaurante",
      "Servicio de lavandería",
      "Servicio de tours",
      "2 terrazas",
      "Área de café",
      "Traslado gratis al aeropuerto",
      "Desayuno incluido",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Sencillas, Dobles, Triples y de Camas Individuales",
        description:
          "24 habitaciones entre sencillas, dobles y triples. Todas equipadas con baño privado, aire acondicionado, caja fuerte, Wifi y TV.",
      },
    ],
    capacity: { value: 24, label: "Habitaciones" },
    features: ["Wi-Fi", "Restaurante", "2 Terrazas", "Área de Café", "Traslado Gratis al Aeropuerto"],
    places: placesIsla,
    contact: {
      email: "villadellago@hotelesdepeten.com",
      phone: "+502 7867 5181",
      whatsapp: "50278675181",
      instagram: "https://www.instagram.com/villadellagopeten/",
      address: "Isla de Flores, Petén, Guatemala",
      maps: "https://maps.app.goo.gl/rAdN1zwh2qnbh4H9A",
    },
    reserveUrl: reserve("HotelVilladelLago4be"),
    image: "/hoteles/villa-del-lago.webp",
    photos: photos("Villa del Lago", [
      "piscina/hero-piscina-horizontal.webp",
      "exteriores/fachada-nocturna-vista-general.jpg",
      "piscina/piscina-y-bebidas.webp",
      "piscina/piscina-patio-vista-general.webp",
      "gastronomia/terraza-restaurante-frente-al-lago.jpg",
      "habitaciones/habitacion-doble-con-vista.webp",
      "habitaciones/habitacion-premium-una-cama.webp",
      "habitaciones/habitacion-familiar-vista-general.jpg",
      "terrazas/balcon-con-vista-al-lago.jpg",
      "areas-comunes/sala-y-bienvenida-dia.webp",
      "areas-comunes/sala-vista-general.jpg",
      "areas-comunes/recepcion.jpg",
      "areas-comunes/estacion-de-agua-y-servicios.webp",
      "habitaciones/habitacion-cama-doble.jpg",
      "habitaciones/habitacion-dos-camas.jpg",
      "habitaciones/habitacion-camas-individuales.jpg",
      "habitaciones/detalle-cama-y-toallas.jpg",
      "habitaciones/escritorio-y-acceso-al-balcon.jpg",
      "habitaciones/mesa-de-noche-y-bienvenida.webp",
      "habitaciones/caja-de-seguridad.webp",
      "habitaciones/detalle-de-bienvenida.webp",
      "piscina/bebidas-junto-a-la-piscina.webp",
      "terrazas/terraza-frente-al-lago-nocturna.jpg",
      "terrazas/mesa-junto-al-balcon.jpg",
      "terrazas/balcon-con-sillon.jpg",
      "areas-comunes/sala-lounge.jpg",
      "areas-comunes/pasillo-interior.jpg",
      "areas-comunes/tienda-y-recuerdos.jpg",
      "areas-comunes/equipo-del-hotel.jpg",
      "exteriores/entrada-principal-nocturna.jpg",
      "exteriores/columnas-y-entrada-nocturna.jpg",
      "exteriores/fachada-y-balcones-nocturnos.jpg",
      "exteriores/entrada-decorada.jpg",
      "exteriores/decoracion-tradicional-fachada.jpg",
      "gastronomia/cena-en-terraza.jpg",
      "gastronomia/ambiente-restaurante-nocturno.jpg",
      "gastronomia/mesa-compartida-frente-al-lago.jpg",
      "gastronomia/experiencia-de-cocina-tradicional.jpg",
    ]),
  },
  {
    slug: "casazul",
    name: "Hotel Casazul",
    location: "Isla de Flores",
    kind: "hotel",
    summary: "Habitaciones en tonos azules a orillas del lago, con terraza en segunda planta.",
    description: [
      "El Hotel Casazul se encuentra a orillas del lago Petén Itzá, en la Isla de Flores, y ofrece habitaciones con terraza compartida. Dispone de recepción 24 horas y conexión Wi-Fi gratuita en las zonas comunes.",
      "Las habitaciones, decoradas en tonos azules claros, cuentan con aire acondicionado, TV de pantalla plana, minibar y baño privado con ducha y artículos de aseo gratuitos.",
      "En toda la Isla de Flores se encuentra una amplia variedad de restaurantes, bares y cafeterías. En la segunda planta del hotel hay una terraza adicional con vistas al lago.",
      "El Parque Nacional Tikal y el sitio arqueológico Yaxhá se encuentran aproximadamente a una hora y media en auto. A las parejas les encanta la ubicación — la han calificado con 9,7 para viajes de dos personas.",
    ],
    amenities: [
      "Wifi",
      "Servicio de lavandería",
      "Servicio de tours",
      "Terraza",
      "Área de café",
      "Traslado gratis al aeropuerto",
      "Servicio de habitaciones",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitaciones Sencillas, Dobles, Triples y de Camas Individuales",
        description:
          "10 habitaciones entre sencillas, dobles y triples. Todas equipadas con baño privado, aire acondicionado, caja fuerte, Wifi y TV.",
      },
    ],
    capacity: { value: 10, label: "Habitaciones" },
    couplesRating: "9,7",
    features: ["Traslado Aeropuerto Gratis", "Wi-Fi", "Terraza", "Servicio a la Habitación"],
    places: [aeropuerto3km, tikal, { name: "Sitio Arqueológico Yaxhá", distance: "1 h 30 min", tour: true }, lagoFrente],
    contact: {
      email: "casazul@hotelesdepeten.com",
      phone: "+502 7867 5451",
      whatsapp: "50278675451",
      instagram: "https://www.instagram.com/hotelcasazulpeten/",
      address: "Calle La Unión, Isla de Flores, Petén",
      maps: "https://maps.app.goo.gl/pmwaG9QEj6W3NYMW6",
    },
    reserveUrl: reserve("HotelCasazul"),
    image: "/hoteles/casazul.webp",
    photos: photos("Casazul", [
      "exteriores/fachada-nocturna-frontal.jpg",
      "exteriores/fachada-dia.jpg",
      "terrazas/terraza-azul-vista-general.jpg",
      "habitaciones/habitacion-doble-vista-general.jpg",
      "cafe/area-de-cafe-vista-general.jpg",
      "exteriores/fachada-nocturna-lateral.jpg",
      "habitaciones/habitacion-triple-vista-general.jpg",
      "terrazas/sala-en-terraza.jpg",
      "areas-comunes/recepcion.jpg",
      "habitaciones/habitacion-doble-camas.jpg",
      "habitaciones/detalle-toallas-y-cama.jpg",
      "habitaciones/detalle-de-bienvenida.jpg",
      "habitaciones/armario-habitacion.jpg",
      "habitaciones/bano-habitacion.jpg",
      "habitaciones/escritorio-y-television.jpg",
      "habitaciones/detalle-cama-y-toallas.jpg",
      "habitaciones/habitacion-triple-camas.jpg",
      "areas-comunes/decoracion-junto-a-escaleras.jpg",
      "areas-comunes/artesania-recepcion.jpg",
      "areas-comunes/lampara-artesanal.jpg",
      "areas-comunes/detalle-artesanias.jpg",
      "areas-comunes/sala-interior.jpg",
      "cafe/mesas-y-murales.jpg",
      "cafe/estacion-de-bebidas.jpg",
      "cafe/area-de-cafe-interior.jpg",
      "exteriores/entrada-y-balcones.jpg",
    ]),
  },
  {
    slug: "hotel-peten-express",
    name: "Hotel Petén Express",
    location: "Isla de Flores",
    kind: "hostel",
    summary: "Hostal con piscina cubierta, terraza y bar; camas individuales con casillero privado.",
    description: [
      "El Hotel Petén Express se encuentra en la Isla de Flores y dispone de terraza y bar. Este alojamiento ofrece restaurante, traslado gratuito al aeropuerto, servicio de habitaciones y Wi-Fi gratis en todo el alojamiento. El albergue cuenta con piscina cubierta y recepción 24 horas.",
      "En el albergue, todas las habitaciones están equipadas con baño compartido con ducha. Cada habitación cuenta con cargador, lámpara de lectura y casillero privado con llave.",
      "Todos los días se sirve un fantástico desayuno. A las parejas les encanta la ubicación — le han puesto un 9,0 para viajes de dos personas.",
      "El Aeropuerto Internacional Mundo Maya está a 3 km.",
    ],
    amenities: [
      "Piscina interior",
      "Traslado al aeropuerto gratis",
      "Servicio de habitaciones",
      "Habitaciones familiares",
      "Restaurante",
      "Wi-Fi gratis",
      "Bar",
      "Desayuno fantástico",
      "Recepción 24 horas",
      "Baños compartidos",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Camas Individuales",
        description:
          "22 camas individuales con cargador, lámpara de lectura y cortina. Todas equipadas con acceso a baño compartido, aire acondicionado, casillero privado con llave y Wi-Fi.",
      },
    ],
    capacity: { value: 22, label: "Camas" },
    couplesRating: "9,0",
    features: ["Piscina Interior", "Wi-Fi Gratis", "Traslado Gratuito al Aeropuerto", "Restaurante", "Bar"],
    places: placesIsla,
    contact: contactPeten,
    reserveUrl: reserve("HostalPetenExpress"),
    image: "/hoteles/hotel-peten-express.webp",
    photos: photos("Hotel Peten Express", [
      "hero.jpg",
      "piscina.jpg",
      "piscina1.jpg",
      "piscina2.jpg",
      "piscina3.jpg",
      "piscina4.jpg",
      "hab.jpg",
      "hab1.jpg",
      "hab2.jpg",
      "hab3.jpg",
      "hab4.jpg",
      "hab5.jpg",
      "hab7.jpg",
      "hab8.jpg",
      "area.jpg",
      "area1.jpg",
      "area3.jpg",
      "area4.jpg",
    ]),
  },
  {
    slug: "casa-calipso",
    name: "Casa Calipso",
    location: "Isla de Flores",
    kind: "apartments",
    summary: "4 apartamentos boutique frente a Casona de la Isla, con desayuno y acceso a su piscina.",
    description: [
      "Casa Calipso ofrece 4 apartamentos boutique en la Isla de Flores, ubicados directamente frente al Hotel Casona de la Isla.",
      "La propiedad incluye 2 apartamentos con 1 cama king cada uno y 2 apartamentos con 2 camas dobles cada uno, más 1 habitación totalmente equipada con baño privado y 2 camas semi-dobles (para 2 a 4 personas).",
      "Cada unidad cuenta con sala de estar con sofá cama, cocina completa con área de desayuno, aire acondicionado, Wi-Fi, TV de pantalla plana y baño completo con agua caliente.",
      "Los huéspedes disfrutan de desayuno diario incluido en el Hotel Casona de la Isla, así como acceso completo a todas las instalaciones del hotel, incluyendo la piscina al aire libre.",
    ],
    amenities: [
      "Desayuno Incluido en Casona de la Isla",
      "Acceso a Piscina (Casona de la Isla)",
      "Cocina Completa con Área de Desayuno",
      "Sala de Estar con Sofá Cama",
      "Aire Acondicionado",
      "Wi-Fi",
      "TV de Pantalla Plana",
      "Baño Completo con Agua Caliente",
    ],
    roomsTitle: "Opciones",
    rooms: [
      {
        name: "Apartamento King (×2)",
        description:
          "1 cama king, sala con sofá cama, cocina completa, aire acondicionado, Wi-Fi, TV y baño completo con agua caliente.",
      },
      {
        name: "Apartamento Doble (×2)",
        description:
          "2 camas dobles, sala con sofá cama, cocina completa, aire acondicionado, Wi-Fi, TV y baño completo con agua caliente.",
      },
    ],
    capacity: { value: 4, label: "Apartamentos" },
    features: ["Desayuno Incluido", "Acceso a Piscina", "Cocina Completa", "Sala de Estar", "Aire Acondicionado", "Wi-Fi"],
    places: [aeropuerto3km, tikal, { name: "Lago Petén Itzá", distance: "En la isla" }, islaEn],
    contact: contactCasonaIsla,
    reserveUrl: reserve("HotelCasonadelaIsla"),
    image: "/hoteles/casa-calipso.webp",
    photos: photos("Casa Calipso", [
      "hero.jpg",
      "DSC09479.jpg",
      "DSC09483.jpg",
      "DSC09495.jpg",
      "DSC09501.jpg",
      "DSC09513.jpg",
      "DSC09520.jpg",
      "DSC09596.jpg",
      "DSC09597.jpg",
      "DSC09598.jpg",
      "DSC09617.jpg",
      "DSC09666.jpg",
      "DSC09699.jpg",
      "DSC09721.jpg",
      "DSC09747.jpg",
      "DSC09758.jpg",
      "DSC09759.jpg",
      "DSC09767.jpg",
      "DSC09768.jpg",
      "DSC09774.jpg",
      "DSC09777.jpg",
      "DSC09788.jpg",
      "DSC09810.jpg",
      "DSC02005.jpg",
      "DSC02028.jpg",
      "DSC02041.jpg",
      "DSC02069.jpg",
    ]),
  },
  {
    slug: "casa-morales",
    name: "Casa Morales",
    location: "Isla de Flores",
    kind: "apartments",
    summary: "4 apartamentos boutique con cama queen, frente a Casona de la Isla y con desayuno.",
    description: [
      "Casa Morales ofrece 4 apartamentos boutique en la Isla de Flores, ubicados directamente frente al Hotel Casona de la Isla.",
      "La propiedad cuenta con 4 apartamentos con 1 cama queen cada uno.",
      "Cada unidad cuenta con sala de estar con sofá cama, kitchenette con área de desayuno, aire acondicionado, Wi-Fi, TV de pantalla plana y baño completo con agua caliente.",
      "Los huéspedes disfrutan de desayuno diario incluido en el Hotel Casona de la Isla, así como acceso completo a todas las instalaciones del hotel, incluyendo la piscina al aire libre.",
    ],
    amenities: [
      "Desayuno Incluido en Casona de la Isla",
      "Acceso a Piscina (Casona de la Isla)",
      "Kitchenette con Área de Desayuno",
      "Sala de Estar con Sofá Cama",
      "Aire Acondicionado",
      "Wi-Fi",
      "TV de Pantalla Plana",
      "Baño Completo con Agua Caliente",
    ],
    roomsTitle: "Opciones",
    rooms: [
      {
        name: "Apartamento Queen (×4)",
        description:
          "1 cama queen, sala con sofá cama, kitchenette con área de desayuno, aire acondicionado, Wi-Fi, TV y baño completo con agua caliente.",
      },
    ],
    capacity: { value: 4, label: "Apartamentos" },
    features: ["Desayuno Incluido", "Acceso a Piscina", "Kitchenette", "Sala de Estar", "Aire Acondicionado", "Wi-Fi"],
    places: [aeropuerto3km, tikal, { name: "Lago Petén Itzá", distance: "En la isla" }, islaEn],
    contact: contactCasonaIsla,
    reserveUrl: reserve("HotelCasonadelaIsla"),
    image: "/hoteles/casa-morales.webp",
    photos: photos("Casa Morales", [
      "hero.jpg",
      "5O6A5215.jpg",
      "0J6V1637.jpg",
      "264617920.jpg",
      "264617928.jpg",
      "264631549.jpg",
      "533622081.jpg",
      "533622084.jpg",
      "5O6A5143.jpg",
      "5O6A5157.jpg",
      "5O6A5158.jpg",
      "5O6A5164.jpg",
      "5O6A5175.jpg",
      "asdsad.jpg",
      "casa-morales (1).jpg",
      "casamorales-2.jpg",
      "DSC04707 (1).jpg",
      "DSC04721.jpg",
      "DSC_0068.jpg",
      "DSC_0075.jpg",
      "DSC_0168.jpg",
      "DSC_0208.jpg",
      "DSC_0217.jpg",
      "DSC_0253.jpg",
    ]),
  },
  {
    slug: "casa-esmeralda",
    name: "Casa Esmeralda",
    location: "Isla de Flores",
    kind: "residence",
    summary: "Casa a orillas del lago, ícono de la arquitectura vernácula, con dos balcones al lago.",
    description: [
      "Encantadora casa a orillas del Lago Petén Itzá en la Isla de Flores, Petén. Esta casa, que es un ícono de la arquitectura vernácula de Petén. Tiene acceso tanto por el anillo periférico central como por el anillo periférico frente al Lago. Está ubicada en la zona residencial de la Isla, por lo que goza de bastante tranquilidad y seguridad.",
    ],
    amenities: [
      "Lavandería (adicional)",
      "Cocina totalmente equipada",
      "Bar completo",
      "Comedor",
      "Recibidor",
      "Sala familiar con TV",
      "Baño de visitas",
      "Dos balcones hacia el lago",
      "TV y A/C en cada habitación",
      "Wifi en toda la casa",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitación Principal",
        description:
          "1 habitación principal con baño completo, con 1 cama king y 1 litera (2 a 5 personas). Incluye TV, A/C y Wifi.",
      },
      {
        name: "Habitación 2",
        description: "1 habitación totalmente equipada con baño privado y cama king (2 a 3 personas). Incluye TV, A/C y Wifi.",
      },
      {
        name: "Habitación 3",
        description:
          "1 habitación totalmente equipada con baño privado y 2 camas semi-dobles (2 a 4 personas). Incluye TV, A/C y Wifi.",
      },
    ],
    capacity: { value: 3, label: "Habitaciones" },
    features: ["3 Habitaciones", "Acceso al Lago", "Wi-Fi", "A/C", "Balcones"],
    places: placesCasas,
    contact: {
      email: "reservaciones@hotelesdepeten.com",
      phone: "+502 7867 5181",
      address: "Isla de Flores, Petén, Guatemala",
      maps: "https://www.google.com/maps/search/?api=1&query=Isla%20de%20Flores%2C%20Pet%C3%A9n%2C%20Guatemala",
    },
    reserveUrl: reserveCasas,
    image: "/hoteles/casa-esmeralda.webp",
    photos: photos("Casa Esmeralda", [
      "exterior4.jpg",
      "exterior.jpg",
      "exterior1.jpg",
      "exterior2.jpg",
      "exterior3.jpg",
      "habitacion.jpg",
      "habitacion1.jpg",
      "habitacion2.jpg",
      "habitacion3.jpg",
      "habitacion4.jpg",
      "habitacion5.jpg",
      "habitacion6.jpg",
      "habitacion7.jpg",
      "habitacion8.jpg",
      "habitacion9.jpg",
      "habitacion10.jpg",
      "habitacion11.jpg",
      "bañohabitacion.jpg",
      "areacomun.jpg",
      "areacomun1.jpg",
      "areacomun2.jpg",
      "areacomun3.jpg",
      "areacomun4.jpg",
      "areacomun5.jpg",
      "areacomun6.jpg",
      "areacomun7.jpg",
      "areacomun8.jpg",
      "areacomun9.jpg",
      "areacomun10.jpg",
      "areacomun11.jpg",
      "areacomun12.jpg",
      "areacomun13.jpg",
      "areacomun14.jpg",
      "areacomun15.jpg",
      "areacomun16.jpg",
      "areacomun17.jpg",
    ]),
  },
  {
    slug: "casa-violeta",
    name: "Casa Violeta",
    location: "Isla de Flores",
    kind: "residence",
    summary: "Casa a una cuadra del parque central de Flores, con terraza con pérgola y sala.",
    description: [
      "Encantadora casa en el corazón de la Isla de Flores, Petén. Ubicada a solo 1 cuadra del parque central de Flores y la catedral. Es una de las zonas residenciales de la Isla, por lo que goza de bastante tranquilidad y seguridad. Esta casa, que es un ícono de la arquitectura vernácula de Petén.",
    ],
    amenities: [
      "Lavandería (adicional)",
      "Cocina totalmente equipada",
      "Barra de cocina",
      "Comedor",
      "Sala familiar",
      "TV en Sala/Cocina",
      "Baño de visitas",
      "Terraza con pérgola y sala",
      "A/C en cada habitación",
      "Wi-Fi en toda la casa",
    ],
    roomsTitle: "Habitaciones",
    rooms: [
      {
        name: "Habitación 1 — Queen + Litera",
        description:
          "Habitación totalmente equipada con baño privado: Cama Queen + litera (4 personas). Incluye baño privado, aire acondicionado, Wi-Fi y TV.",
      },
      {
        name: "Habitación 2 — Queen + Sofá Cama",
        description:
          "Habitación totalmente equipada con baño privado: Cama Queen + sofá cama (3 personas). Incluye baño privado, aire acondicionado, Wi-Fi y TV.",
      },
    ],
    capacity: { value: 2, label: "Habitaciones" },
    features: ["2 Habitaciones", "Cocina Completa", "Wi-Fi", "A/C", "Terraza"],
    places: placesCasas,
    contact: {
      email: "reservaciones@hotelesdepeten.com",
      phone: "+502 7867 5181",
      address: "Isla de Flores, Petén, Guatemala",
      maps: "https://maps.app.goo.gl/2LrZG5mZwLtTurNFA",
    },
    reserveUrl: reserveCasas,
    image: "/hoteles/casa-violeta.webp",
    photos: photos("Casa Violeta", [
      "exterior1.jpg",
      "exterior.jpg",
      "exterior2.jpg",
      "habitacion.jpg",
      "habitacion1.jpg",
      "habitacion2.jpg",
      "habitacion3.jpg",
      "habitacion4.jpg",
      "habitacion5.jpg",
      "habitacion6.jpg",
      "habitacion7.jpg",
      "habitacion8.jpg",
      "habitacion9.jpg",
      "habitacion10.jpg",
      "habitacion11.jpg",
      "habitacion12.jpg",
      "areacomun.jpg",
      "areacomun2.jpg",
      "areacomun3.jpg",
      "areacomun4.jpg",
      "areacomun5.jpg",
      "areacomun6.jpg",
    ]),
  },
];

export const hotelKindLabels: Record<HotelKind, string> = {
  hotel: "Hotel",
  hostel: "Hostal",
  apartments: "Apartamentos",
  residence: "Residencia",
};

export const hotelKindPlurals: Record<HotelKind, string> = {
  hotel: "Hoteles",
  hostel: "Hostales",
  apartments: "Apartamentos",
  residence: "Residencias",
};

export const hotelsCount = hotels.length;

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export const hotelHref = (h: Pick<Hotel, "slug">) => `/hoteleria/${h.slug}`;
