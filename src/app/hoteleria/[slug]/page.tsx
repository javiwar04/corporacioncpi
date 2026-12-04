import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hotels, getHotelBySlug, hotelBrand } from "@/data/hotels";
import { HotelDetail } from "@/components/hotels/HotelDetail";

export function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const hotel = getHotelBySlug(params.slug);
  if (!hotel) return {};
  return {
    title: `${hotel.name} · ${hotelBrand.name}`,
    description: hotel.summary,
    openGraph: {
      title: `${hotel.name} · ${hotelBrand.name}`,
      description: hotel.summary,
      images: [{ url: hotel.image }],
    },
  };
}

export default function HotelPage({ params }: { params: { slug: string } }) {
  const hotel = getHotelBySlug(params.slug);
  if (!hotel) notFound();
  return <HotelDetail hotel={hotel} />;
}
