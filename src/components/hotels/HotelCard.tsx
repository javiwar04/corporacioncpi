import Image from "next/image";
import Link from "next/link";
import { type Hotel, hotelKindLabels, hotelHref } from "@/data/hotels";
import { Icon } from "@/components/ui/Icon";

// Tarjeta de un alojamiento: foto, tipo, nombre, lo esencial y dos acciones parejas.
export function HotelCard({ hotel }: { hotel: Hotel }) {
  const href = hotelHref(hotel);
  return (
    <article className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-navy/5">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide text-navy backdrop-blur">
          {hotelKindLabels[hotel.kind]}
        </span>
        {hotel.couplesRating && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/80 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
            <Icon name="star" size={13} className="text-gold" /> {hotel.couplesRating}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-medium text-navy">
          <Link href={href} className="hover:text-gold-deep">{hotel.name}</Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-navy/55">
          <Icon name="pin" size={15} className="text-gold" /> {hotel.location}
          {hotel.capacity && (
            <span className="ml-auto whitespace-nowrap text-navy/60">
              {hotel.capacity.value} {hotel.capacity.label.toLowerCase()}
            </span>
          )}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-navy/70">{hotel.summary}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-navy/8 pt-4">
          {hotel.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-1.5 text-xs text-navy/70">
              <Icon name="check" size={14} className="mt-px shrink-0 text-gold-deep" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <Link href={href} className="btn-ghost justify-center px-3 text-sm">
            Ver detalles
          </Link>
          <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center px-3 text-sm">
            Reservar
          </a>
        </div>
      </div>
    </article>
  );
}
