"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import type { Project, ProjectCategory } from "@/data/types";
import type { ExecutedProject, ProximoProject } from "@/data/executed";
import { categoryLabels, projectCounters, projectStatusLabels } from "@/data";
import { ProjectCard } from "./ProjectCard";
import { ProjectsMapLazy } from "@/components/map/ProjectsMapLazy";
import { Icon } from "@/components/ui/Icon";

type Estado = "disponibles" | "proximos" | "ejecutados";
const CATEGORIES: (ProjectCategory | "all")[] = ["all", "residencial", "comercial", "industrial"];

export function ProjectsExplorer({
  projects,
  executed,
  proximos = [],
}: {
  projects: Project[];
  executed: ExecutedProject[];
  proximos?: ProximoProject[];
}) {
  // Permite llegar prefiltrado desde la home: /proyectos?tipo=residencial|industrial
  const searchParams = useSearchParams();
  const tipoParam = searchParams.get("tipo");
  const initialCat: ProjectCategory | "all" =
    tipoParam === "residencial" || tipoParam === "industrial" || tipoParam === "comercial"
      ? (tipoParam as ProjectCategory)
      : "all";

  const estadoParam = searchParams.get("estado");
  const [estado, setEstado] = useState<Estado>(
    estadoParam === "ejecutados" || estadoParam === "proximos" ? estadoParam : "disponibles"
  );
  const [view, setView] = useState<"map" | "grid">("map");
  const [cat, setCat] = useState<ProjectCategory | "all">(initialCat);
  const [activeSlug, setActiveSlug] = useState<string | undefined>();
  const listRef = useRef<HTMLDivElement>(null);
  const mapBoxRef = useRef<HTMLDivElement>(null);
  const [focusKey, setFocusKey] = useState(0);

  // Tocar una casa de la lista: en celular (mapa arriba de la lista) se sube al mapa con su ficha abierta.
  const pickFromList = (slug: string) => {
    setActiveSlug(slug);
    setFocusKey((k) => k + 1);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      mapBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Texto de búsqueda opcional que llega desde el buscador del hero (?q=)
  const qParam = (searchParams.get("q") ?? "").trim().toLowerCase();

  const filtered = useMemo(() => {
    let list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
    if (qParam) {
      list = list.filter((p) =>
        `${p.name} ${p.location} ${p.city ?? ""} ${p.shortDescription}`.toLowerCase().includes(qParam)
      );
    }
    return list;
  }, [projects, cat, qParam]);

  const activeProject = filtered.find((p) => p.slug === activeSlug);

  const selectFromMap = (slug: string) => {
    setActiveSlug(slug);
    setFocusKey((k) => k + 1);
    // Solo se desplaza la lista por dentro (en PC, donde está al lado del mapa).
    // En celular la lista está debajo: mover la página alejaba al cliente del mapa y de la ficha.
    const list = listRef.current;
    const row = document.getElementById(`proj-row-${slug}`);
    if (list && row && window.matchMedia("(min-width: 1024px)").matches) {
      list.scrollTo({ top: row.offsetTop - list.offsetTop - 8, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Filtro principal (estado) + vista. En celular, a lo ancho; en PC, en una línea. */}
      <div className="mb-6 flex flex-col gap-3 rounded-xl2 border border-navy/10 bg-white p-2 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-cream p-1 sm:inline-grid">
          {([
            ["disponibles", "Disponibles", projects.length],
            ["proximos", "Próximos", proximos.length],
            ["ejecutados", "Ejecutados", executed.length],
          ] as [Estado, string, number][]).filter(([, , n]) => n > 0).map(([val, label, count]) => (
            <button
              key={val}
              onClick={() => setEstado(val)}
              aria-pressed={estado === val}
              className={clsx(
                "flex flex-col items-center justify-center rounded-lg px-2 py-2 text-sm font-medium transition-colors sm:flex-row sm:gap-1.5 sm:px-6 sm:py-2.5",
                estado === val ? "bg-navy text-white" : "text-navy/60 hover:text-navy"
              )}
            >
              {label} <span className="text-xs tabular-nums opacity-60 sm:text-sm">{count}</span>
            </button>
          ))}
        </div>

        {estado === "disponibles" && (
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-cream p-1 sm:inline-grid">
            {(["map", "grid"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={clsx(
                  "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors sm:py-2.5",
                  view === v ? "bg-navy text-white" : "text-navy/60 hover:text-navy"
                )}
              >
                <Icon name={v === "map" ? "map" : "grid"} size={16} />
                {v === "map" ? "Mapa" : "Cuadrícula"}
              </button>
            ))}
          </div>
        )}
      </div>

      {estado === "ejecutados" ? (
        <>
          <p className="mb-4 text-sm text-navy/60">
            Obra terminada con el sello de Corporación CPI. Toca una casa para ver su ficha completa y galería.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {executed.map((p) => (
              <Link key={p.slug} href={`/proyectos-ejecutados/${p.slug}`} className="card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
                <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-status-available/90 px-2.5 py-1 text-[0.68rem] font-semibold text-white">Ejecutado</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-medium text-navy">{p.name}</h3>
                    <Icon name="arrow-right" size={18} className="mt-1 shrink-0 text-navy/30 transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-navy/55">
                    <Icon name="pin" size={14} className="text-gold" /> {p.location}
                  </p>
                  {p.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/70">{p.description}</p>}
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : estado === "proximos" ? (
        <>
          <p className="mb-4 text-sm text-navy/60">
            Un adelanto de lo que estamos preparando. Toca un proyecto para ver su ficha y galería.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {proximos.map((p) => (
              <Link key={p.slug} href={`/proximos/${p.slug}`} className="card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
                <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className={clsx("absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold text-white", p.status === "Vendida" ? "bg-status-sold/90" : "bg-status-soon/90")}>
                    {p.status}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-medium text-navy">{p.name}</h3>
                    <Icon name="arrow-right" size={18} className="mt-1 shrink-0 text-navy/30 transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-navy/55">
                    <Icon name="pin" size={14} className="text-gold" /> {p.location}
                  </p>
                  {p.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/70">{p.description}</p>}
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Sub-filtro por categoría (solo si hay más de una) */}
          {new Set(projects.map((p) => p.category)).size > 1 && (
          <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría">
            {CATEGORIES.map((c) => {
              const count = c === "all" ? projects.length : projects.filter((p) => p.category === c).length;
              if (c !== "all" && count === 0) return null;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={clsx(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    cat === c ? "bg-gold text-navy" : "bg-white text-navy/60 ring-1 ring-navy/12 hover:text-navy"
                  )}
                >
                  {c === "all" ? "Todos" : categoryLabels[c]}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          )}

          {view === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
              <div ref={listRef} className="order-2 flex max-h-[640px] flex-col gap-3 overflow-y-auto pr-1 lg:order-1">
                {filtered.map((p) => {
                  const c = projectCounters(p);
                  const active = activeSlug === p.slug;
                  return (
                    <button
                      key={p.id}
                      id={`proj-row-${p.slug}`}
                      onClick={() => pickFromList(p.slug)}
                      className={clsx(
                        "group flex gap-3 rounded-xl border bg-white p-3 text-left transition-all",
                        active ? "border-gold ring-2 ring-gold/30" : "border-navy/8 hover:border-navy/20"
                      )}
                    >
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-navy/5">
                        <Image src={p.coverImage} alt={p.name} fill sizes="96px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-wide text-gold-deep">
                          {categoryLabels[p.category]} · <span className="text-navy/45">{projectStatusLabels[p.status]}</span>
                        </div>
                        <p className="mt-0.5 font-serif text-lg leading-snug text-navy">{p.name}</p>
                        <p className="flex items-center gap-1 truncate text-xs text-navy/55">
                          <Icon name="pin" size={13} className="text-gold" /> {p.location}
                        </p>
                        {c.total > 1 && <p className="mt-1 text-xs font-medium text-status-available">{c.available}/{c.total} disponibles</p>}
                      </div>
                      <Link href={`/proyectos/${p.slug}`} onClick={(e) => e.stopPropagation()} className="self-center rounded-full p-1.5 text-navy/40 hover:bg-navy/5 hover:text-gold" aria-label={`Ver ${p.name}`}>
                        <Icon name="arrow-right" size={18} />
                      </Link>
                    </button>
                  );
                })}
              </div>
              <div ref={mapBoxRef} className="relative order-1 h-[480px] scroll-mt-24 overflow-hidden rounded-xl2 border border-navy/10 lg:order-2 lg:h-[640px]">
                <ProjectsMapLazy projects={filtered} activeSlug={activeSlug} focusKey={focusKey} onSelect={selectFromMap} className="h-full w-full" />
                {activeProject && (
                  <MapCard project={activeProject} onClose={() => setActiveSlug(undefined)} />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Ficha del proyecto activo, dibujada sobre el mapa (no es un popup de Leaflet, así no se cierra sola).
function MapCard({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const c = projectCounters(p);
  return (
    <div className="absolute inset-x-3 bottom-3 z-[1001] animate-slide-up overflow-hidden rounded-xl bg-white shadow-float ring-1 ring-navy/10 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[340px]">
      <button
        onClick={onClose}
        className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-navy shadow-card"
        aria-label="Cerrar ficha"
      >
        <Icon name="close" size={16} />
      </button>
      <div className="flex">
        <div className="relative w-28 shrink-0 bg-navy/5 sm:w-32">
          <Image src={p.coverImage} alt={p.name} fill sizes="128px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1 p-3.5 pr-10">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">
            {projectStatusLabels[p.status]}
            {p.coordinates?.approximate && <span className="font-normal normal-case tracking-normal text-navy/40"> · ubicación aprox.</span>}
          </p>
          <p className="mt-0.5 font-serif text-lg leading-snug text-navy">{p.name}</p>
          <p className="mt-0.5 line-clamp-2 text-xs text-navy/55">{p.location}</p>
          {c.total > 1 && (
            <p className="mt-1 text-xs font-semibold text-status-available">{c.available} de {c.total} disponibles</p>
          )}
        </div>
      </div>
      <Link
        href={`/proyectos/${p.slug}`}
        className="flex items-center justify-center gap-1.5 bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-navy/90"
      >
        Ver residencia <Icon name="arrow-right" size={16} />
      </Link>
    </div>
  );
}