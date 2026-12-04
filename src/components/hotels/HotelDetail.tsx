import Link from "next/link";
import { type Hotel, hotels, hotelBrand, hotelKindLabels } from "@/data/hotels";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ResidenceHero } from "@/components/residence/ResidenceHero";
import { ResidenceNav } from "@/components/residence/ResidenceNav";
import { HotelGallery } from "./HotelGallery";
import { HotelCard } from "./HotelCard";

const wa = (n: string, hotel: string) =>
  `https://wa.me/${n}?text=${encodeURIComponent(`Hola, quisiera información para hospedarme en ${hotel}.`)}`;

// Ficha de un hotel / alojamiento. Mismo esquema que la ficha de una casa:
// fotos → qué es → datos clave → secciones → reservar.
export function HotelDetail({ hotel }: { hotel: Hotel }) {
  const { contact } = hotel;
  const whatsapp = contact.whatsapp ? wa(contact.whatsapp, hotel.name) : null;

  const facts: { icon: IconName; label: string; value: string }[] = [
    ...(hotel.capacity ? [{ icon: "bed" as IconName, label: hotel.capacity.label, value: String(hotel.capacity.value) }] : []),
    { icon: "clock", label: "Check-in", value: hotelBrand.checkIn },
    { icon: "clock", label: "Check-out", value: hotelBrand.checkOut },
    ...(hotel.couplesRating ? [{ icon: "star" as IconName, label: "Parejas", value: `${hotel.couplesRating}/10` }] : []),
  ];

  const sections = [
    { id: "resumen", label: "Resumen" },
    { id: "habitaciones", label: hotel.roomsTitle },
    { id: "fotos", label: "Fotos" },
    { id: "alrededores", label: "Cerca" },
    { id: "contacto", label: "Contacto" },
  ];

  const others = hotels.filter((h) => h.slug !== hotel.slug && h.kind === hotel.kind);
  const more = (others.length >= 3 ? others : [...others, ...hotels.filter((h) => h.slug !== hotel.slug && h.kind !== hotel.kind)]).slice(0, 3);

  const sectionTitle = "font-serif text-2xl font-medium text-navy sm:text-3xl";

  const contactItems: { icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
    { icon: "phone", label: "Teléfono", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    ...(whatsapp ? [{ icon: "whatsapp" as IconName, label: "WhatsApp", value: contact.phone, href: whatsapp, external: true }] : []),
    { icon: "mail", label: "Correo", value: contact.email, href: `mailto:${contact.email}` },
    ...(contact.instagram
      ? [{ icon: "instagram" as IconName, label: "Instagram", value: "@" + contact.instagram.split("/").filter(Boolean).pop(), href: contact.instagram, external: true }]
      : []),
    { icon: "pin", label: "Ubicación", value: contact.address, href: contact.maps, external: true },
  ];

  return (
    <div id="top" className="bg-cream pb-24 lg:pb-0">
      {/* Celular: barra fija con reservar */}
      <div
        data-lead-bar
        className="fixed inset-x-0 bottom-0 z-[55] flex items-center gap-3 border-t border-navy/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.68rem] uppercase tracking-wide text-navy/50">{hotelKindLabels[hotel.kind]} · {hotel.location}</p>
          <p className="truncate font-serif text-lg font-semibold leading-tight text-navy">{hotel.name}</p>
        </div>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escribir a ${hotel.name} por WhatsApp`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#25D366] text-white"
          >
            <Icon name="whatsapp" size={20} />
          </a>
        )}
        <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg bg-gold px-4 py-3 text-sm font-semibold text-navy">
          Reservar
        </a>
      </div>

      {/* Migas + fotos */}
      <div className="container-cpi pt-5 sm:pt-6">
        <nav aria-label="Breadcrumb" className="mb-4 hidden items-center gap-1.5 text-sm text-navy/55 sm:flex">
          <Link href="/" className="hover:text-gold">Inicio</Link>
          <Icon name="chevron-right" size={14} />
          <Link href="/hoteleria" className="hover:text-gold">Hoteles</Link>
          <Icon name="chevron-right" size={14} />
          <span className="text-navy/90">{hotel.name}</span>
        </nav>
        <ResidenceHero
          images={hotel.photos.map((p) => p.src)}
          title={hotel.name}
          badge={
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy backdrop-blur">
              {hotelKindLabels[hotel.kind]}
            </span>
          }
        />
      </div>

      {/* Título y datos clave */}
      <section className="container-cpi pb-8 pt-6">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
          {hotelBrand.name} · {hotelKindLabels[hotel.kind]}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-medium leading-tight text-navy sm:text-5xl">{hotel.name}</h1>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-navy/60">
          <Icon name="pin" size={16} className="mt-0.5 shrink-0 text-gold" /> {hotel.location}
        </p>

        <dl className="mt-6 flex gap-px overflow-hidden rounded-xl2 border border-navy/8 bg-navy/8">
          {facts.map((f) => (
            <div key={f.label} className="flex min-w-0 flex-1 flex-col items-center bg-white px-1 py-4 text-center">
              <Icon name={f.icon} size={20} className="text-gold-deep" />
              <dd className="mt-1.5 whitespace-nowrap font-serif text-lg font-semibold leading-tight text-navy sm:text-xl">{f.value}</dd>
              <dt className="text-[0.62rem] uppercase tracking-wide text-navy/45 sm:text-[0.66rem]">{f.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <ResidenceNav items={sections} name={hotel.name} ctaHref={hotel.reserveUrl} ctaLabel="Reservar ahora" ctaIcon="calendar" />

      <div className="container-cpi grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-14">
          {/* Resumen */}
          <section id="resumen" className="scroll-mt-32">
            <h2 className={sectionTitle}>Descripción</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-navy/75">
              {hotel.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy/50">Amenidades</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {hotel.amenities.map((a) => {
                const isRestaurant = hotel.restaurant && a === hotel.restaurant.name;
                return (
                  <li key={a} className="flex items-start gap-2 rounded-xl border border-navy/8 bg-white px-3 py-2.5 text-[0.8rem] leading-snug text-navy/80 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm">
                    <Icon name="check" size={16} className="mt-px shrink-0 text-gold-deep" />
                    <span className="min-w-0 flex-1">
                      {a}
                      {isRestaurant && (
                        <a href={hotel.restaurant!.href} target="_blank" rel="noopener noreferrer" className="mt-0.5 block text-xs font-semibold text-gold-deep hover:text-navy">
                          Ver restaurante →
                        </a>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Habitaciones / Opciones */}
          <section id="habitaciones" className="scroll-mt-32">
            <h2 className={sectionTitle}>{hotel.roomsTitle}</h2>
            <div className={`mt-5 grid gap-4 ${hotel.rooms.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {hotel.rooms.map((r, i) => (
                <article
                  key={r.name}
                  className={`card p-5 sm:p-6 ${hotel.rooms.length % 2 === 1 && i === hotel.rooms.length - 1 && hotel.rooms.length > 1 ? "sm:col-span-2" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold-deep">
                      <Icon name="bed" size={20} />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-navy">{r.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/70">{r.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full justify-center sm:w-auto">
              <Icon name="calendar" size={17} /> Ver disponibilidad y tarifas
            </a>
          </section>

          {/* Fotos */}
          <section id="fotos" className="scroll-mt-32">
            <h2 className={sectionTitle}>Galería de fotos</h2>
            <p className="mt-1 text-sm text-navy/60">{hotel.photos.length} fotos · toque una para ampliarla.</p>
            <div className="mt-5">
              <HotelGallery photos={hotel.photos} title={hotel.name} />
            </div>
          </section>

          {/* Alrededores */}
          <section id="alrededores" className="scroll-mt-32">
            <h2 className={sectionTitle}>Guía local</h2>
            <p className="mt-1 text-sm text-navy/60">Puntos de interés cerca de {hotel.name}.</p>
            <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {hotel.places.map((p) => (
                <li key={p.name} className="card flex flex-col p-4 text-center">
                  <span className="whitespace-nowrap font-serif text-[1.05rem] font-semibold text-navy sm:text-xl">{p.distance}</span>
                  <span className="mt-1 flex-1 text-xs text-navy/60">{p.name}</span>
                  {p.tour ? (
                    <a
                      href={hotelBrand.tours}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 rounded-lg bg-cream py-2 text-xs font-semibold text-gold-deep hover:text-navy"
                    >
                      Ver tour →
                    </a>
                  ) : (
                    <span className="mt-3 py-2 text-xs text-transparent" aria-hidden>
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Contacto y reserva */}
          <section id="contacto" className="scroll-mt-32">
            <div className="rounded-xl2 bg-navy p-6 text-white sm:p-8">
              <h2 className="font-serif text-2xl font-medium sm:text-3xl">¡Reserva ahora!</h2>
              <p className="mt-2 text-white/70">
                Reserve directo con {hotel.name}. Check-in {hotelBrand.checkIn} · Check-out {hotelBrand.checkOut}.
              </p>
              <div className={`mt-5 grid gap-2 ${whatsapp ? "sm:grid-cols-2" : ""}`}>
                <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center">
                  <Icon name="calendar" size={18} /> Reservar ahora
                </a>
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                    <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
                  </a>
                )}
              </div>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2">
                {contactItems.map((c, i) => (
                  <li key={c.label} className={contactItems.length % 2 === 1 && i === contactItems.length - 1 ? "sm:col-span-2" : ""}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex h-full items-center gap-3 bg-navy px-4 py-3.5 hover:bg-white/5"
                    >
                      <Icon name={c.icon} size={18} className="shrink-0 text-gold" />
                      <span className="min-w-0">
                        <span className="block text-[0.66rem] uppercase tracking-wide text-white/45">{c.label}</span>
                        <span className="block break-words text-sm text-white/90">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* PC: tarjeta fija para reservar */}
        <aside className="hidden lg:block">
          <div className="card sticky top-36 p-6">
            <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy/70">
              {hotelKindLabels[hotel.kind]}
            </span>
            <p className="mt-4 font-serif text-2xl font-medium text-navy">{hotel.name}</p>
            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-navy/8 bg-navy/8 text-center">
              <div className="bg-white py-3">
                <p className="text-[0.66rem] uppercase tracking-wide text-navy/45">Check-in</p>
                <p className="font-serif text-lg font-semibold text-navy">{hotelBrand.checkIn}</p>
              </div>
              <div className="bg-white py-3">
                <p className="text-[0.66rem] uppercase tracking-wide text-navy/45">Check-out</p>
                <p className="font-serif text-lg font-semibold text-navy">{hotelBrand.checkOut}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <a href={hotel.reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center">
                <Icon name="calendar" size={18} /> Reservar ahora
              </a>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              )}
            </div>
            <ul className="mt-5 space-y-2 border-t border-navy/8 pt-4 text-sm text-navy/65">
              <li className="flex items-center gap-2">
                <Icon name="phone" size={16} className="text-gold-deep" /> {contact.phone}
              </li>
              <li className="flex items-center gap-2 break-all">
                <Icon name="mail" size={16} className="shrink-0 text-gold-deep" /> {contact.email}
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Otros alojamientos */}
      <section className="container-cpi pb-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className={sectionTitle}>Otros alojamientos</h2>
          <Link href="/hoteleria" className="shrink-0 text-sm font-semibold text-gold-deep hover:text-navy">
            Ver todos →
          </Link>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((h) => (
            <HotelCard key={h.slug} hotel={h} />
          ))}
        </div>
      </section>
    </div>
  );
}
