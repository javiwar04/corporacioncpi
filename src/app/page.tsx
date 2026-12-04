import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { projects, featuredProperties, projectCounters, getProjectBySlug } from "@/data";
import { executedProjects, executedCount } from "@/data/executed";
import { hotels, hotelsCount } from "@/data/hotels";
import { imanaAvailable, imanaPricing } from "@/data/imana";
import { formatArea, formatUsd } from "@/lib/format";
import { PropertyCard } from "@/components/projects/PropertyCard";
import { MasterMap } from "@/components/map/MasterMap";
import { Icon, type IconName } from "@/components/ui/Icon";

// Home: tres «puertas» en el hero (Residenciales · IMANA · Hoteles) y, debajo, una
// sección por puerta en el mismo orden. Sin buscador: cada puerta lleva directo
// a su destino y muestra un dato vivo (se actualiza solo al vender/rentar).

export default function HomePage() {
  const homes = featuredProperties(12).filter((x) => x.project.category === "residencial");
  const homesAvailable = projects
    .filter((p) => p.category === "residencial")
    .reduce((n, p) => n + projectCounters(p).available, 0);

  const imana = getProjectBySlug("imana");
  const imanaFree = imana ? projectCounters(imana).available : 0;
  const imanaSizes = imanaAvailable.map((u) => u.total);

  const doors: {
    kicker: string;
    title: string;
    stat: string;
    detail: string;
    cta: string;
    href: string;
    image: string;
    icon: IconName;
  }[] = [
    {
      kicker: "Residenciales",
      title: "Residenciales",
      stat: `${homesAvailable} ${homesAvailable === 1 ? "casa disponible" : "casas disponibles"}`,
      detail: "Antigua Guatemala y Ciudad de Guatemala",
      cta: "Ver residenciales",
      href: "#residenciales",
      image: "/projects/refugio-de-la-condesa/cover.webp",
      icon: "building",
    },
    {
      kicker: "Industrial · Petén",
      title: "Bodegas IMANA",
      stat: `${imanaFree} ${imanaFree === 1 ? "bodega disponible" : "bodegas disponibles"}`,
      detail: `Renta desde ${formatUsd(imanaPricing.rentaDesdeM2, true)}/m² al mes`,
      cta: "Ver bodegas",
      href: "/proyectos/imana",
      image: "/imana/render-1.webp",
      icon: "truck",
    },
    {
      kicker: "Hotelería · Petén",
      title: "Hoteles de Petén",
      stat: `${hotelsCount} hoteles y alojamientos`,
      detail: "Frente al lago, en Isla de Flores",
      cta: "Ver hoteles",
      href: "/hoteleria",
      image: hotels[0]?.image ?? "/imana/render-1.webp",
      icon: "star",
    },
  ];

  return (
    <>
      {/* ── HERO + 3 PUERTAS ───────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy text-white">

        <div className="container-cpi relative z-10 pb-12 pt-8 sm:pb-16 sm:pt-16 lg:pb-12 lg:pt-10">
          <div className="mx-auto max-w-4xl text-center">
            <span className="kicker text-gold-soft animate-fade-in tracking-[0.16em] sm:tracking-[0.28em]">Desarrollo inmobiliario · Guatemala</span>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.05] tracking-tight animate-slide-up sm:text-6xl lg:mt-4 lg:text-7xl">
              Diseñamos el futuro,
              <br />
              <span className="italic text-gold">lo construimos contigo.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 animate-slide-up sm:mt-6 sm:text-lg lg:mt-4">
              Residenciales en Antigua y Ciudad de Guatemala, bodegas industriales y hotelería en Petén.
              ¿Qué está buscando?
            </p>
          </div>

          <nav aria-label="Líneas de negocio" className="mt-8 grid gap-4 animate-slide-up sm:mt-12 md:grid-cols-3 lg:mt-8">
            {doors.map((d, i) => (
              <Link
                key={d.title}
                href={d.href}
                className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-xl2 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:ring-gold/60 md:min-h-[360px] lg:min-h-[330px]"
              >
                <Image
                  src={d.image}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />

                <div className="relative p-6">
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/15 backdrop-blur">
                    <Icon name={d.icon} size={22} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-soft">{d.kicker}</span>
                  <h2 className="mt-1 font-serif text-3xl font-medium">{d.title}</h2>
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-status-available" aria-hidden />
                    {d.stat}
                  </p>
                  <p className="mt-0.5 text-sm text-white/65">{d.detail}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    {d.cta}
                    <Icon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* ── 1 · RESIDENCIALES ───────────────────────────────────── */}
      <section id="residenciales" className="scroll-mt-20 bg-cream py-20">
        <div className="container-cpi">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="kicker">Residenciales · Antigua y Ciudad de Guatemala</span>
              <h2 className="mt-3 text-3xl font-medium text-navy sm:text-4xl">
                Casas <span className="italic text-gold-deep">disponibles</span>
              </h2>
              <p className="mt-2 max-w-xl text-navy/60">
                Residencias de autor en condominios de Antigua Guatemala y la capital. Entre directo a la ficha de cada una.
              </p>
            </div>
            <Link href="/proyectos?tipo=residencial" className="btn-ghost">
              Ver todos los residenciales <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map(({ project, unit }, i) => (
              <PropertyCard key={unit.id} project={project} unit={unit} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 2 · IMANA ──────────────────────────────────────── */}
      <section className="container-cpi py-20">
        <div className="overflow-hidden rounded-xl2 border border-navy/10 bg-navy text-white">
          <div className="grid items-center gap-0 md:grid-cols-2">
            <div className="p-9 lg:p-12">
              <span className="kicker text-gold-soft">Industrial · Santa Elena, Petén</span>
              <Image
                src="/brand/logoimana.jpg"
                alt="IMANA"
                width={120}
                height={120}
                className="mt-4 h-20 w-20 rounded-2xl object-cover shadow-float ring-1 ring-white/15"
              />
              <h2 className="mt-4 font-serif text-3xl font-medium">Bodegas industriales sobre la CA-13</h2>
              <p className="mt-4 max-w-md text-white/70">
                {imanaFree} bodegas disponibles de {formatArea(Math.min(...imanaSizes))} a{" "}
                {formatArea(Math.max(...imanaSizes))}, cada una con nave, oficina, mezzanine y parqueo, en el
                principal nodo urbano de Petén. Elija la suya desde el masterplan interactivo.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                  <dt className="text-[0.7rem] uppercase tracking-wide text-white/50">Renta desde</dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-gold sm:text-2xl">{formatUsd(imanaPricing.rentaDesdeM2, true)}<span className="block font-sans text-xs font-normal text-white/55">por m² al mes</span></dd>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                  <dt className="text-[0.7rem] uppercase tracking-wide text-white/50">Venta desde</dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-gold sm:text-2xl">{formatUsd(imanaPricing.ventaDesdeM2)}<span className="block font-sans text-xs font-normal text-white/55">por m²</span></dd>
                </div>
              </dl>
              <ul className="mt-6 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                {["Masterplan interactivo", "Oficina y mezzanine", "Boulevard interno de 15 m", "Energía industrial (IPPSA)"].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Icon name="check" size={16} className="shrink-0 text-gold" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/proyectos/imana" className="btn-gold mt-8">
                Explorar IMANA <Icon name="arrow-right" size={18} />
              </Link>
            </div>
            <div className="relative min-h-[300px] md:h-full">
              <Image src="/imana/render-2.webp" alt="Complejo de bodegas IMANA" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/70 to-transparent md:from-navy/40" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 · HOTELES ────────────────────────────────────── */}
      <section className="container-cpi pb-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="kicker">Hotelería · Isla de Flores</span>
            <h2 className="mt-3 text-3xl font-medium text-navy sm:text-4xl">Hoteles de Petén</h2>
            <p className="mt-2 max-w-xl text-navy/60">
              Nuestra cadena hotelera en Isla de Flores: {hotelsCount} hoteles y alojamientos frente al lago.
            </p>
          </div>
          <Link href="/hoteleria" className="btn-ghost">
            Conocer los hoteles <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {hotels.slice(0, 4).map((h) => (
            <Link key={h.slug} href={`/hoteleria/${h.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-navy/5">
              <Image src={h.image} alt={h.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 text-sm font-medium text-white">{h.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 4 · TRAYECTORIA: cifras + ejecutados + mapa ────── */}
      <section className="bg-white py-20">
        <div className="container-cpi">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="kicker">Trayectoria</span>
              <h2 className="mt-3 text-3xl font-medium text-navy sm:text-4xl">Más de una década construyendo</h2>
              <p className="mt-2 max-w-xl text-navy/60">
                {executedCount}+ residencias construidas en Antigua Guatemala y sus alrededores.
              </p>
            </div>
            <Link href="/proyectos?estado=ejecutados" className="btn-ghost">
              Ver obra ejecutada <Icon name="arrow-right" size={16} />
            </Link>
          </div>

          <dl className="mb-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-navy/10 bg-navy/10 sm:grid-cols-4">
            {[
              { n: site.stats.years, l: "Años de experiencia" },
              { n: `${executedCount}+`, l: "Proyectos ejecutados" },
              { n: `${hotelsCount}`, l: "Hoteles en Petén" },
              { n: site.stats.collaborators, l: "Colaboradores" },
            ].map((s) => (
              <div key={s.l} className="bg-cream px-6 py-5">
                <dd className="font-serif text-3xl font-medium text-navy">{s.n}</dd>
                <dt className="mt-1 text-xs uppercase tracking-wide text-navy/50">{s.l}</dt>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {executedProjects.slice(0, 8).map((p) => (
              <Link
                key={p.slug}
                href={`/proyectos-ejecutados/${p.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-navy/5"
              >
                <Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-sm font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {p.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 max-w-2xl">
            <h3 className="text-2xl font-medium text-navy">
              Toda Corporación CPI en un <span className="italic text-gold-deep">mapa</span>
            </h3>
            <p className="mt-2 text-navy/60">
              Residenciales disponibles y ejecutados en Antigua Guatemala, el complejo industrial IMANA y nuestros hoteles
              en Petén. Filtre por tipo y abra cada zona para ver todo lo que hay ahí.
            </p>
          </div>
          <div className="mt-6">
            <MasterMap />
          </div>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS ──────────────────────────────────── */}
      <section className="bg-cream py-20">
        <div className="container-cpi grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="kicker">Quiénes somos</span>
            <h2 className="mt-3 text-3xl font-medium text-navy sm:text-4xl">Construcciones conscientes</h2>
            <p className="mt-4 text-navy/70">
              En Corporación CPI cada proyecto nace desde el corazón de sus integrantes,
              con el propósito de hacer feliz a las personas en sus nuevos espacios. Nos
              enfocamos en la satisfacción de todos los involucrados: propietarios,
              constructores, proveedores y, por supuesto, nuestros clientes.
            </p>
            <div className="mt-8 space-y-4">
              {site.values.map((v) => (
                <div key={v.title} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-navy">
                    <Icon name={v.icon as IconName} size={22} />
                  </span>
                  <p className="font-medium text-navy">{v.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-card">
            <Image src="/projects/antigua-gardens/obra-aerea.webp" alt="Obra de Corporación CPI" fill className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
