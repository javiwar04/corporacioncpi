import Link from "next/link";
import type { Project, PropertyUnit } from "@/data/types";
import { projects, isSingleResidence, projectStatusLabels } from "@/data";
import { site } from "@/data/site";
import { statusMeta } from "@/lib/status";
import { displayPrice, formatArea, formatCurrency } from "@/lib/format";
import { unitWhatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Gallery } from "@/components/projects/Gallery";
import { Amenities } from "@/components/projects/Amenities";
import { PropertyCard } from "@/components/projects/PropertyCard";
import { InteractiveFloorplan } from "@/components/masterplan/InteractiveFloorplan";
import { ProjectsMapLazy } from "@/components/map/ProjectsMapLazy";
import { ContactForm } from "@/components/contact/ContactForm";
import { FavoriteToggle, CompareToggle, ShareButton } from "@/components/favorites/UnitActions";
import { ResidenceHero } from "./ResidenceHero";
import { ResidenceNav } from "./ResidenceNav";

// Ficha completa de una casa (residenciales de una sola unidad).
// Orden pensado para el cliente: fotos → qué es y cuánto → datos clave →
// resumen → plano → fotos → condominio → ubicación → solicitar.
export function ResidenceDetail({ project, unit }: { project: Project; unit: PropertyUnit }) {
  const name = unit.model ?? unit.code;
  const price = displayPrice(unit);
  const whatsapp = unitWhatsappLink(project, unit);
  const canRequest = statusMeta(unit.status).selectable;
  const href = `/proyectos/${project.slug}`;

  // Fotos: portada primero, sin repetir.
  const photos = Array.from(
    new Set([unit.coverImage ?? project.coverImage, ...(project.gallery ?? []), ...(unit.gallery ?? [])].filter(Boolean))
  ) as string[];

  const facts: { icon: IconName; label: string; value: string | number }[] = [
    { icon: "grid", label: "Construcción", value: formatArea(unit.constructionArea) ?? "" },
    { icon: "ruler", label: "Terreno", value: formatArea(unit.lotArea) ?? "" },
    { icon: "bed", label: "Habitaciones", value: unit.bedrooms ?? "" },
    { icon: "bath", label: "Baños", value: unit.bathrooms ?? "" },
    { icon: "layers", label: unit.levels === 1 ? "Nivel" : "Niveles", value: unit.levels ?? "" },
    { icon: "car", label: "Parqueos", value: unit.parkingSpaces ?? "" },
  ].filter((f) => f.value !== "" && f.value != null) as { icon: IconName; label: string; value: string | number }[];

  const hasPlan = Boolean(unit.interactiveFloorplan?.length || unit.floorPlans?.length);
  const hasCondo = Boolean(project.amenities?.length || project.maintenanceFee);
  const sections = [
    { id: "resumen", label: "Resumen" },
    ...(hasPlan ? [{ id: "plano", label: "Plano" }] : []),
    { id: "fotos", label: "Fotos" },
    ...(hasCondo ? [{ id: "condominio", label: "Condominio" }] : []),
    ...(project.coordinates ? [{ id: "ubicacion", label: "Ubicación" }] : []),
  ];

  const others = projects
    .filter((p) => p.slug !== project.slug && isSingleResidence(p))
    .slice(0, 3);

  const sectionTitle = "font-serif text-2xl font-medium text-navy sm:text-3xl";

  return (
    <div id="top" className="bg-cream pb-24 lg:pb-0">
      {/* Celular: barra fija abajo con precio y solicitud */}
      {canRequest && (
        <div
          data-lead-bar
          className="fixed inset-x-0 bottom-0 z-[55] flex items-center gap-3 border-t border-navy/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.68rem] uppercase tracking-wide text-navy/50">{name}</p>
            <p className="truncate font-serif text-lg font-semibold leading-tight text-navy">{price ?? "Más info para precio"}</p>
          </div>
          <a href="#solicitar" className="shrink-0 rounded-lg px-3 py-2.5 text-sm font-semibold text-navy ring-1 ring-navy/15">
            Información
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Solicitar ${name} por WhatsApp`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white"
          >
            <Icon name="whatsapp" size={17} /> Solicitar
          </a>
        </div>
      )}

      {/* Migas + fotos */}
      <div className="container-cpi pt-5 sm:pt-6">
        <nav aria-label="Breadcrumb" className="mb-4 hidden items-center gap-1.5 text-sm text-navy/55 sm:flex">
          <Link href="/" className="hover:text-gold">Inicio</Link>
          <Icon name="chevron-right" size={14} />
          <Link href="/proyectos" className="hover:text-gold">Residenciales</Link>
          <Icon name="chevron-right" size={14} />
          <span className="text-navy/90">{name}</span>
        </nav>
        <ResidenceHero images={photos} title={name} badge={<StatusBadge status={unit.status} />} />
      </div>

      {/* Título, precio y datos clave */}
      <section className="container-cpi pb-8 pt-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
              {project.city ?? "Residencial"} · {projectStatusLabels[project.status]}
            </p>
            <h1 className="mt-1 font-serif text-4xl font-medium leading-tight text-navy sm:text-5xl">{name}</h1>
            {project.tagline && <p className="mt-1 text-navy/60">{project.tagline}</p>}
            <p className="mt-2 flex items-start gap-1.5 text-sm text-navy/60">
              <Icon name="pin" size={16} className="mt-0.5 shrink-0 text-gold" /> {project.location}
            </p>
          </div>
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <div>
              <p className="text-[0.68rem] uppercase tracking-wide text-navy/45">Precio</p>
              <p className="font-serif text-2xl font-semibold text-navy">{price ?? "Más info para precio"}</p>
            </div>
            <div className="flex gap-2">
              <FavoriteToggle projectSlug={project.slug} unitCode={unit.code} />
              <ShareButton url={href} />
            </div>
          </div>
        </div>

        {facts.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-px overflow-hidden rounded-xl2 border border-navy/8 bg-navy/8">
            {facts.map((f) => (
              <div key={f.label} className="flex min-w-[30%] flex-1 flex-col items-center bg-white px-3 py-4 text-center sm:min-w-0">
                <Icon name={f.icon} size={20} className="text-gold-deep" />
                <dd className="mt-1.5 whitespace-nowrap font-serif text-lg font-semibold leading-tight text-navy sm:text-xl">{f.value}</dd>
                <dt className="text-[0.66rem] uppercase tracking-wide text-navy/45">{f.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </section>

      <ResidenceNav items={sections} name={name} ctaHref={whatsapp} />

      <div className="container-cpi grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-14">
          {/* Resumen */}
          <section id="resumen" className="scroll-mt-32">
            <h2 className={sectionTitle}>Sobre {name}</h2>
            <p className="mt-4 leading-relaxed text-navy/75">{project.description ?? project.shortDescription}</p>
            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-xl border border-navy/8 bg-white p-4 text-sm text-navy/75">
                    <Icon name="check" size={18} className="mt-0.5 shrink-0 text-gold-deep" /> {h}
                  </li>
                ))}
              </ul>
            )}
            {unit.description && (
              <p className="mt-5 rounded-xl bg-gold/10 p-4 text-sm leading-relaxed text-navy/75">
                <span className="font-semibold text-navy">Áreas: </span>
                {unit.description}
              </p>
            )}
          </section>

          {/* Plano */}
          {hasPlan && (
            <section id="plano" className="scroll-mt-32">
              <h2 className={sectionTitle}>Plano</h2>
              <p className="mt-1 text-sm text-navy/60">
                {unit.interactiveFloorplan?.length
                  ? "Recorra la casa ambiente por ambiente."
                  : "Toque el plano para ampliarlo."}
              </p>
              <div className="mt-5">
                {unit.interactiveFloorplan?.length ? (
                  <InteractiveFloorplan levels={unit.interactiveFloorplan} />
                ) : (
                  <Gallery images={unit.floorPlans!} title={`Plano de ${name}`} />
                )}
              </div>
            </section>
          )}

          {/* Fotos */}
          <section id="fotos" className="scroll-mt-32">
            <h2 className={sectionTitle}>Fotos</h2>
            <p className="mt-1 text-sm text-navy/60">{photos.length} imágenes · toque una para ampliarla.</p>
            <div className="mt-5">
              <Gallery images={photos} title={name} />
            </div>
          </section>

          {/* Condominio */}
          {hasCondo && (
            <section id="condominio" className="scroll-mt-32">
              <h2 className={sectionTitle}>El condominio</h2>
              {project.amenities && project.amenities.length > 0 && (
                <div className="mt-5">
                  <Amenities amenities={project.amenities} />
                </div>
              )}
              {project.maintenanceFee && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm text-navy/70 ring-1 ring-navy/8">
                  <Icon name="shield" size={16} className="text-gold-deep" />
                  Mantenimiento: {formatCurrency(project.maintenanceFee.amount, project.maintenanceFee.currency)} / {project.maintenanceFee.period}
                </p>
              )}
            </section>
          )}

          {/* Ubicación */}
          {project.coordinates && (
            <section id="ubicacion" className="scroll-mt-32">
              <h2 className={sectionTitle}>Ubicación</h2>
              <p className="mt-1 flex items-start gap-1.5 text-sm text-navy/60">
                <Icon name="pin" size={16} className="mt-0.5 shrink-0 text-gold" /> {project.location}
                {project.coordinates.approximate && <span className="whitespace-nowrap text-navy/40">(aproximada)</span>}
              </p>
              <div className="mt-5 h-[340px] overflow-hidden rounded-xl2 border border-navy/10 sm:h-[400px]">
                <ProjectsMapLazy projects={[project]} className="h-full w-full" />
              </div>
            </section>
          )}

          {/* Solicitar */}
          <section id="solicitar" className="scroll-mt-32">
            <div className="rounded-xl2 bg-navy p-6 text-white sm:p-8">
              <h2 className="font-serif text-2xl font-medium sm:text-3xl">¿Le interesa {name}?</h2>
              <p className="mt-2 text-white/70">Déjenos sus datos y le enviamos precio, disponibilidad y una visita.</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-5 w-full justify-center sm:w-auto">
                <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
              </a>
              <div className="mt-6 rounded-xl bg-white p-5 text-navy">
                <ContactForm context={`la residencia ${name}`} />
              </div>
            </div>
          </section>
        </div>

        {/* PC: tarjeta fija con precio y solicitud */}
        <aside className="hidden lg:block">
          <div className="card sticky top-36 p-6">
            <div className="flex items-center justify-between">
              <StatusBadge status={unit.status} />
              <div className="flex gap-2">
                <FavoriteToggle projectSlug={project.slug} unitCode={unit.code} />
                <CompareToggle projectSlug={project.slug} unitCode={unit.code} />
                <ShareButton url={href} />
              </div>
            </div>
            <p className="mt-5 text-[0.68rem] uppercase tracking-wide text-navy/45">Precio</p>
            <p className="font-serif text-3xl font-semibold text-navy">{price ?? "Más info para precio"}</p>
            {unit.priceConfirmed === false && unit.price != null && (
              <p className="text-xs text-status-reserved">Valor preliminar, a confirmar</p>
            )}
            <div className="mt-5 flex flex-col gap-2">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                <Icon name="whatsapp" size={18} /> Solicitar por WhatsApp
              </a>
              <a href="#solicitar" className="btn-primary justify-center">Dejar mis datos</a>
            </div>
            <p className="mt-5 flex items-center gap-2 border-t border-navy/8 pt-4 text-sm text-navy/60">
              <Icon name="phone" size={16} className="text-gold-deep" /> {site.phone}
            </p>
          </div>
        </aside>
      </div>

      {/* Otras residencias */}
      {others.length > 0 && (
        <section className="container-cpi pb-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className={sectionTitle}>Otras residencias</h2>
            <Link href="/proyectos" className="shrink-0 text-sm font-semibold text-gold-deep hover:text-navy">
              Ver todas →
            </Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <PropertyCard key={p.id} project={p} unit={p.units[0]} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
