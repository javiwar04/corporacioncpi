import type { Metadata } from "next";
import Image from "next/image";
import { type Hotel, hotels, hotelBrand, hotelsCount } from "@/data/hotels";
import { Icon, type IconName } from "@/components/ui/Icon";
import { HotelFeature } from "@/components/hotels/HotelFeature";
import { ResidenceNav } from "@/components/residence/ResidenceNav";

export const metadata: Metadata = {
  title: "Hotelería · Hoteles de Petén",
  description:
    "Hoteles de Petén, la cadena hotelera de Corporación CPI en Isla de Flores, Petén: hoteles, apartamentos, residencias y hostal frente al lago Petén Itzá.",
};

const waReservas = `https://wa.me/${hotelBrand.whatsapp}?text=${encodeURIComponent("Hola, quisiera información para hospedarme en Hoteles de Petén.")}`;

const nearby: { name: string; distance: string; icon: IconName }[] = [
  { name: "Parque Nacional Tikal", distance: "1 h 30 min", icon: "tree" },
  { name: "Sitio Arqueológico Yaxhá", distance: "1 h 30 min", icon: "tree" },
  { name: "Aeropuerto Mundo Maya", distance: "3 km", icon: "map" },
  { name: "Lago Petén Itzá", distance: "Frente al lago", icon: "water" },
];

const byKind = (k: Hotel["kind"]) => hotels.filter((h) => h.kind === k);

const groups: {
  id: string;
  nav: string;
  kicker: string;
  title: string;
  intro: string;
  variant: "wide" | "stack";
  list: Hotel[];
}[] = [
  {
    id: "hoteles",
    nav: "Hoteles",
    kicker: "Hoteles",
    title: "Frente al lago Petén Itzá",
    intro: "Seis hoteles en la Isla de Flores y a orillas del lago, todos con traslado gratuito al aeropuerto Mundo Maya.",
    variant: "wide",
    list: byKind("hotel"),
  },
  {
    id: "apartamentos",
    nav: "Apartamentos",
    kicker: "Apartamentos boutique",
    title: "Como en casa, con servicios de hotel",
    intro: "Apartamentos frente al Hotel Casona de la Isla, con desayuno diario incluido y acceso a todas sus instalaciones, incluida la piscina.",
    variant: "stack",
    list: byKind("apartments"),
  },
  {
    id: "residencias",
    nav: "Residencias",
    kicker: "Residencias",
    title: "Casas completas en la isla",
    intro: "Casas de arquitectura vernácula de Petén, en la zona residencial de la isla: tranquilas, seguras y con cocina totalmente equipada.",
    variant: "stack",
    list: byKind("residence"),
  },
  {
    id: "hostal",
    nav: "Hostal",
    kicker: "Hostal",
    title: "Para viajeros",
    intro: "Camas individuales con casillero privado, piscina cubierta, bar y un fantástico desayuno todos los días.",
    variant: "wide",
    list: byKind("hostel"),
  },
];

export default function HoteleriaPage() {
  const roomsTotal = hotels.reduce((n, h) => n + (h.capacity?.label === "Habitaciones" ? h.capacity.value : 0), 0);
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="container-cpi relative grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:py-16">
          <div>
            <Image
              src={hotelBrand.logo}
              alt="Hoteles de Petén"
              width={384}
              height={94}
              priority
              className="h-10 w-auto sm:h-12"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <h1 className="mt-6 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Nuestros hoteles <span className="italic text-gold">&amp; alojamientos</span>
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/70">
              Descubre el alojamiento perfecto para tu estadía en Petén: hoteles, apartamentos, residencias y hostal en
              la Isla de Flores, frente al lago Petén Itzá.
            </p>
            <div className="mt-7 grid gap-2 sm:flex sm:flex-wrap sm:gap-3">
              <a href={hotelBrand.marketplace} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center">
                <Icon name="calendar" size={18} /> Reservar ahora
              </a>
              <a href={waReservas} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                <Icon name="whatsapp" size={18} /> Reservaciones por WhatsApp
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl2 bg-white/10 ring-1 ring-white/10">
            {[
              { value: hotelsCount, label: "Alojamientos" },
              { value: `${roomsTotal}+`, label: "Habitaciones" },
              { value: hotelBrand.checkIn, label: "Check-in" },
            ].map((s) => (
              <div key={s.label} className="bg-navy px-2 py-4 text-center sm:px-8">
                <dd className="font-serif text-3xl font-medium text-gold">{s.value}</dd>
                <dt className="mt-1 text-[0.62rem] uppercase tracking-[0.06em] text-white/55 sm:text-[0.68rem] sm:tracking-[0.16em]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Barra fija para saltar entre tipos de alojamiento */}
      <ResidenceNav
        items={groups.map((g) => ({ id: g.id, label: g.nav }))}
        name="Hoteles de Petén"
        ctaHref={hotelBrand.marketplace}
        ctaLabel="Reservar ahora"
        ctaIcon="calendar"
      />

      {/* Alojamientos agrupados por tipo */}
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-28 py-12 sm:py-16 ${gi % 2 === 1 ? "bg-white" : ""}`}>
          <div className="container-cpi">
            <div className="max-w-3xl">
              <span className="kicker">{g.kicker}</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-navy sm:text-4xl">{g.title}</h2>
              <p className="mt-3 leading-relaxed text-navy/65">{g.intro}</p>
            </div>
            <div className={`mt-8 grid gap-6 ${g.variant === "stack" ? "lg:grid-cols-2" : ""}`}>
              {g.list.map((h, i) => (
                <HotelFeature key={h.slug} hotel={h} variant={g.variant} reverse={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Guía local */}
      <section className="bg-white py-14">
        <div className="container-cpi">
          <span className="kicker">Guía local</span>
          <h2 className="mt-3 text-3xl font-medium text-navy">Petén a tu alcance</h2>
          <p className="mt-2 max-w-2xl text-navy/60">
            Desde la Isla de Flores llegas en poco tiempo a los grandes destinos mayas.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {nearby.map((p) => (
              <li key={p.name} className="flex flex-col items-center rounded-xl border border-navy/8 bg-cream p-5 text-center">
                <Icon name={p.icon} size={22} className="text-gold-deep" />
                <span className="mt-2 font-serif text-xl font-semibold text-navy">{p.distance}</span>
                <span className="mt-1 text-xs text-navy/60">{p.name}</span>
              </li>
            ))}
          </ul>
          <a href={hotelBrand.tours} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5 w-full justify-center sm:w-auto">
            Ver tours en Petén <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </section>

      {/* Contacto hotelería */}
      <section className="container-cpi py-14">
        <div className="grid gap-8 rounded-xl2 bg-navy p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-medium">Reserva tu estadía en el corazón de Petén</h2>
            <p className="mt-2 text-white/70">
              Reserva en línea al instante o escríbenos y te ayudamos a elegir el alojamiento ideal. Check-in{" "}
              {hotelBrand.checkIn} · Check-out {hotelBrand.checkOut}.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <a href={hotelBrand.marketplace} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center">
                <Icon name="calendar" size={18} /> Reservar ahora
              </a>
              <a href={waReservas} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-xl bg-white/10">
            {[
              { icon: "phone" as IconName, label: "Teléfono", value: hotelBrand.phone, href: `tel:${hotelBrand.phone.replace(/\s/g, "")}` },
              { icon: "mail" as IconName, label: "Correo", value: hotelBrand.email, href: `mailto:${hotelBrand.email}` },
              { icon: "pin" as IconName, label: "Ubicación", value: hotelBrand.location, href: undefined },
              { icon: "external" as IconName, label: "Sitio oficial", value: "hotelesdepeten.com", href: hotelBrand.website },
            ].map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} size={18} className="shrink-0 text-gold" />
                  <span className="min-w-0">
                    <span className="block text-[0.66rem] uppercase tracking-wide text-white/45">{c.label}</span>
                    <span className="block break-words text-sm text-white/90">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-3 bg-navy px-4 py-3.5 hover:bg-white/5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 bg-navy px-4 py-3.5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
