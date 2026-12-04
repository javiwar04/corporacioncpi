import Link from "next/link";
import { type Hotel, hotelBrand, hotelKindLabels, hotelHref } from "@/data/hotels";
import { Icon, type IconName } from "@/components/ui/Icon";
import { HotelMosaic } from "./HotelMosaic";

// Fotos para el mosaico: la portada y, si se puede, una habitación y otro ambiente distinto.
function mosaicImages(hotel: Hotel): string[] {
  const out = [hotel.image];
  const used = new Set<string | undefined>();
  const room = hotel.photos.find((p) => p.category === "Habitaciones");
  if (room) {
    out.push(room.src);
    used.add("Habitaciones");
  }
  for (const p of hotel.photos.slice(1)) {
    if (out.length >= 3) break;
    if (out.includes(p.src)) continue;
    if (p.category && used.has(p.category)) continue;
    out.push(p.src);
    if (p.category) used.add(p.category);
  }
  return out;
}

// Presentación de un alojamiento en el listado.
// "wide": fotos a un lado e información al otro (alterna lados en PC).
// "stack": fotos arriba e información abajo, para mostrar dos por fila.
export function HotelFeature({
  hotel,
  variant = "wide",
  reverse = false,
}: {
  hotel: Hotel;
  variant?: "wide" | "stack";
  reverse?: boolean;
}) {
  const href = hotelHref(hotel);
  const facts: { icon: IconName; value: string; label: string }[] = [
    ...(hotel.capacity ? [{ icon: "bed" as IconName, value: String(hotel.capacity.value), label: hotel.capacity.label }] : []),
    ...(hotel.couplesRating ? [{ icon: "star" as IconName, value: hotel.couplesRating, label: "Parejas" }] : []),
    { icon: "clock", value: hotelBrand.checkIn, label: "Check-in" },
  ];
  const wide = variant === "wide";

  return (
    <article
      className={`card overflow-hidden p-3 sm:p-4 ${
        wide ? "grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-8" : "flex flex-col"
      }`}
    >
      <HotelMosaic
        images={mosaicImages(hotel)}
        name={hotel.name}
        href={href}
        className={`aspect-[3/2] ${wide && reverse ? "lg:order-2" : ""} ${wide ? "lg:aspect-[4/3]" : ""}`}
        badge={
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide text-navy backdrop-blur">
            {hotelKindLabels[hotel.kind]}
          </span>
        }
      />

      <div className={`flex flex-1 flex-col px-2 pb-2 ${wide ? "lg:py-4" : "pt-5"}`}>
        <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
          <Icon name="pin" size={14} /> {hotel.location}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-navy sm:text-3xl">
          <Link href={href} className="hover:text-gold-deep">{hotel.name}</Link>
        </h3>
        <p className="mt-3 leading-relaxed text-navy/70">{hotel.summary}</p>

        <dl className="mt-5 flex gap-px overflow-hidden rounded-xl border border-navy/8 bg-navy/8">
          {facts.map((f) => (
            <div key={f.label} className="flex min-w-0 flex-1 items-center justify-center gap-2 bg-cream px-2 py-3">
              <Icon name={f.icon} size={18} className="shrink-0 text-gold-deep" />
              <div className="min-w-0 leading-tight">
                <dd className="font-serif text-lg font-semibold text-navy">{f.value}</dd>
                <dt className="truncate text-[0.6rem] uppercase tracking-wide text-navy/50">{f.label}</dt>
              </div>
            </div>
          ))}
        </dl>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
          {hotel.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2 text-[0.8rem] leading-snug text-navy/75 sm:text-sm">
              <Icon name="check" size={16} className="mt-0.5 shrink-0 text-gold-deep" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="grid grid-cols-2 gap-2">
            <Link href={href} className="btn-primary justify-center px-3">
              Ver {hotel.kind === "hotel" ? "hotel" : "detalles"}
            </Link>
            <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center px-3">
              <Icon name="calendar" size={16} /> Reservar
            </a>
          </div>
          <a
            href={`tel:${hotel.contact.phone.replace(/\s/g, "")}`}
            className="mt-3 flex items-center justify-center gap-2 text-sm text-navy/55 hover:text-navy"
          >
            <Icon name="phone" size={15} className="text-gold-deep" /> Reservaciones {hotel.contact.phone}
          </a>
        </div>
      </div>
    </article>
  );
}
