"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/types";
import { imanaAvailable, imanaTotals, imanaPricing } from "@/data/imana";
import { unitSlug } from "@/data";
import { formatArea, formatUsd } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

type Mode = "venta" | "renta";

// Tabla comercial de bodegas disponibles con selector Venta / Renta.
// Escritorio: tabla. Móvil: tarjetas (la tabla tiene demasiadas columnas).
export function ImanaPricing({ project }: { project: Project }) {
  const [mode, setMode] = useState<Mode>("venta");

  const rows = imanaAvailable.map((a) => ({
    a,
    unit: project.units.find((u) => u.code === `Bodega ${a.n}`)!,
  }));

  // El lead: WhatsApp con la bodega y el modelo (compra/renta) ya escritos.
  const solicitar = (n: number) =>
    whatsappLink(
      `Hola, me interesa la Bodega ${n} de ${project.name} en ${mode === "venta" ? "compra" : "renta"}. ¿Me pueden dar más información?`
    );

  return (
    <div>
      {/* Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Modelo comercial" className="inline-flex rounded-full bg-white p-1 ring-1 ring-navy/10">
          {(
            [
              { id: "venta", label: "Venta", sub: `desde ${formatUsd(imanaPricing.ventaDesdeM2)}/m²` },
              { id: "renta", label: "Renta", sub: `desde ${formatUsd(imanaPricing.rentaDesdeM2, true)}/m² al mes` },
            ] as { id: Mode; label: string; sub: string }[]
          ).map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={mode === t.id}
              onClick={() => setMode(t.id)}
              className={`rounded-full px-5 py-2.5 text-left transition-colors ${
                mode === t.id ? "bg-navy text-white" : "text-navy/70 hover:text-navy"
              }`}
            >
              <span className="block text-sm font-semibold">{t.label}</span>
              <span className={`block text-[0.7rem] ${mode === t.id ? "text-gold-soft" : "text-navy/45"}`}>{t.sub}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-navy/50">Precios vigentes · {imanaPricing.vigencia}</p>
      </div>

      {/* Escritorio: tabla */}
      <div className="mt-6 hidden overflow-hidden rounded-xl2 border border-navy/10 bg-white lg:block">
        <table className="w-full text-sm">
          <thead className="bg-navy text-left text-[0.7rem] uppercase tracking-wide text-white/75">
            <tr>
              <th className="px-5 py-4 font-semibold">Unidad</th>
              <th className="px-4 py-4 font-semibold">Nave</th>
              <th className="px-4 py-4 font-semibold">Oficina</th>
              <th className="px-4 py-4 font-semibold">Mezzanine</th>
              <th className="px-4 py-4 font-semibold">Parqueo</th>
              <th className="px-4 py-4 font-semibold text-white">Área cobrable</th>
              {mode === "venta" ? (
                <>
                  <th className="px-4 py-4 font-semibold">Precio / m²</th>
                  <th className="px-4 py-4 font-semibold text-gold-soft">Precio de venta</th>
                </>
              ) : (
                <>
                  <th className="px-4 py-4 font-semibold">Tarifa / m²</th>
                  <th className="px-4 py-4 font-semibold">Parqueo</th>
                  <th className="px-4 py-4 font-semibold text-gold-soft">Renta mensual</th>
                </>
              )}
              <th className="px-4 py-4" aria-label="Acciones" />
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/8">
            {rows.map(({ a, unit }) => (
              <tr key={a.n} className="text-navy/75 transition-colors hover:bg-cream">
                <td className="px-5 py-4">
                  <span className="flex items-center gap-2 font-serif text-base font-semibold text-navy">
                    <span className="h-2 w-2 rounded-full bg-status-available" aria-hidden />
                    Bodega {a.n}
                  </span>
                </td>
                <td className="px-4 py-4">{formatArea(a.bodega)}</td>
                <td className="px-4 py-4">{formatArea(a.oficina)}</td>
                <td className="px-4 py-4">{formatArea(a.mezzanine)}</td>
                <td className="px-4 py-4">{formatArea(a.parqueo)}</td>
                <td className="px-4 py-4 font-semibold text-navy">{formatArea(a.total)}</td>
                {mode === "venta" ? (
                  <>
                    <td className="px-4 py-4">{formatUsd(a.venta.precioM2)}</td>
                    <td className="px-4 py-4 font-serif text-base font-semibold text-navy">{formatUsd(a.venta.precio)}</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-4">{formatUsd(a.renta.tarifaM2, true)}</td>
                    <td className="px-4 py-4">{formatUsd(a.renta.parqueo, true)}</td>
                    <td className="px-4 py-4">
                      <span className="font-serif text-base font-semibold text-navy">{formatUsd(a.renta.mensual, true)}</span>
                      <span className="ml-1 text-xs text-navy/50">+ IVA</span>
                    </td>
                  </>
                )}
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/proyectos/${project.slug}/viviendas/${unitSlug(unit)}`}
                      className="text-xs font-medium text-navy/60 underline-offset-2 hover:text-navy hover:underline"
                    >
                      Ficha
                    </Link>
                    <a
                      href={solicitar(a.n)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-95"
                    >
                      <Icon name="whatsapp" size={15} /> Solicitar
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-cream text-navy">
            <tr className="font-semibold">
              <td className="px-5 py-4 text-xs uppercase tracking-wide">Total disponible</td>
              <td className="px-4 py-4">{formatArea(imanaTotals.bodega)}</td>
              <td className="px-4 py-4">{formatArea(imanaTotals.oficina)}</td>
              <td className="px-4 py-4">{formatArea(imanaTotals.mezzanine)}</td>
              <td className="px-4 py-4">{formatArea(imanaTotals.parqueo)}</td>
              <td className="px-4 py-4">{formatArea(imanaTotals.total)}</td>
              <td colSpan={mode === "venta" ? 3 : 4} />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Móvil / tablet: tarjetas */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
        {rows.map(({ a, unit }) => (
          <article key={a.n} className="rounded-xl2 border border-navy/10 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">Bodega {a.n}</h3>
                <p className="mt-0.5 text-sm text-navy/55">{formatArea(a.total)} de área cobrable</p>
              </div>
              <span className="rounded-full bg-status-available/12 px-2.5 py-1 text-[0.7rem] font-semibold text-status-available ring-1 ring-status-available/30">
                Disponible
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[
                ["Nave", a.bodega],
                ["Oficina", a.oficina],
                ["Mezzanine", a.mezzanine],
                ["Parqueo", a.parqueo],
              ].map(([l, v]) => (
                <div key={l as string} className="flex justify-between border-b border-navy/6 pb-1.5">
                  <dt className="text-navy/50">{l}</dt>
                  <dd className="font-medium text-navy/80">{formatArea(v as number)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-xl bg-cream px-4 py-3">
              {mode === "venta" ? (
                <>
                  <p className="text-[0.7rem] uppercase tracking-wide text-navy/50">Venta · {formatUsd(a.venta.precioM2)}/m²</p>
                  <p className="font-serif text-2xl font-semibold text-navy">{formatUsd(a.venta.precio)}</p>
                </>
              ) : (
                <>
                  <p className="text-[0.7rem] uppercase tracking-wide text-navy/50">
                    Renta mensual · {formatUsd(a.renta.tarifaM2, true)}/m² + parqueo {formatUsd(a.renta.parqueo, true)}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-navy">
                    {formatUsd(a.renta.mensual, true)} <span className="font-sans text-sm font-normal text-navy/50">+ IVA</span>
                  </p>
                </>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              <a href={solicitar(a.n)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 justify-center">
                <Icon name="whatsapp" size={18} /> Solicitar Bodega {a.n}
              </a>
              <Link href={`/proyectos/${project.slug}/viviendas/${unitSlug(unit)}`} className="btn-ghost">
                Ficha
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Condiciones */}
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
        <ul className="space-y-1.5 text-sm text-navy/60">
          {(mode === "venta" ? [imanaPricing.notasVenta] : imanaPricing.notasRenta).map((n) => (
            <li key={n} className="flex gap-2">
              <Icon name="check" size={16} className="mt-0.5 shrink-0 text-gold-deep" /> {n}
            </li>
          ))}
          <li className="pt-1 text-xs text-navy/45">{imanaPricing.disclaimer}</li>
        </ul>
        {mode === "renta" && (
          <div className="rounded-xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm text-navy">
            <p className="text-[0.7rem] uppercase tracking-wide text-gold-deep">Reserva</p>
            <p className="font-serif text-xl font-semibold">{formatUsd(imanaPricing.reserva)}</p>
            <p className="text-xs text-navy/55">por unidad, sujeta a aceptación</p>
          </div>
        )}
      </div>
    </div>
  );
}
