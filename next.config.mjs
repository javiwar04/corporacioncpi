/** @type {import('next').NextConfig} */
const nextConfig = {
  // Desactivado por la maqueta 3D (react-three-fiber): en dev, StrictMode monta el
  // Canvas dos veces y acumula contextos WebGL hasta agotar el límite del navegador
  // ("Error creating WebGL context"). Solo afecta a desarrollo. Ver Masterplan3D.
  reactStrictMode: false,
  // Permite builds de validación en una carpeta aparte (NEXT_DIST_DIR=.next-check)
  // para no interferir con el `.next` de un `next dev` en ejecución.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Enlaces viejos que ya circularon (WhatsApp, redes): no deben dar 404.
  async redirects() {
    return [
      // Portal de Antigua se vendió (dic. 2026) → portafolio de ejecutados.
      { source: "/proyectos/portal-de-antigua", destination: "/proyectos-ejecutados/casa-remodelada-portal-de-antigua", permanent: false },
      { source: "/proyectos/portal-de-antigua/:path*", destination: "/proyectos-ejecutados/casa-remodelada-portal-de-antigua", permanent: false },
      // Antigua Gardens pasó a llamarse Villa Armonía.
      { source: "/proyectos/antigua-gardens", destination: "/proyectos/villa-armonia", permanent: true },
      { source: "/proyectos/antigua-gardens/:path*", destination: "/proyectos/villa-armonia/:path*", permanent: true },
      // Casa Tierra y Casa Aire se separaron en dos fichas (dic. 2026)
      { source: "/proyectos/casa-tierra-y-casa-aire/viviendas/casa-aire", destination: "/proyectos/casa-aire/viviendas/casa-aire", permanent: true },
      { source: "/proyectos/casa-tierra-y-casa-aire/viviendas/casa-tierra", destination: "/proyectos/casa-tierra/viviendas/casa-tierra", permanent: true },
      { source: "/proyectos/casa-tierra-y-casa-aire", destination: "/proyectos/casa-tierra", permanent: true },
    ];
  },
  images: {
    // Los assets del proyecto son locales (public/). Formatos modernos primero.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
