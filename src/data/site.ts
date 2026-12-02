// Configuración global del sitio. Los valores sensibles vienen de variables de entorno.

export const site = {
  name: "Corporación CPI",
  legalName: "Corporación CPI",
  tagline: "Diseñamos el Futuro, Lo Construimos Contigo.",
  description:
    "Desarrollo inmobiliario premium en Guatemala. Residenciales, comercios y proyectos industriales con más de 10 años de experiencia y +30 proyectos ejecutados.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.desarrolloscpi.com",

  // Número único de contacto (dic. 2026): llamadas y WhatsApp van al mismo.
  phone: process.env.NEXT_PUBLIC_PHONE || "+502 5606 4737",
  // Número al que llegan TODOS los WhatsApp del sitio (botones de proyecto, unidad y formulario).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50256064737",
  // Correo PENDIENTE de confirmar — ver CONTENT_TODO.md
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  address: "5ta avenida 15-45 zona 10, Edificio Centro Empresarial of. 105 Torre I, Guatemala",

  social: {
    facebook: "https://facebook.com/cpicorporacion",
    instagram: "https://instagram.com/cpicorporacion",
  },

  stats: {
    years: "+10",
    collaborators: "+55",
    projects: "+30",
  },

  values: [
    { title: "Coordinación · Eficiencia", icon: "workflow" },
    { title: "Atención · Calidad", icon: "quality" },
    { title: "Honestidad · Transparencia", icon: "handshake" },
  ],

  nav: [
    { label: "Inicio", href: "/" },
    { label: "Residenciales", href: "/proyectos" },
    { label: "IMANA", detail: "Parque industrial", href: "/proyectos/imana" },
    { label: "Hotelería", href: "/hoteleria" },
    { label: "Nosotros", href: "/contacto" },
  ],

  map: {
    provider: process.env.NEXT_PUBLIC_MAP_PROVIDER || "osm",
    tileUrl: process.env.NEXT_PUBLIC_MAP_TILE_URL || "",
    tileKey: process.env.NEXT_PUBLIC_MAP_TILE_KEY || "",
  },
} as const;

export type Site = typeof site;
