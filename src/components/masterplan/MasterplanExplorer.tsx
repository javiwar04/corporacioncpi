"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { Project, PropertyUnit, UnitStatus } from "@/data/types";
import { computeCounters } from "@/data";
import { statusMeta, STATUS_ORDER } from "@/lib/status";
import { displayPrice, formatArea } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Masterplan } from "./Masterplan";
import { Masterplan3DLazy } from "./Masterplan3DLazy";
import { Legend } from "./Legend";
import { Counters } from "./Counters";
import { UnitDetailPanel } from "./UnitDetailPanel";

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "");

interface FilterState {
  q: string;
  status?: UnitStatus;
  model?: string;
  minBedrooms?: number;
  minArea?: number;
  maxPrice?: number;
}

const PLURAL: Partial<Record<UnitStatus, string>> = {
  available: "Disponibles",
  reserved: "Reservadas",
  sold: "Vendidas",
  "coming-soon": "Próximamente",
  unavailable: "No disponibles",
};

// Con pocas unidades se ubican mejor en el plano que buscando por código.
const SEARCH_MIN_UNITS = 20;

export function MasterplanExplorer({ project }: { project: Project }) {
  const units = project.units;
  const [selected, setSelected] = useState<PropertyUnit | null>(null);
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const has3D = Boolean(project.masterplanImage);
  const [filters, setFilters] = useState<FilterState>({ q: "" });

  // Detección de campos disponibles (solo se muestran filtros con datos)
  const meta = useMemo(() => {
    const models = Array.from(new Set(units.map((u) => u.model).filter(Boolean))) as string[];
    const statuses = STATUS_ORDER.filter((s) => units.some((u) => u.status === s));
    const bedrooms = Array.from(new Set(units.map((u) => u.bedrooms).filter((b): b is number => b != null))).sort((a, b) => a - b);
    const prices = units.filter((u) => u.price != null && u.priceConfirmed !== false).map((u) => u.price!) as number[];
    const areas = units.map((u) => u.constructionArea).filter((a): a is number => a != null);
    return {
      models,
      statuses,
      bedrooms,
      maxPriceVal: prices.length ? Math.max(...prices) : 0,
      minPriceVal: prices.length ? Math.min(...prices) : 0,
      maxAreaVal: areas.length ? Math.max(...areas) : 0,
      minAreaVal: areas.length ? Math.min(...areas) : 0,
    };
  }, [units]);

  const matched = useMemo(() => {
    const q = norm(filters.q);
    const ids = new Set<string>();
    for (const u of units) {
      if (filters.status && u.status !== filters.status) continue;
      if (filters.model && u.model !== filters.model) continue;
      if (filters.minBedrooms != null && (u.bedrooms ?? -1) < filters.minBedrooms) continue;
      if (filters.minArea != null && (u.constructionArea ?? 0) < filters.minArea) continue;
      if (filters.maxPrice != null && u.price != null && u.price > filters.maxPrice) continue;
      if (q && !(norm(u.code).includes(q) || (u.model && norm(u.model).includes(q)))) continue;
      ids.add(u.id);
    }
    return ids;
  }, [units, filters]);

  const counters = computeCounters(units);
  const matchedUnits = units.filter((u) => matched.has(u.id));

  const select = (u: PropertyUnit) => {
    setSelected(u);
    document.getElementById(`unit-row-${u.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const showSearch = units.length >= SEARCH_MIN_UNITS;
  const showArea = meta.maxAreaVal > meta.minAreaVal;
  const showPrice = meta.maxPriceVal > meta.minPriceVal;
  const showModels = meta.models.length > 1;
  const showBedrooms = meta.bedrooms.length > 1;
  const hasRefine = showSearch || showArea || showPrice || showModels || showBedrooms;

  const statusTabs: { key?: UnitStatus; label: string; count: number; color?: string }[] = [
    { label: "Todas", count: units.length },
    ...meta.statuses.map((s) => ({
      key: s,
      label: PLURAL[s] ?? statusMeta(s).label,
      count: units.filter((u) => u.status === s).length,
      color: statusMeta(s).color,
    })),
  ];

  const refineActive =
    (filters.model ? 1 : 0) +
    (filters.minBedrooms != null ? 1 : 0) +
    (filters.minArea != null && filters.minArea > Math.floor(meta.minAreaVal) ? 1 : 0) +
    (filters.maxPrice != null && filters.maxPrice < Math.ceil(meta.maxPriceVal) ? 1 : 0) +
    (filters.q ? 1 : 0);

  const fieldLabel = "text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy/45";
  const selectCls =
    "mt-2 w-full rounded-lg border border-navy/12 bg-cream/60 px-3 py-2.5 text-sm font-medium text-navy outline-none focus:border-gold";

  return (
    <div>
      <Counters c={counters} preliminary={project.preliminary} />

      {/* Controles: qué mostrar + vista; abajo, filtros finos solo si hay datos */}
      <div className="mt-5 rounded-xl2 border border-navy/10 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className={fieldLabel}>Mostrar</p>
            <div
              role="group"
              aria-label="Filtrar por estado"
              className="mt-2 grid gap-1 rounded-xl bg-cream p-1 sm:inline-grid"
              style={{ gridTemplateColumns: `repeat(${statusTabs.length}, minmax(0, 1fr))` }}
            >
              {statusTabs.map((t) => {
                const on = filters.status === t.key;
                return (
                  <button
                    key={t.label}
                    onClick={() => setFilters((f) => ({ ...f, status: t.key }))}
                    aria-pressed={on}
                    className={clsx(
                      "flex flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-2 text-xs font-medium transition sm:flex-row sm:gap-2 sm:px-4 sm:text-sm",
                      on ? "bg-white text-navy shadow-card ring-1 ring-navy/10" : "text-navy/55 hover:text-navy"
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {t.color && <span className="h-2 w-2 rounded-full" style={{ background: t.color }} aria-hidden />}
                      {t.label}
                    </span>
                    <span className={clsx("tabular-nums", on ? "font-semibold text-navy" : "text-navy/40")}>{t.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {has3D && (
            <div>
              <p className={fieldLabel}>Vista</p>
              <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-cream p-1">
                {(["2d", "3d"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setMode(v)}
                    aria-pressed={mode === v}
                    className={clsx(
                      "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                      mode === v ? "bg-navy text-white" : "text-navy/55 hover:text-navy"
                    )}
                  >
                    <Icon name={v === "2d" ? "map" : "layers"} size={16} />
                    {v === "2d" ? "Plano 2D" : "Maqueta 3D"}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {hasRefine && (
          <div className="mt-5 grid gap-5 border-t border-navy/8 pt-5 sm:grid-cols-2 lg:grid-cols-3">
            {showSearch && (
              <label className="block">
                <span className={fieldLabel}>Buscar</span>
                <span className="relative mt-2 block">
                  <Icon name="search" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
                  <input
                    type="search"
                    value={filters.q}
                    onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && matchedUnits[0]) select(matchedUnits[0]);
                    }}
                    placeholder={`Ej. ${units[0]?.code ?? "A-01"}`}
                    className="w-full rounded-lg border border-navy/12 bg-cream/60 py-2.5 pl-10 pr-3 text-sm text-navy outline-none focus:border-gold"
                  />
                </span>
              </label>
            )}

            {showModels && (
              <label className="block">
                <span className={fieldLabel}>Modelo</span>
                <select
                  value={filters.model ?? ""}
                  onChange={(e) => setFilters((f) => ({ ...f, model: e.target.value || undefined }))}
                  className={selectCls}
                >
                  <option value="">Todos los modelos</option>
                  {meta.models.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>
            )}

            {showBedrooms && (
              <label className="block">
                <span className={fieldLabel}>Habitaciones</span>
                <select
                  value={filters.minBedrooms ?? ""}
                  onChange={(e) => setFilters((f) => ({ ...f, minBedrooms: e.target.value ? Number(e.target.value) : undefined }))}
                  className={selectCls}
                >
                  <option value="">Cualquiera</option>
                  {meta.bedrooms.map((b) => (
                    <option key={b} value={b}>{b} o más</option>
                  ))}
                </select>
              </label>
            )}

            {showArea && (
              <label className="block">
                <span className="flex items-baseline justify-between gap-2">
                  <span className={fieldLabel}>Área mínima</span>
                  <span className="font-serif text-base font-semibold tabular-nums text-navy">
                    {formatArea(filters.minArea ?? Math.floor(meta.minAreaVal))}
                  </span>
                </span>
                <input
                  type="range"
                  min={Math.floor(meta.minAreaVal)}
                  max={Math.ceil(meta.maxAreaVal)}
                  value={filters.minArea ?? Math.floor(meta.minAreaVal)}
                  onChange={(e) => setFilters((f) => ({ ...f, minArea: Number(e.target.value) }))}
                  className="mt-3 w-full accent-gold"
                  aria-label="Área mínima"
                />
                <span className="mt-1 flex justify-between text-[0.7rem] text-navy/40">
                  <span>{formatArea(Math.floor(meta.minAreaVal))}</span>
                  <span>{formatArea(Math.ceil(meta.maxAreaVal))}</span>
                </span>
              </label>
            )}

            {showPrice && (
              <label className="block">
                <span className="flex items-baseline justify-between gap-2">
                  <span className={fieldLabel}>Precio hasta</span>
                  <span className="font-serif text-base font-semibold tabular-nums text-navy">
                    US${Math.round((filters.maxPrice ?? meta.maxPriceVal) / 1000)}k
                  </span>
                </span>
                <input
                  type="range"
                  min={Math.floor(meta.minPriceVal)}
                  max={Math.ceil(meta.maxPriceVal)}
                  step={5000}
                  value={filters.maxPrice ?? Math.ceil(meta.maxPriceVal)}
                  onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                  className="mt-3 w-full accent-gold"
                  aria-label="Precio máximo"
                />
                <span className="mt-1 flex justify-between text-[0.7rem] text-navy/40">
                  <span>US${Math.round(meta.minPriceVal / 1000)}k</span>
                  <span>US${Math.round(meta.maxPriceVal / 1000)}k</span>
                </span>
              </label>
            )}
          </div>
        )}

        {refineActive > 0 && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => setFilters((f) => ({ q: "", status: f.status }))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy/55 hover:text-navy"
            >
              <Icon name="close" size={15} /> Quitar filtros
            </button>
          </div>
        )}
      </div>
      {/* Vista dividida: listado + masterplan */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,340px)_1fr]">
        {/* Listado sincronizado */}
        <div className="order-2 flex max-h-[560px] flex-col gap-2 overflow-y-auto pr-1 lg:order-1">
          <p className="px-1 text-xs font-medium uppercase tracking-wide text-navy/45">
            {matchedUnits.length} de {units.length} unidades
          </p>
          {matchedUnits.length === 0 && (
            <p className="rounded-lg bg-cream p-4 text-sm text-navy/60">
              Ninguna unidad coincide con los filtros.
            </p>
          )}
          {matchedUnits.map((u) => {
            const price = displayPrice(u);
            const active = selected?.id === u.id;
            return (
              <button
                key={u.id}
                id={`unit-row-${u.id}`}
                onClick={() => select(u)}
                className={clsx(
                  "flex items-center gap-3 rounded-xl border bg-white p-2.5 text-left transition-all",
                  active ? "border-gold ring-2 ring-gold/30" : "border-navy/8 hover:border-navy/25"
                )}
              >
                {u.coverImage && (
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-navy/5">
                    <Image src={u.coverImage} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-navy">{u.code}</span>
                    <StatusBadge status={u.status} short />
                  </div>
                  <p className="mt-0.5 flex flex-wrap gap-x-2 text-xs text-navy/55">
                    {formatArea(u.constructionArea) && <span>{formatArea(u.constructionArea)}</span>}
                    {u.bedrooms != null && <span>{u.bedrooms} hab.</span>}
                    {u.bathrooms != null && <span>{u.bathrooms} baños</span>}
                  </p>
                  {price && <p className="mt-0.5 text-sm font-semibold text-navy">{price}</p>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Masterplan */}
        <div className="order-1 lg:order-2">
          {has3D && mode === "3d" ? (
            <div className="h-[420px] overflow-hidden rounded-xl2 border border-navy/10 sm:h-[520px]">
              <Masterplan3DLazy
                project={project}
                selectedId={selected?.id}
                matchedIds={matched}
                onSelect={select}
              />
            </div>
          ) : (
            <div className="rounded-xl2 border border-navy/10 bg-white p-3 sm:p-4">
              <Masterplan
                project={project}
                selectedId={selected?.id}
                matchedIds={matched}
                onSelect={select}
              />
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <Legend statuses={meta.statuses} />
            <p className="text-xs text-navy/45">
              {mode === "3d" ? "Arrastra para rotar, rueda para zoom. Clic en una bodega para su ficha." : "Pasa el cursor o toca una unidad para ver su ficha."}
            </p>
          </div>
        </div>
      </div>

      <UnitDetailPanel project={project} unit={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
