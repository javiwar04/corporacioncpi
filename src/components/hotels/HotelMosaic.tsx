"use client";

import Image from "next/image";
import Link from "next/link";
import { remoteImageProps } from "@/lib/hotelImage";

// Mosaico de 3 fotos (una grande + dos chicas) que lleva a la ficha del hotel.
export function HotelMosaic({
  images,
  name,
  href,
  badge,
  className = "",
}: {
  images: string[];
  name: string;
  href: string;
  badge?: React.ReactNode;
  className?: string;
}) {
  const [main, ...rest] = images;
  return (
    <Link
      href={href}
      className={`group relative grid grid-cols-3 grid-rows-2 gap-1.5 overflow-hidden rounded-xl2 ${className}`}
      aria-label={`Ver ${name}`}
    >
      <div className="relative col-span-2 row-span-2 overflow-hidden bg-navy/5">
        <Image
          {...remoteImageProps(main)}
          src={main}
          alt={name}
          fill
          sizes="(max-width:1024px) 66vw, 40vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      {rest.slice(0, 2).map((src, i) => (
        <div key={src} className="relative overflow-hidden bg-navy/5">
          <Image
            {...remoteImageProps(src)}
            src={src}
            alt={`${name} — foto ${i + 2}`}
            fill
            sizes="(max-width:1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ))}
      {badge && <div className="pointer-events-none absolute left-3 top-3">{badge}</div>}
    </Link>
  );
}
