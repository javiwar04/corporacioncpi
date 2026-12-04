import type { ImageLoaderProps } from "next/image";

// Las fotos de los hoteles viven en hotelesdepeten.com (misma empresa).
// En vez de copiarlas, se piden a su propio optimizador de Next, que las entrega
// en WebP al ancho exacto: no pasan por el optimizador de este sitio.
export const HOTEL_IMAGE_ORIGIN = "https://www.hotelesdepeten.com";

export function isHotelImage(src: string): boolean {
  return src.startsWith(HOTEL_IMAGE_ORIGIN);
}

// Anchos que acepta su optimizador (cualquier otro responde 400).
const ALLOWED_WIDTHS = [32, 64, 128, 256, 384, 640, 828, 1080, 1200, 1920];

export function hotelImageLoader({ src, width, quality }: ImageLoaderProps): string {
  const path = src.slice(HOTEL_IMAGE_ORIGIN.length);
  const w = ALLOWED_WIDTHS.find((a) => a >= width) ?? ALLOWED_WIDTHS[ALLOWED_WIDTHS.length - 1];
  return `${HOTEL_IMAGE_ORIGIN}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=${quality ?? 75}`;
}

/** Props extra para <Image>: usa el loader de hotelesdepeten.com cuando la foto es de allá. */
export function remoteImageProps(src: string): { loader?: typeof hotelImageLoader } {
  return isHotelImage(src) ? { loader: hotelImageLoader } : {};
}
