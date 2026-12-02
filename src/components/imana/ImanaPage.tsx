import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/types";
import { projectCounters, categoryLabels, projectStatusLabels } from "@/data";
import {
  imanaAvailable,
  imanaFacts,
  imanaLocation,
  imanaMarket,
  imanaMarketSource,
  imanaPricing,
  imanaProgressGallery,
  imanaSpecs,
  imanaTotals,
} from "@/data/imana";
import { formatArea, formatUsd } from "@/lib/format";
import { projectWhatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { MasterplanExplorer } from "@/components/masterplan/MasterplanExplorer";
import { Amenities } from "@/components/projects/Amenities";
import { ImanaPricing } from "./ImanaPricing";
import { ImanaSubnav } from "./ImanaSubnav";
import { ImanaGallery } from "./ImanaGallery";

// Página propia de IMANA, ordenada según las preguntas que se hace el cliente:
// ¿qué es y hay algo para mí? (hero) → ¿ya existe? (fotos reales) → ¿qué incluye
// una bodega? (producto) → ¿cuál me sirve y cuánto cuesta? (plano + precios) →
// ¿dónde queda? (ubicación) → ¿vale la pena invertir? (Petén) → galería → contacto.

const SECTIONS = [
  { id: "bodegas", label: "Disponibilidad y precios" },
  { id: "producto", label: "Especificaciones" },
  { id: "ubicacion", label: "Ubicación" },
  { id: "inversion", label: "Inversión" },
  { id: "galeria", label: "Galería" },
];

// Fotos reales para la franja «Así va IMANA hoy» (las de producto se muestran aparte).
const TODAY_PHOTOS = [
  { src: "/imana/avance-9.webp", caption: "Naves construidas" },
  { src: "/imana/avance-7.webp", caption: "Complejo en operación" },
  { src: "/imana/avance-8.webp", caption: "Frente sobre la CA-13" },
  { src: "/imana/avance-1.webp", caption: "Áreas en ejecución" },
];

function SectionHeader({ kicker, title, intro, light }: { kicker: string; title: React.ReactNode; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <span className={`kicker ${light ? "text-gold-soft" : ""}`}>{kicker}</span>
      <h2 className={`mt-3 text-3xl font-medium sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {intro && <p className={`mt-3 leading-relaxed ${light ? "text-white/65" : "text-navy/60"}`}>{intro}</p>}
    </div>
  );
}

export function ImanaPage({ project }: { project: Project }) {
  const counters = projectCounters(project);
  const sizes = imanaAvailable.map((u) => u.total);
  const minSize = Math.min(...sizes);
  const maxSize = Math.max(...sizes);
  const whatsapp = projectWhatsappLink(project);

  // Bodega tipo para explicar el producto: la más común (B4/B5/B9).
  const tipo = imanaAvailable[0];
  const parts = [
    { key: "nave", label: "Nave", area: tipo.bodega, color: "bg-navy" },
    { key: "oficina", label: "Oficina", area: tipo.oficina, color: "bg-gold-deep" },
    { key: "mezzanine", label: "Mezzanine", area: tipo.mezzanine, color: "bg-gold" },
    { key: "parqueo", label: "Parqueo", area: tipo.parqueo, color: "bg-gold-soft" },
  ];

  return (
    <div className="bg-cream pb-20 lg:pb-0">
      {/* ── 1. HERO: ¿qué es y hay algo para mí? ─────────────────── */}
      <section id="top" className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <Image src={project.coverImage} alt="" fill priority className="object-cover opacity-50" />
          <div className="absolute inset-0 bg-navy/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,5,62,0.35)_0%,rgba(8,5,62,0.85)_75%)]" />
        </div>
        <div className="container-cpi relative z-10 pb-16 pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-gold">Inicio</Link>
            <Icon name="chevron-right" size={14} />
            <Link href="/proyectos" className="hover:text-gold">Proyectos</Link>
            <Icon name="chevron-right" size={14} />
            <span className="text-white/90">{project.name}</span>
          </nav>

          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {project.logo && (
            <Image
              src={project.logo}
              alt="IMANA"
              width={140}
              height={140}
              className="mt-10 h-20 w-20 rounded-2xl object-cover shadow-float ring-1 ring-white/15 sm:h-24 sm:w-24"
            />
          )}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-medium backdrop-blur">{categoryLabels[project.category]}</span>
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy">{projectStatusLabels[project.status]}</span>
          </div>
          <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] sm:text-5xl lg:text-6xl">
            Bodegas industriales en el <span className="italic text-gold">principal nodo de Petén</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Cada unidad incluye nave, oficina, mezzanine y parqueo, sobre la Carretera CA-13. En venta o en renta.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-white/65">
            <Icon name="pin" size={16} className="text-gold" /> {project.location}
          </p>

          {/* Dato clave: lo primero que decide si sigo leyendo */}
          <dl className="mt-9 grid w-full max-w-3xl grid-cols-3 divide-x divide-white/15 overflow-hidden rounded-xl2 border border-white/15 bg-white/5 text-center backdrop-blur">
            <div className="px-4 py-4 sm:px-6">
              <dd className="flex items-center justify-center gap-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                <span className="h-2 w-2 rounded-full bg-status-available" aria-hidden />
                {counters.available}
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/55">Bodegas disponibles</dt>
            </div>
            <div className="px-4 py-4 sm:px-6">
              <dd className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                {minSize.toLocaleString("en-US")}–{maxSize.toLocaleString("en-US")}
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/55">m² por bodega</dt>
            </div>
            <div className="px-4 py-4 sm:px-6">
              <dd className="font-serif text-2xl font-semibold text-gold sm:text-3xl">{formatUsd(imanaPricing.rentaDesdeM2, true)}</dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/55">Renta desde, por m² al mes</dt>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#bodegas" className="btn-gold">
              Ver bodegas disponibles <Icon name="arrow-right" size={16} />
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <Icon name="whatsapp" size={18} /> Consultar por WhatsApp
            </a>
          </div>
          </div>
        </div>
      </section>

      <ImanaSubnav items={SECTIONS} ctaHref={whatsapp} logo={project.logo} />

      {/* ── 2. ASÍ VA IMANA HOY: ¿esto ya existe? ────────────────── */}
      <section className="container-cpi py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            kicker="Avance real · noviembre 2026"
            title={<>Así va IMANA <span className="italic text-gold-deep">hoy</span></>}
            intro="No es solo un render: el complejo ya tiene naves construidas y en operación, y nuevas áreas en ejecución."
          />
          <a href="#galeria" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:text-navy">
            Ver todas las fotos <Icon name="arrow-right" size={16} />
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TODAY_PHOTOS.map((p, i) => (
            <figure key={p.src} className={`relative overflow-hidden rounded-xl2 ${i === 0 ? "col-span-2 aspect-[16/10] lg:col-span-2 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"}`}>
              <Image src={p.src} alt={`IMANA — ${p.caption}`} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-3 text-xs font-medium text-white">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 3. ELIJA SU BODEGA: ¿cuál me sirve y cuánto cuesta? ──── */}
      <section id="bodegas" className="scroll-mt-32 bg-white py-16">
        <div className="container-cpi">
          <SectionHeader
            kicker={`Disponibilidad · ${imanaPricing.vigencia}`}
            title={<>Elija su <span className="italic text-gold-deep">bodega</span></>}
            intro={`${counters.available} bodegas disponibles, ${formatArea(imanaTotals.total)} en total. Compare venta y renta y solicite la suya directo por WhatsApp.`}
          />

          {/* Qué incluye cada bodega, en una línea: para leer la tabla sin bajar */}
          <div className="mt-8 rounded-xl2 border border-navy/8 bg-cream p-5">
            <p className="text-sm font-semibold text-navy">
              Cada bodega incluye 4 áreas <span className="font-normal text-navy/55">· ejemplo: bodega tipo de {formatArea(tipo.total)}</span>
            </p>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full" aria-hidden>
              {parts.map((p) => (
                <span key={p.key} className={p.color} style={{ width: `${(p.area / tipo.total) * 100}%` }} />
              ))}
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {parts.map((p) => (
                <li key={p.key} className="flex items-center gap-2 text-sm">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${p.color}`} aria-hidden />
                  <span className="font-medium text-navy">{p.label}</span>
                  <span className="text-navy/55">{formatArea(p.area)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <ImanaPricing project={project} />
          </div>

          <div className="mt-14">
            <h3 className="text-xl font-medium text-navy">Ubíquela en el plano</h3>
            <p className="mt-1 text-sm text-navy/60">En verde, las bodegas disponibles. Toque una para ver su ficha.</p>
            <div className="mt-6">
              <MasterplanExplorer project={project} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. LA BODEGA A DETALLE: para quien quiere profundizar ── */}
      <section id="producto" className="scroll-mt-32 py-16">
        <div className="container-cpi">
          <SectionHeader
            kicker="Especificaciones"
            title={<>Cómo es una <span className="italic text-gold-deep">bodega IMANA</span></>}
            intro="Nave industrial con oficina y mezzanine al frente, parqueo propio y acceso para carga pesada."
          />

          {/* Cómo se ve por dentro */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <figure className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl2">
              <Image src="/imana/oficina-mezzanine.webp" alt="Render de la oficina y el mezzanine de una bodega IMANA" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-3 text-xs text-white">Oficina y mezzanine · render</figcaption>
            </figure>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-xl2 lg:aspect-auto">
              <Image src="/imana/interior-bodega.webp" alt="Interior de bodega IMANA: estructura metálica, oficinas y mezzanine" fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-3 text-xs text-white">Interior · foto real</figcaption>
            </figure>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-xl2 lg:aspect-auto">
              <Image src="/imana/fachada.webp" alt="Fachada exterior de IMANA con pavimento industrial" fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-3 text-xs text-white">Fachada · foto real</figcaption>
            </figure>
          </div>

          {/* Especificaciones */}
          <h3 className="mt-14 text-xl font-medium text-navy">Especificaciones técnicas</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {imanaSpecs.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-xl border border-navy/8 bg-white p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-gold">
                  <Icon name={s.icon} size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{s.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-navy/65">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-navy/45">Las delimitaciones definitivas se validan contra la ficha técnica de cada bodega.</p>

          {/* El complejo */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div>
              <h3 className="text-xl font-medium text-navy">El complejo</h3>
              <p className="mt-3 leading-relaxed text-navy/70">{project.description}</p>
              <div className="mt-6">
                <Amenities amenities={project.amenities ?? []} />
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-navy/10 bg-navy/10 sm:grid-cols-3">
              {imanaFacts.map((f) => (
                <div key={f.label} className="bg-white px-5 py-6">
                  <dd className="font-serif text-3xl font-medium text-navy">{f.value}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-wide text-navy/50">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── 5. UBICACIÓN: ¿dónde queda? ──────────────────────────── */}
      <section id="ubicacion" className="scroll-mt-32 bg-white py-16">
        <div className="container-cpi">
          <SectionHeader
            kicker="Ubicación estratégica"
            title={<>En el corazón del <span className="italic text-gold-deep">corredor norte</span></>}
            intro="Dentro del principal nodo urbano de Petén y conectada por carretera con Belice, el sur de México, Puerto Barrios y la Ciudad de Guatemala."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <figure className="relative aspect-[16/9] overflow-hidden rounded-xl2 shadow-card">
              <Image src="/imana/ubicacion.webp" alt="Vista satelital de la ubicación de IMANA sobre la Carretera CA-13" fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
            </figure>
            <div className="space-y-6">
              <ul className="space-y-3">
                {imanaLocation.puntos.map((p) => (
                  <li key={p} className="flex gap-3 text-navy/75">
                    <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-gold-deep" /> {p}
                  </li>
                ))}
              </ul>
              <div className="rounded-xl border border-navy/8 bg-cream p-5">
                <p className="text-xs uppercase tracking-wide text-navy/45">Colindancias</p>
                <p className="mt-1 font-medium text-navy">{imanaLocation.colindancias.join(" · ")}</p>
                <p className="mt-4 text-xs uppercase tracking-wide text-navy/45">Uso de suelo</p>
                <p className="mt-1 font-medium text-navy">{imanaLocation.usoSuelo}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h3 className="text-xl font-medium text-navy">Conectividad regional</h3>
              <p className="mt-2 text-navy/60">Flores como nodo para el norte del país, Belice y el sur de México.</p>
              <ul className="mt-5 divide-y divide-navy/8 rounded-xl border border-navy/8 bg-cream">
                {imanaLocation.corredores.map((c) => (
                  <li key={c.name} className="flex items-center justify-between gap-4 px-5 py-3">
                    <span className="font-medium text-navy">{c.name}</span>
                    <span className="text-right text-sm text-navy/55">{c.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="relative aspect-[1416/669] overflow-hidden rounded-xl2 border border-navy/10 bg-white">
              <Image src="/imana/conectividad.webp" alt="Mapa de conectividad de IMANA hacia México, Belice, Puerto de Izabal y Ciudad de Guatemala" fill sizes="(max-width:1024px) 100vw, 60vw" className="object-contain" />
            </figure>
          </div>
        </div>
      </section>

      {/* ── 6. POR QUÉ PETÉN: ¿vale la pena invertir? ────────────── */}
      <section id="inversion" className="scroll-mt-32 bg-navy py-20 text-white">
        <div className="container-cpi">
          <SectionHeader
            light
            kicker="Tesis de inversión"
            title={<>Por qué <span className="italic text-gold">Petén</span>, por qué ahora</>}
            intro="Flores está en etapa de crecimiento, no de maduración: ya presenta demanda y dinamismo, mientras todavía existe una brecha de infraestructura frente a mercados más maduros. Invertir es anticipar, no perseguir."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col justify-center rounded-xl2 bg-gold px-7 py-8 text-navy">
              <p className="font-serif text-5xl font-semibold">{imanaMarket.ranking.value}</p>
              <p className="mt-2 font-medium">{imanaMarket.ranking.label}</p>
              <p className="mt-1 text-sm text-navy/70">{imanaMarket.ranking.detail}</p>
            </div>
            <div className="rounded-xl2 border border-white/12 bg-white/5 p-7">
              <h3 className="font-serif text-2xl">{imanaMarket.conurbacion.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{imanaMarket.conurbacion.text}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {imanaMarket.conurbacion.stats.map((s) => (
                  <div key={s.label}>
                    <dd className="font-serif text-2xl font-medium text-gold">{s.value}</dd>
                    <dt className="mt-0.5 text-xs text-white/55">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {imanaMarket.pillars.map((p) => (
              <article key={p.title} className="rounded-xl2 border border-white/12 bg-white/5 p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-soft">{p.kicker}</span>
                <h3 className="mt-2 font-serif text-xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <dd className="font-serif text-2xl font-medium text-gold">{s.value}</dd>
                      <dt className="mt-0.5 text-xs text-white/55">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-white/40">
            Fuente: {imanaMarketSource} {imanaMarket.disclaimer}
          </p>
        </div>
      </section>

      {/* ── 7. GALERÍA ÚNICA ─────────────────────────────────────── */}
      <section id="galeria" className="scroll-mt-32 py-16">
        <div className="container-cpi">
          <SectionHeader kicker="Galería" title={<>IMANA en <span className="italic text-gold-deep">imágenes</span></>} />
          <div className="mt-8">
            <ImanaGallery photos={imanaProgressGallery} renders={project.gallery ?? []} />
          </div>
        </div>
      </section>

      {/* ── 8. CIERRE: ¿cómo los contacto? ───────────────────────── */}
      <section className="container-cpi pb-20">
        <div className="relative overflow-hidden rounded-xl2 bg-navy px-6 py-14 text-center text-white">
          <Image src="/imana/avance-9.webp" alt="" fill className="object-cover opacity-20" />
          <div className="relative">
            <span className="kicker text-gold-soft">Una inversión en el crecimiento de Petén</span>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-medium sm:text-4xl">
              Petén es el futuro. <span className="italic text-gold">IMANA es nuestra inversión en ese futuro.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Tome posición en infraestructura industrial sobre la CA-13, con alternativas de {formatArea(minSize)} a{" "}
              {formatArea(maxSize)} según su necesidad operativa o patrimonial. Venta desde{" "}
              {formatUsd(imanaPricing.ventaDesdeM2)}/m² o renta desde {formatUsd(imanaPricing.rentaDesdeM2, true)}/m² al mes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <Icon name="whatsapp" size={18} /> Agendar una visita
              </a>
              <Link href="/contacto" className="btn-gold">Formulario de contacto</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
